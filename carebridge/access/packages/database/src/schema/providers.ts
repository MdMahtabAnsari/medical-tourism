import { pgTable, uuid, text, boolean, integer, date, timestamp, numeric, varchar, bigint, jsonb, unique, index, foreignKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organization, user, member } from "./auth.js";
import { providerStatusEnum } from "./enums.js";
import { principals } from "./access.js";

/** Hospital, referral agency, travel vendor or accommodation partner. */
export const partners = pgTable("partners", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  country: varchar("country", { length: 2 }).notNull(),
  city: text("city"),
  website: text("website"),
  status: providerStatusEnum("status").notNull().default("PENDING"),
  contactEmail: text("contact_email"),
  contactPhone: text("contact_phone"),
  contractReference: text("contract_reference"),
}, (t) => [
  unique("partners_org_id_uq").on(t.organizationId, t.id),
  index("partners_i1").on(t.organizationId, t.type, t.status),
  index("partners_i2").on(t.organizationId, t.country),
]);
export type PartnersSelect = typeof partners.$inferSelect;
export type PartnersInsert = typeof partners.$inferInsert;

/** External partner account-to-provider mapping. */
export const partnerMembers = pgTable("partner_members", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  partnerId: uuid("partner_id").notNull(),
  principalId: uuid("principal_id").notNull(),
  active: boolean("active").notNull().default(true),
}, (t) => [
  unique("partner_members_org_id_uq").on(t.organizationId, t.id),
  unique("partner_members_u1").on(t.organizationId, t.partnerId, t.principalId),
  index("partner_members_i1").on(t.organizationId, t.principalId),
  foreignKey({ name: "partner_members_partner_id_fk", columns: [t.organizationId, t.partnerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  foreignKey({ name: "partner_members_principal_id_fk", columns: [t.organizationId, t.principalId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
]);
export type PartnerMembersSelect = typeof partnerMembers.$inferSelect;
export type PartnerMembersInsert = typeof partnerMembers.$inferInsert;

/** Clinical facility profile and verification details. */
export const hospitals = pgTable("hospitals", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  partnerId: uuid("partner_id").notNull(),
  name: text("name").notNull(),
  country: varchar("country", { length: 2 }).notNull(),
  city: text("city").notNull(),
  address: text("address"),
  accreditation: text("accreditation"),
  status: providerStatusEnum("status").notNull().default("PENDING"),
  verifiedAt: timestamp("verified_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("hospitals_org_id_uq").on(t.organizationId, t.id),
  unique("hospitals_u1").on(t.organizationId, t.partnerId, t.name),
  index("hospitals_i1").on(t.organizationId, t.country, t.city),
  index("hospitals_i2").on(t.organizationId, t.status),
  foreignKey({ name: "hospitals_partner_id_fk", columns: [t.organizationId, t.partnerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
]);
export type HospitalsSelect = typeof hospitals.$inferSelect;
export type HospitalsInsert = typeof hospitals.$inferInsert;

/** Medical specialty catalogue. */
export const specialties = pgTable("specialties", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  name: text("name").notNull(),
  slug: text("slug").notNull(),
  active: boolean("active").notNull().default(true),
}, (t) => [
  unique("specialties_org_id_uq").on(t.organizationId, t.id),
  unique("specialties_u1").on(t.organizationId, t.slug),
]);
export type SpecialtiesSelect = typeof specialties.$inferSelect;
export type SpecialtiesInsert = typeof specialties.$inferInsert;

/** Provider physicians with professional identifiers. */
export const doctors = pgTable("doctors", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  hospitalId: uuid("hospital_id").notNull(),
  specialtyId: uuid("specialty_id").notNull(),
  name: text("name").notNull(),
  registrationNumber: text("registration_number"),
  registrationCountry: varchar("registration_country", { length: 2 }),
  languages: jsonb("languages").$type<Record<string, unknown>>(),
  bio: text("bio"),
  status: providerStatusEnum("status").notNull().default("PENDING"),
}, (t) => [
  unique("doctors_org_id_uq").on(t.organizationId, t.id),
  unique("doctors_u1").on(t.organizationId, t.hospitalId, t.registrationNumber),
  index("doctors_i1").on(t.organizationId, t.hospitalId, t.status),
  index("doctors_i2").on(t.organizationId, t.specialtyId),
  foreignKey({ name: "doctors_hospital_id_fk", columns: [t.organizationId, t.hospitalId], foreignColumns: [hospitals.organizationId, hospitals.id] }).onDelete("restrict"),
  foreignKey({ name: "doctors_specialty_id_fk", columns: [t.organizationId, t.specialtyId], foreignColumns: [specialties.organizationId, specialties.id] }).onDelete("restrict"),
]);
export type DoctorsSelect = typeof doctors.$inferSelect;
export type DoctorsInsert = typeof doctors.$inferInsert;

/** Non-diagnostic procedure catalogue. */
export const treatments = pgTable("treatments", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  specialtyId: uuid("specialty_id").notNull(),
  name: text("name").notNull(),
  slug: text("slug").notNull(),
  description: text("description"),
  active: boolean("active").notNull().default(true),
}, (t) => [
  unique("treatments_org_id_uq").on(t.organizationId, t.id),
  unique("treatments_u1").on(t.organizationId, t.slug),
  index("treatments_i1").on(t.organizationId, t.specialtyId),
  foreignKey({ name: "treatments_specialty_id_fk", columns: [t.organizationId, t.specialtyId], foreignColumns: [specialties.organizationId, specialties.id] }).onDelete("restrict"),
]);
export type TreatmentsSelect = typeof treatments.$inferSelect;
export type TreatmentsInsert = typeof treatments.$inferInsert;

/** Facility price range and estimated stay; indicative only. */
export const hospitalTreatments = pgTable("hospital_treatments", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  hospitalId: uuid("hospital_id").notNull(),
  treatmentId: uuid("treatment_id").notNull(),
  currency: varchar("currency", { length: 3 }).notNull(),
  minAmount: numeric("min_amount", { precision: 19, scale: 4 }),
  maxAmount: numeric("max_amount", { precision: 19, scale: 4 }),
  estimatedStayDays: integer("estimated_stay_days"),
  active: boolean("active").notNull().default(true),
}, (t) => [
  unique("hospital_treatments_org_id_uq").on(t.organizationId, t.id),
  unique("hospital_treatments_u1").on(t.organizationId, t.hospitalId, t.treatmentId),
  index("hospital_treatments_i1").on(t.organizationId, t.treatmentId),
  foreignKey({ name: "hospital_treatments_hospital_id_fk", columns: [t.organizationId, t.hospitalId], foreignColumns: [hospitals.organizationId, hospitals.id] }).onDelete("restrict"),
  foreignKey({ name: "hospital_treatments_treatment_id_fk", columns: [t.organizationId, t.treatmentId], foreignColumns: [treatments.organizationId, treatments.id] }).onDelete("restrict"),
  check("hospital_treatments_c1", sql`${t.minAmount} >= 0`),
  check("hospital_treatments_c2", sql`${t.maxAmount} >= ${t.minAmount}`),
  check("hospital_treatments_c3", sql`${t.estimatedStayDays} >= 0`),
]);
export type HospitalTreatmentsSelect = typeof hospitalTreatments.$inferSelect;
export type HospitalTreatmentsInsert = typeof hospitalTreatments.$inferInsert;

/** Commercial terms and restricted agreement reference. */
export const partnerContracts = pgTable("partner_contracts", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  partnerId: uuid("partner_id").notNull(),
  reference: text("reference").notNull(),
  startDate: date("start_date").notNull(),
  endDate: date("end_date"),
  currency: varchar("currency", { length: 3 }).notNull(),
  commissionRate: numeric("commission_rate", { precision: 7, scale: 4 }),
  fixedCommission: numeric("fixed_commission", { precision: 19, scale: 4 }),
  active: boolean("active").notNull().default(false),
}, (t) => [
  unique("partner_contracts_org_id_uq").on(t.organizationId, t.id),
  unique("partner_contracts_u1").on(t.organizationId, t.partnerId, t.reference),
  index("partner_contracts_i1").on(t.organizationId, t.partnerId, t.active),
  foreignKey({ name: "partner_contracts_partner_id_fk", columns: [t.organizationId, t.partnerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  check("partner_contracts_c1", sql`${t.endDate} >= ${t.startDate}`),
  check("partner_contracts_c2", sql`${t.commissionRate} >= 0 AND ${t.commissionRate} <= 100`),
  check("partner_contracts_c3", sql`${t.fixedCommission} >= 0`),
]);
export type PartnerContractsSelect = typeof partnerContracts.$inferSelect;
export type PartnerContractsInsert = typeof partnerContracts.$inferInsert;
