import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@carebridge/database";
import * as authSchema from "@carebridge/database/auth-schema";
import { authOptions } from "./options.js";

// Keep experimental Better Auth joins disabled until RC adapter compatibility is tested.
// The adapter is supplied explicit auth tables, not the raw relations object.
export const auth = betterAuth({
  ...authOptions(),
  database: drizzleAdapter(db, { provider: "pg", schema: authSchema }),
});
