import { and, eq, isNull } from "drizzle-orm";
import { db, organizationRole, member, user, principals, roles, roleAssignments, auditEvents } from "@carebridge/database";
import { organizationRoles, memberRoleByCode, matchesKind, type RoleCode } from "@carebridge/auth/permissions";

// Trusted operator job ONLY. Never bind this function directly to an HTTP request.
// The operator verifies identity, organization and independent approval before running.
// One active role per account for this helper. Owner transfers require separate review.
export async function provision(input: {
  org: string; memberId: string; expectedUserId: string; code: RoleCode;
  approvalReference: string; operatorReference: string; bootstrapOwner?: boolean; dynamicRoleId?: string;
}) {
  const {org, code} = input;
  if (!Object.hasOwn(memberRoleByCode,code) || !input.approvalReference.trim() || !input.operatorReference.trim()) throw Error("Invalid provisioning request");
  if ((code === "OWNER") !== Boolean(input.bootstrapOwner)) throw Error("Owner requires bootstrap mode");
  return db.transaction(async tx => {
    const [m] = await tx.select().from(member).where(and(eq(member.organizationId,org),eq(member.id,input.memberId),eq(member.userId,input.expectedUserId))).for("update");
    if (!m) throw Error("Membership mismatch");
    const [account] = await tx.select({name:user.name}).from(user).where(and(eq(user.id,m.userId),eq(user.emailVerified,true)));
    if (!account) throw Error("Verify email first");
    const [role] = await tx.select().from(roles).where(and(eq(roles.organizationId,org),eq(roles.code,code),eq(roles.isSystem,true),eq(roles.active,true))).for("update");
    if (!role) throw Error("Seed system roles first");
    if (code === "OWNER") {
      const previous = await tx.select({id:roleAssignments.id}).from(roleAssignments).where(and(eq(roleAssignments.organizationId,org),eq(roleAssignments.roleId,role.id))).limit(1);
      if (previous.length) throw Error("Owner already provisioned");
    } else if (m.role.split(",").includes("owner")) throw Error("Owner transfer requires separate workflow");
    const kind = code === "PATIENT" ? "PATIENT" : code === "HOSPITAL_PARTNER" ? "HOSPITAL" : code === "REFERRAL_PARTNER" ? "REFERRAL" : "STAFF";
    await tx.insert(principals).values({organizationId:org,userId:m.userId,memberId:m.id,kind,displayName:account.name}).onConflictDoNothing();
    const [principal] = await tx.select().from(principals).where(and(eq(principals.organizationId,org),eq(principals.memberId,m.id),eq(principals.userId,m.userId))).for("update");
    if (!principal || !matchesKind(principal.kind,code) || !["ACTIVE","INVITED"].includes(principal.status)) throw Error("Principal unavailable");
    let effective:string=memberRoleByCode[code];
    if(input.dynamicRoleId!==undefined){
      const [custom]=await tx.select().from(organizationRole).where(and(eq(organizationRole.organizationId,org),eq(organizationRole.id,input.dynamicRoleId))).for("update");
      if(!custom || kind!=="STAFF" || ["OWNER","ADMIN"].includes(code) || Object.hasOwn(organizationRoles,custom.role) || !/^[a-z][a-z0-9_-]{0,62}$/.test(custom.role)) throw Error("Invalid staff role binding");
      effective=custom.role;
    }
    const now = new Date();
    await tx.update(roleAssignments).set({revokedAt:now,updatedAt:now}).where(and(eq(roleAssignments.organizationId,org),eq(roleAssignments.principalId,principal.id),isNull(roleAssignments.revokedAt)));
    await tx.insert(roleAssignments).values({organizationId:org,principalId:principal.id,roleId:role.id,dynamicRoleId:input.dynamicRoleId??null,startsAt:now})
      .onConflictDoUpdate({target:[roleAssignments.organizationId,roleAssignments.principalId,roleAssignments.roleId],set:{dynamicRoleId:input.dynamicRoleId??null,revokedAt:null,expiresAt:null,startsAt:now,updatedAt:now,assignedById:null}});
    await tx.update(member).set({role:effective}).where(and(eq(member.organizationId,org),eq(member.id,m.id)));
    await tx.update(principals).set({status:"ACTIVE",updatedAt:now}).where(and(eq(principals.organizationId,org),eq(principals.id,principal.id)));
    await tx.insert(auditEvents).values({organizationId:org,action:"provision",resource:"principal",resourceId:principal.id,outcome:"success",metadata:{previousRole:m.role,effective,code,approval:input.approvalReference,operator:input.operatorReference}});
    return principal.id;
  });
}
