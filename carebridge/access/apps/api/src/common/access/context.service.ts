import { Injectable, ForbiddenException, UnauthorizedException } from "@nestjs/common";
import { allowsBoundGrant, matchesKind } from "@carebridge/auth/permissions";
import { auth } from "@carebridge/auth";
import { db, organizationRole, member, principals, roles, roleAssignments, rolePermissions, permissions } from "@carebridge/database";
import { fromNodeHeaders } from "better-auth/node";
import { and, eq, gt, lte, isNull, or } from "drizzle-orm";
import type { Request } from "express";

export type RecordScope = "ORGANIZATION" | "TEAM" | "ASSIGNED" | "PARTNER" | "SHARED" | "SELF" | "METADATA";
export interface AccessContext { organizationId: string; userId: string; principalId: string; grants: { roleId: string; role: string; scope: RecordScope; fieldPolicy: unknown }[] }

@Injectable()
export class AccessContextService {
  async require(req: Request, permission: string): Promise<AccessContext> {
    const authSession = await auth.api.getSession({ headers: fromNodeHeaders(req.headers) });
    if (!authSession || !authSession.user.emailVerified) throw new UnauthorizedException();
    const orgId = req.headers["x-organization-id"];
    if (typeof orgId !== "string" || !orgId || orgId.length > 128) throw new ForbiddenException("Organization required");
    // Membership is looked up, never inferred from the untrusted header or Better Auth role.
    const [identity] = await db.select({ id: principals.id, memberRole: member.role, kind: principals.kind }).from(principals)
      .innerJoin(member, and(eq(member.id, principals.memberId), eq(member.organizationId, orgId), eq(member.userId, authSession.user.id)))
      .where(and(eq(principals.organizationId, orgId), eq(principals.userId, authSession.user.id), eq(principals.status, "ACTIVE")));
    if ((authSession.session as {activeOrganizationId?:string}).activeOrganizationId !== orgId || !identity) throw new ForbiddenException();
    const now = new Date();
    const rows = await db.select({ binding:roleAssignments.dynamicRoleId, name:organizationRole.role, json:organizationRole.permission, roleId: roles.id, role: roles.code, scope: rolePermissions.scope, fieldPolicy: rolePermissions.fieldPolicy })
      .from(roleAssignments)
      .leftJoin(organizationRole,and(eq(organizationRole.organizationId,orgId),eq(organizationRole.id,roleAssignments.dynamicRoleId)))
      .innerJoin(roles, and(eq(roles.organizationId, orgId), eq(roles.id, roleAssignments.roleId), eq(roles.active, true)))
      .innerJoin(rolePermissions, and(eq(rolePermissions.organizationId, orgId), eq(rolePermissions.roleId, roles.id)))
      .innerJoin(permissions, and(eq(permissions.organizationId, orgId), eq(permissions.id, rolePermissions.permissionId), eq(permissions.code, permission)))
      .where(and(eq(roleAssignments.organizationId, orgId), eq(roleAssignments.principalId, identity.id),
        isNull(roleAssignments.revokedAt), lte(roleAssignments.startsAt, now), or(isNull(roleAssignments.expiresAt), gt(roleAssignments.expiresAt, now))));
    const grants = rows.filter(g => matchesKind(identity.kind, g.role)
      && allowsBoundGrant(identity.memberRole,g.role,permission,g.binding,g.name,g.json)).map(({roleId,role,scope,fieldPolicy})=>({roleId,role,scope,fieldPolicy}));
    if (!grants.length) throw new ForbiddenException();
    return { organizationId: orgId, userId: authSession.user.id, principalId: identity.id, grants };
  }
}
