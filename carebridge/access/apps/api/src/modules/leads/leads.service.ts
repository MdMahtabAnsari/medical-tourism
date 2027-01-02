import {createHash} from "node:crypto";
import { ConflictException, BadRequestException, Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { and, eq, exists, or, lt, desc, type SQL } from "drizzle-orm";
import { db, auditEvents, outboxEvents, principals, member, idempotencyKeys, team, teamMember, leads, partnerMembers } from "@carebridge/database";
import type { AccessContext } from "../../common/access/context.service.js";

@Injectable()
export class LeadsService {
  private scope(ctx: AccessContext): SQL {
    const allowed: SQL[] = [];
    if(ctx.grants.some(g=>g.scope==="TEAM" && g.role==="SALES_EXECUTIVE")){
      allowed.push(exists(db.select({id:team.id}).from(team)
        .innerJoin(teamMember,and(eq(teamMember.teamId,team.id),eq(teamMember.userId,ctx.userId)))
        .where(and(eq(team.organizationId,ctx.organizationId),eq(team.id,leads.assignedTeamId)))));
    }
    // Do not combine a broad scope from one permission with another role's fields.
    if (ctx.grants.some(g => g.scope === "ORGANIZATION" && ["OWNER", "CRM_MANAGER"].includes(g.role))) {
      return eq(leads.organizationId, ctx.organizationId);
    }
    if (ctx.grants.some(g => g.scope === "ASSIGNED" && g.role === "SALES_EXECUTIVE")) allowed.push(eq(leads.assignedToId, ctx.principalId));
    if (ctx.grants.some(g => g.scope === "PARTNER" && g.role === "REFERRAL_PARTNER")) allowed.push(exists(
      db.select({ id: partnerMembers.id }).from(partnerMembers).where(and(
        eq(partnerMembers.organizationId, ctx.organizationId), eq(partnerMembers.principalId, ctx.principalId),
        eq(partnerMembers.active, true), eq(partnerMembers.partnerId, leads.referralPartnerId)
      ))
    ));
    if (!allowed.length) throw new ForbiddenException();
    return and(eq(leads.organizationId, ctx.organizationId), or(...allowed))!;
  }
  async assign(ctx:AccessContext,id:string,key:string,input:Record<string,unknown>){
    if(!ctx.grants.some(g=>g.role==="CRM_MANAGER"&&g.scope==="ORGANIZATION")) throw new ForbiddenException();
    const {assignedToId,assignedTeamId,reason}=input??{};
    if(typeof key!=="string" || !key.trim() || key.length>200 ||
       typeof assignedToId!=="string" || !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(assignedToId) ||
       typeof reason!=="string" || !reason.trim() || reason.length>240 ||
       (assignedTeamId!==undefined && (typeof assignedTeamId!=="string" || !assignedTeamId.trim() || assignedTeamId.length>128)) ||
       Object.keys(input).some(k=>!["assignedToId","assignedTeamId","reason"].includes(k))) throw new BadRequestException();
    const {organizationId,principalId}=ctx;
    const hash=(v:string)=>createHash("sha256").update(v).digest("hex");
    const operation="leads.assign",keyHash=hash(key),requestHash=hash(JSON.stringify([id,assignedToId,assignedTeamId,reason]));
    return db.transaction(async tx=>{
      const result={id,assignedToId,assignedTeamId:assignedTeamId??null};
      const [claim]=await tx.insert(idempotencyKeys).values({organizationId,principalId,operation,keyHash,requestHash,
        expiresAt:new Date(Date.now()+86400000),responseStatus:200,responseReference:id}).onConflictDoNothing().returning({id:idempotencyKeys.id});
      if(!claim){
        const [old]=await tx.select().from(idempotencyKeys).where(and(eq(idempotencyKeys.organizationId,organizationId),
          eq(idempotencyKeys.principalId,principalId),eq(idempotencyKeys.operation,operation),eq(idempotencyKeys.keyHash,keyHash)));
        if(old?.requestHash!==requestHash || old.expiresAt<=new Date()) throw new ConflictException();
        return result;
      }
      const [staff]=await tx.select({userId:principals.userId}).from(principals)
        .innerJoin(member,and(eq(member.id,principals.memberId),eq(member.organizationId,organizationId),eq(member.userId,principals.userId)))
        .where(and(eq(principals.id,assignedToId),eq(principals.organizationId,organizationId),eq(principals.kind,"STAFF"),eq(principals.status,"ACTIVE"))).for("share");
      if(!staff)throw new NotFoundException();
      if(assignedTeamId){
        const [match]=await tx.select({id:team.id}).from(team).innerJoin(teamMember,eq(teamMember.teamId,team.id))
          .where(and(eq(team.id,assignedTeamId),eq(team.organizationId,organizationId),eq(teamMember.userId,staff.userId))).for("share");
        if(!match)throw new NotFoundException();
      }
      const [lead]=await tx.select({version:leads.version}).from(leads).where(and(eq(leads.id,id),eq(leads.organizationId,organizationId))).for("update");
      if(!lead)throw new NotFoundException();
      await tx.update(leads).set({assignedToId,assignedTeamId:assignedTeamId??null,version:lead.version+1,updatedAt:new Date()})
        .where(and(eq(leads.organizationId,organizationId),eq(leads.id,id)));
      await tx.insert(auditEvents).values({organizationId,actorId:principalId,action:operation,resource:"lead",resourceId:id,outcome:"success",metadata:{...result,reason}});
      await tx.insert(outboxEvents).values({organizationId,eventType:"lead.assigned",aggregateType:"lead",aggregateId:id,payload:result,dedupeKey:"assigned:"+claim.id});
      return result;
    });
  }
  async list(ctx: AccessContext, limit: number, beforeId?: string) {
    const cap = Math.min(Math.max(limit, 1), 100);
    // deliberately minimal DTO; never return raw row. Add separate projections per role.
    const rows = await db.select({ id: leads.id, leadNumber: leads.leadNumber, status: leads.status, source: leads.source, createdAt: leads.createdAt })
      .from(leads).where(and(this.scope(ctx), beforeId ? lt(leads.id, beforeId) : undefined)).orderBy(desc(leads.id)).limit(cap + 1);
    return { data: rows.slice(0, cap), nextCursor: rows.length > cap ? rows[cap - 1].id : null };
  }
  async get(ctx: AccessContext, id: string) {
    const [row] = await db.select({ id: leads.id, leadNumber: leads.leadNumber, status: leads.status, source: leads.source, createdAt: leads.createdAt })
      .from(leads).where(and(this.scope(ctx), eq(leads.id, id)));
    if (!row) throw new NotFoundException();
    return row;
  }
}
