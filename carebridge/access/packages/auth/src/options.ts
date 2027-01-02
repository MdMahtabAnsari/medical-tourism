import "dotenv/config";
import { organization, twoFactor } from "better-auth/plugins";

import { ac, organizationRoles } from "./permissions.js";
import { APIError, createAuthMiddleware, getSessionFromCtx } from "better-auth/api";

export function authOptions() {
  const secret = process.env.BETTER_AUTH_SECRET;
  const baseURL = process.env.BETTER_AUTH_URL;
  if (!secret || !baseURL) throw new Error("BETTER_AUTH_SECRET and BETTER_AUTH_URL are required");
  return {
    appName: "CareBridge",
    secret, baseURL, basePath: "/api/auth",
    trustedOrigins: [process.env.WEB_ORIGIN ?? "http://localhost:3000"],
    emailAndPassword: { enabled: true, requireEmailVerification: true },
    // Wire a production email sender for verification, invitations and reset.
    // Do not allow staff access before verified identity + an active domain principal.
    // CRM users must not enumerate the organization roster or bypass domain approval flows.
    // Only verified active owners can manage teams and dynamic roles.
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (!ctx.path.startsWith("/organization/")) return;
        const op=ctx.path.slice("/organization/".length);
        if (["accept-invitation","set-active"].includes(op)) return;
        if (["create-team","update-team","remove-team","list-teams","list-team-members",
          "add-team-member","remove-team-member","create-role","update-role","delete-role","get-role","list-roles","set-active-team"].includes(op)) {
          const current=await getSessionFromCtx(ctx);
          const org=(current?.session as {activeOrganizationId?:string}|undefined)?.activeOrganizationId;
          if (!current?.user.emailVerified || !org || [ctx.body?.organizationId,ctx.query?.organizationId].some(v=>v!==undefined && v!==org))
            throw new APIError("FORBIDDEN");
          const {db,member,principals,team,teamMember,roles,roleAssignments}=await import("@carebridge/database");
          const {and,eq,isNull,lte,or,gt}=await import("drizzle-orm");
          const uid=current.user.id, now=new Date();
          const [m]=await db.select({role:member.role,id:principals.id}).from(member)
            .innerJoin(principals,and(eq(principals.memberId,member.id),eq(principals.organizationId,org),eq(principals.userId,uid),eq(principals.status,"ACTIVE"),eq(principals.kind,"STAFF")))
            .where(and(eq(member.organizationId,org),eq(member.userId,uid)));
          if (!m) throw new APIError("FORBIDDEN");
          const tid=ctx.body?.teamId ?? ctx.query?.teamId;
          if(tid!=null){
            const [target]=await db.select({id:team.id}).from(team).where(and(eq(team.organizationId,org),eq(team.id,tid)));
            if(!target) throw new APIError("FORBIDDEN");
          }
          if(op==="set-active-team"){
            if(tid!=null){
              const [entry]=await db.select({id:teamMember.id}).from(teamMember).where(and(eq(teamMember.teamId,tid),eq(teamMember.userId,uid)));
              if(!entry) throw new APIError("FORBIDDEN");
            }
            return;
          }
          if(m.role!=="owner") throw new APIError("FORBIDDEN");
          const [owner]=await db.select({id:roles.id}).from(roleAssignments)
            .innerJoin(roles,and(eq(roles.id,roleAssignments.roleId),eq(roles.organizationId,org),eq(roles.code,"OWNER"),eq(roles.active,true),eq(roles.isSystem,true)))
            .where(and(eq(roleAssignments.organizationId,org),eq(roleAssignments.principalId,m.id),isNull(roleAssignments.revokedAt),
              lte(roleAssignments.startsAt,now),or(isNull(roleAssignments.expiresAt),gt(roleAssignments.expiresAt,now))));
          if(!owner) throw new APIError("FORBIDDEN");
          if(op==="update-role" && ctx.body?.data?.roleName!==undefined)
            throw new APIError("BAD_REQUEST",{message:"Create a new role and rebind members instead of renaming."});
          if(op==="add-team-member"){
            const [target]=await db.select({id:principals.id}).from(principals).where(and(eq(principals.organizationId,org),eq(principals.userId,ctx.body.userId),eq(principals.kind,"STAFF"),eq(principals.status,"ACTIVE")));
            if(!target) throw new APIError("FORBIDDEN");
          }
          return;
        } else {
          throw new APIError("FORBIDDEN", { message: "Use the scoped CRM API" });
        }
      }),
    },
    plugins: [
      organization({
        teams:{enabled:true}, dynamicAccessControl:{enabled:true},
        schema:{organization:{additionalFields:{
          legalName:{type:"string",required:true},displayName:{type:"string",required:true},
          baseCurrency:{type:"string",required:true,defaultValue:"USD"},
          timezone:{type:"string",required:true,defaultValue:"UTC"},
          defaultLocale:{type:"string",required:true,defaultValue:"en"},
          nextCaseSequence:{type:"number",required:true,defaultValue:1,input:false},
          quoteValidityDays:{type:"number",required:true,defaultValue:14}
        }}}, ac, roles: organizationRoles, creatorRole: "owner", allowUserToCreateOrganization: false }),
      twoFactor(),
    ],
  };
}
