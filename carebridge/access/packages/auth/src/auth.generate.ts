// CLI-only config: intentionally does not import the app db or generated auth schema.
import "dotenv/config";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { drizzle } from "drizzle-orm/node-postgres";
import { authOptions } from "./options.js";
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const db = drizzle(process.env.DATABASE_URL);
export const auth = betterAuth({
  ...authOptions(),
  database: drizzleAdapter(db, { provider: "pg" }),
});
