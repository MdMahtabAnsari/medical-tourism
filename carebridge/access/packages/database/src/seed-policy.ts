import { db, roles, permissions, rolePermissions } from "./index.js";
import { policy, roleNames } from "./policy.js";
import { eq } from "drizzle-orm";

/** Run after a verified organization is created; do not automatically assign any role. */
export async function seedPolicy(organizationId: string) {
  await db.transaction(async (tx) => {
    for (const [code, name] of Object.entries(roleNames)) {
      await tx.insert(roles).values({ organizationId, code, name, isSystem: true }).onConflictDoNothing({ target: [roles.organizationId, roles.code] });
    }
    for (const code of [...new Set(policy.map(p => p.permission))]) {
      const [resource, action] = code.split(".");
      await tx.insert(permissions).values({ organizationId, code, resource, action }).onConflictDoNothing({ target: [permissions.organizationId, permissions.code] });
    }
    const roleRows = await tx.select().from(roles).where(eq(roles.organizationId, organizationId));
    const permissionRows = await tx.select().from(permissions).where(eq(permissions.organizationId, organizationId));
    const roleMap = new Map(roleRows.map(r => [r.code, r.id]));
    const permMap = new Map(permissionRows.map(p => [p.code, p.id]));
    for (const grant of policy) {
      await tx.insert(rolePermissions).values({ organizationId, roleId: roleMap.get(grant.role)!, permissionId: permMap.get(grant.permission)!, scope: grant.scope }).onConflictDoNothing({ target: [rolePermissions.organizationId, rolePermissions.roleId, rolePermissions.permissionId] });
    }
  });
}
