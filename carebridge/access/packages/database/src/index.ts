import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { relations } from "./relations.js";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is required");
export const pool = new Pool({ connectionString, max: 10 });
export const db = drizzle({ client: pool, relations });
export type Database = typeof db;
export * from "./schema/index.js";
export { relations } from "./relations.js";
