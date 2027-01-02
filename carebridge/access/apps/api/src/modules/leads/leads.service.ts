import { Injectable, NotFoundException, ForbiddenException } from "@nestjs/common";
import { and, eq, exists, or, lt, desc, type SQL } from "drizzle-orm";
import { db, leads, partnerMembers } from "@carebridge/database";
import type { AccessContext } from "../../common/access/context.service.js";

@Injectable()
export class LeadsService {
  private scope(ctx: AccessContext): SQL {
    const allowed: SQL[] = [];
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
