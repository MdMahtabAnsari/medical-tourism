import "dotenv/config";
import { organization, twoFactor } from "better-auth/plugins";

import { ac, organizationRoles } from "./permissions.js";
import { APIError, createAuthMiddleware } from "better-auth/api";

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
    // This template permits only invitation acceptance through the public organization API.
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path.startsWith("/organization/") && ctx.path !== "/organization/accept-invitation") {
          throw new APIError("FORBIDDEN", { message: "Use the scoped CRM API" });
        }
      }),
    },
    plugins: [
      organization({ ac, roles: organizationRoles, creatorRole: "owner", allowUserToCreateOrganization: false }),
      twoFactor(),
    ],
  };
}
