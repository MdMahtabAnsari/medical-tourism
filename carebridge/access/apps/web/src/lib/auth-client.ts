import { createAuthClient } from "better-auth/react";
import { organizationClient, twoFactorClient } from "better-auth/client/plugins";
import { ac, organizationRoles } from "@carebridge/auth/permissions";

export const authClient = createAuthClient({
  plugins: [organizationClient({ teams:{enabled:true}, dynamicAccessControl:{enabled:true}, ac, roles: organizationRoles }), twoFactorClient()],
});

// UI hint only. Fetch the user's live grants from GET /api/v1/me/context.
export function canRequestRelease() {
  return authClient.organization.checkRolePermission({
    role: "coordinator", permissions: { quotes: ["request_release"] },
  });
}
