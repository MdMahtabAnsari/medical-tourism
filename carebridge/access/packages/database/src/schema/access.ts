import { pgTable, uuid, text, boolean, integer, date, timestamp, numeric, varchar, bigint, jsonb, unique, index, foreignKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organization, user, member } from "./auth.js";
import { principalKindEnum, principalStatusEnum, scopeEnum } from "./enums.js";

/** Tenant branding, localisation and booking defaults. */
export const orgSettings = pgTable("org_settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  legalName: text("legal_name").notNull(),
  displayName: text("display_name").notNull(),
  baseCurrency: varchar("base_currency", { length: 3 }).notNull().default("USD"),
  timezone: text("timezone").notNull().default("Asia/Kolkata"),
  defaultLocale: text("default_locale").notNull().default("en"),
  nextCaseSequence: integer("next_case_sequence").notNull().default(1),
  quoteValidityDays: integer("quote_validity_days").notNull().default(14),
}, (t) => [
  unique("org_settings_org_id_uq").on(t.organizationId, t.id),
  unique("org_settings_u1").on(t.organizationId),
  check("org_settings_c1", sql`${t.nextCaseSequence} > 0`),
  check("org_settings_c2", sql`${t.quoteValidityDays} > 0`),
]);
export type OrgSettingsSelect = typeof orgSettings.$inferSelect;
export type OrgSettingsInsert = typeof orgSettings.$inferInsert;

/** Staff teams for scope and routing. */
export const departments = pgTable("departments", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  name: text("name").notNull(),
  code: text("code").notNull(),
  active: boolean("active").notNull().default(true),
}, (t) => [
  unique("departments_org_id_uq").on(t.organizationId, t.id),
  unique("departments_u1").on(t.organizationId, t.code),
]);
export type DepartmentsSelect = typeof departments.$inferSelect;
export type DepartmentsInsert = typeof departments.$inferInsert;

/** Domain identity linked to Better Auth user and membership; external identities have narrowly scoped grants. */
export const principals = pgTable("principals", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  userId: text("user_id").references(() => user.id, { onDelete: "restrict" }).notNull(),
  memberId: text("member_id").references(() => member.id, { onDelete: "restrict" }),
  kind: principalKindEnum("kind").notNull(),
  status: principalStatusEnum("status").notNull().default("INVITED"),
  departmentId: uuid("department_id"),
  displayName: text("display_name").notNull(),
}, (t) => [
  unique("principals_org_id_uq").on(t.organizationId, t.id),
  unique("principals_u1").on(t.organizationId, t.userId),
  unique("principals_u2").on(t.organizationId, t.memberId),
  index("principals_i1").on(t.organizationId, t.departmentId, t.status),
  foreignKey({ name: "principals_department_id_fk", columns: [t.organizationId, t.departmentId], foreignColumns: [departments.organizationId, departments.id] }).onDelete("restrict"),
]);
export type PrincipalsSelect = typeof principals.$inferSelect;
export type PrincipalsInsert = typeof principals.$inferInsert;

/** Built-in or custom tenant-level business roles; independent of auth plugin role. */
export const roles = pgTable("roles", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  code: text("code").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  isSystem: boolean("is_system").notNull().default(false),
  active: boolean("active").notNull().default(true),
}, (t) => [
  unique("roles_org_id_uq").on(t.organizationId, t.id),
  unique("roles_u1").on(t.organizationId, t.code),
]);
export type RolesSelect = typeof roles.$inferSelect;
export type RolesInsert = typeof roles.$inferInsert;

/** Atomic resource/action and field projection keys. */
export const permissions = pgTable("permissions", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  code: text("code").notNull(),
  resource: text("resource").notNull(),
  action: text("action").notNull(),
  description: text("description"),
}, (t) => [
  unique("permissions_org_id_uq").on(t.organizationId, t.id),
  unique("permissions_u1").on(t.organizationId, t.code),
  index("permissions_i1").on(t.organizationId, t.resource, t.action),
]);
export type PermissionsSelect = typeof permissions.$inferSelect;
export type PermissionsInsert = typeof permissions.$inferInsert;

/** Role grants per permission with record scope and optional projection policy. */
export const rolePermissions = pgTable("role_permissions", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  roleId: uuid("role_id").notNull(),
  permissionId: uuid("permission_id").notNull(),
  scope: scopeEnum("scope").notNull(),
  fieldPolicy: jsonb("field_policy").$type<Record<string, unknown>>(),
}, (t) => [
  unique("role_permissions_org_id_uq").on(t.organizationId, t.id),
  unique("role_permissions_u1").on(t.organizationId, t.roleId, t.permissionId),
  index("role_permissions_i1").on(t.organizationId, t.permissionId),
  foreignKey({ name: "role_permissions_role_id_fk", columns: [t.organizationId, t.roleId], foreignColumns: [roles.organizationId, roles.id] }).onDelete("restrict"),
  foreignKey({ name: "role_permissions_permission_id_fk", columns: [t.organizationId, t.permissionId], foreignColumns: [permissions.organizationId, permissions.id] }).onDelete("restrict"),
]);
export type RolePermissionsSelect = typeof rolePermissions.$inferSelect;
export type RolePermissionsInsert = typeof rolePermissions.$inferInsert;

/** Membership-to-business-role mapping, activation interval and approver. */
export const roleAssignments = pgTable("role_assignments", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  principalId: uuid("principal_id").notNull(),
  roleId: uuid("role_id").notNull(),
  assignedById: uuid("assigned_by_id"),
  startsAt: timestamp("starts_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }),
  revokedAt: timestamp("revoked_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("role_assignments_org_id_uq").on(t.organizationId, t.id),
  unique("role_assignments_u1").on(t.organizationId, t.principalId, t.roleId),
  index("role_assignments_i1").on(t.organizationId, t.roleId, t.revokedAt),
  foreignKey({ name: "role_assignments_principal_id_fk", columns: [t.organizationId, t.principalId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  foreignKey({ name: "role_assignments_role_id_fk", columns: [t.organizationId, t.roleId], foreignColumns: [roles.organizationId, roles.id] }).onDelete("restrict"),
  foreignKey({ name: "role_assignments_assigned_by_id_fk", columns: [t.organizationId, t.assignedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("role_assignments_assigned_by_id_idx").on(t.organizationId, t.assignedById),
]);
export type RoleAssignmentsSelect = typeof roleAssignments.$inferSelect;
export type RoleAssignmentsInsert = typeof roleAssignments.$inferInsert;

/** Time-limited approved permission exception. */
export const accessExceptions = pgTable("access_exceptions", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  principalId: uuid("principal_id").notNull(),
  permissionId: uuid("permission_id").notNull(),
  reason: text("reason").notNull(),
  scope: scopeEnum("scope").notNull(),
  startsAt: timestamp("starts_at", { withTimezone: true, mode: "date" }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }).notNull(),
  revokedAt: timestamp("revoked_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("access_exceptions_org_id_uq").on(t.organizationId, t.id),
  index("access_exceptions_i1").on(t.organizationId, t.principalId, t.expiresAt),
  foreignKey({ name: "access_exceptions_principal_id_fk", columns: [t.organizationId, t.principalId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  foreignKey({ name: "access_exceptions_permission_id_fk", columns: [t.organizationId, t.permissionId], foreignColumns: [permissions.organizationId, permissions.id] }).onDelete("restrict"),
  index("access_exceptions_permission_id_idx").on(t.organizationId, t.permissionId),
  check("access_exceptions_c1", sql`${t.expiresAt} > ${t.startsAt}`),
]);
export type AccessExceptionsSelect = typeof accessExceptions.$inferSelect;
export type AccessExceptionsInsert = typeof accessExceptions.$inferInsert;
