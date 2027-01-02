import { pgTable, uuid, text, boolean, integer, date, timestamp, numeric, varchar, bigint, jsonb, unique, index, foreignKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organization, user, member } from "./auth.js";
import { appointmentStatusEnum, documentKindEnum, documentStatusEnum, fileClassEnum, grantStatusEnum, portalVisibilityEnum, reviewStatusEnum, taskStatusEnum } from "./enums.js";
import { cases, consents, patients } from "./crm.js";
import { doctors, hospitals, partners } from "./providers.js";
import { principals } from "./access.js";

/** Request licensed clinician review; stores workflow and encrypted report reference, not automated diagnosis. */
export const medicalReviews = pgTable("medical_reviews", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  doctorId: uuid("doctor_id"),
  reviewerId: uuid("reviewer_id"),
  status: reviewStatusEnum("status").notNull().default("REQUESTED"),
  requestNoteCiphertext: text("request_note_ciphertext"),
  summaryCiphertext: text("summary_ciphertext"),
  keyVersion: text("key_version"),
  requestedAt: timestamp("requested_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("medical_reviews_org_id_uq").on(t.organizationId, t.id),
  index("medical_reviews_i1").on(t.organizationId, t.caseId, t.status),
  index("medical_reviews_i2").on(t.organizationId, t.reviewerId, t.status),
  foreignKey({ name: "medical_reviews_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "medical_reviews_doctor_id_fk", columns: [t.organizationId, t.doctorId], foreignColumns: [doctors.organizationId, doctors.id] }).onDelete("restrict"),
  index("medical_reviews_doctor_id_idx").on(t.organizationId, t.doctorId),
  foreignKey({ name: "medical_reviews_reviewer_id_fk", columns: [t.organizationId, t.reviewerId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
]);
export type MedicalReviewsSelect = typeof medicalReviews.$inferSelect;
export type MedicalReviewsInsert = typeof medicalReviews.$inferInsert;

/** Consultation, hospital visit and post-care schedule. */
export const appointments = pgTable("appointments", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  hospitalId: uuid("hospital_id"),
  doctorId: uuid("doctor_id"),
  startsAt: timestamp("starts_at", { withTimezone: true, mode: "date" }).notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true, mode: "date" }).notNull(),
  timezone: text("timezone").notNull(),
  appointmentType: text("appointment_type").notNull(),
  status: appointmentStatusEnum("status").notNull().default("REQUESTED"),
  meetingUrl: text("meeting_url"),
  externalReference: text("external_reference"),
}, (t) => [
  unique("appointments_org_id_uq").on(t.organizationId, t.id),
  index("appointments_i1").on(t.organizationId, t.caseId, t.startsAt),
  index("appointments_i2").on(t.organizationId, t.doctorId, t.startsAt),
  index("appointments_i3").on(t.organizationId, t.status),
  foreignKey({ name: "appointments_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "appointments_hospital_id_fk", columns: [t.organizationId, t.hospitalId], foreignColumns: [hospitals.organizationId, hospitals.id] }).onDelete("restrict"),
  index("appointments_hospital_id_idx").on(t.organizationId, t.hospitalId),
  foreignKey({ name: "appointments_doctor_id_fk", columns: [t.organizationId, t.doctorId], foreignColumns: [doctors.organizationId, doctors.id] }).onDelete("restrict"),
  check("appointments_c1", sql`${t.endsAt} > ${t.startsAt}`),
]);
export type AppointmentsSelect = typeof appointments.$inferSelect;
export type AppointmentsInsert = typeof appointments.$inferInsert;

/** Private object metadata; blob content is not in PostgreSQL. */
export const documents = pgTable("documents", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  patientId: uuid("patient_id").notNull(),
  caseId: uuid("case_id"),
  kind: documentKindEnum("kind").notNull(),
  classification: fileClassEnum("classification").notNull(),
  title: text("title").notNull(),
  status: documentStatusEnum("status").notNull().default("PENDING_SCAN"),
  visibility: portalVisibilityEnum("visibility").notNull().default("PRIVATE"),
  uploadedById: uuid("uploaded_by_id"),
  currentVersion: integer("current_version").notNull().default(1),
  archivedAt: timestamp("archived_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("documents_org_id_uq").on(t.organizationId, t.id),
  index("documents_i1").on(t.organizationId, t.patientId, t.kind),
  index("documents_i2").on(t.organizationId, t.caseId, t.status),
  foreignKey({ name: "documents_patient_id_fk", columns: [t.organizationId, t.patientId], foreignColumns: [patients.organizationId, patients.id] }).onDelete("restrict"),
  foreignKey({ name: "documents_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "documents_uploaded_by_id_fk", columns: [t.organizationId, t.uploadedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("documents_uploaded_by_id_idx").on(t.organizationId, t.uploadedById),
  check("documents_c1", sql`${t.currentVersion} > 0`),
]);
export type DocumentsSelect = typeof documents.$inferSelect;
export type DocumentsInsert = typeof documents.$inferInsert;

/** Immutable encrypted object version, scan state and checksum. */
export const documentVersions = pgTable("document_versions", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  documentId: uuid("document_id").notNull(),
  version: integer("version").notNull(),
  objectKey: text("object_key").notNull(),
  mimeType: text("mime_type").notNull(),
  byteSize: bigint("byte_size", { mode: "bigint" }).notNull(),
  checksumSha256: text("checksum_sha256").notNull(),
  encryptionKeyVersion: text("encryption_key_version").notNull(),
  status: documentStatusEnum("status").notNull().default("PENDING_SCAN"),
  uploadedById: uuid("uploaded_by_id"),
}, (t) => [
  unique("document_versions_org_id_uq").on(t.organizationId, t.id),
  unique("document_versions_u1").on(t.organizationId, t.documentId, t.version),
  unique("document_versions_u2").on(t.organizationId, t.objectKey),
  index("document_versions_i1").on(t.organizationId, t.documentId),
  foreignKey({ name: "document_versions_document_id_fk", columns: [t.organizationId, t.documentId], foreignColumns: [documents.organizationId, documents.id] }).onDelete("restrict"),
  foreignKey({ name: "document_versions_uploaded_by_id_fk", columns: [t.organizationId, t.uploadedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("document_versions_uploaded_by_id_idx").on(t.organizationId, t.uploadedById),
  check("document_versions_c1", sql`${t.version} > 0`),
  check("document_versions_c2", sql`${t.byteSize} > 0`),
]);
export type DocumentVersionsSelect = typeof documentVersions.$inferSelect;
export type DocumentVersionsInsert = typeof documentVersions.$inferInsert;

/** Individual file authorization separate from case sharing. */
export const documentGrants = pgTable("document_grants", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  documentId: uuid("document_id").notNull(),
  principalId: uuid("principal_id"),
  partnerId: uuid("partner_id"),
  consentId: uuid("consent_id"),
  grantedById: uuid("granted_by_id").notNull(),
  status: grantStatusEnum("status").notNull().default("PENDING"),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }).notNull(),
  revokedAt: timestamp("revoked_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("document_grants_org_id_uq").on(t.organizationId, t.id),
  index("document_grants_i1").on(t.organizationId, t.documentId, t.status),
  index("document_grants_i2").on(t.organizationId, t.principalId, t.status),
  index("document_grants_i3").on(t.organizationId, t.partnerId, t.status),
  foreignKey({ name: "document_grants_document_id_fk", columns: [t.organizationId, t.documentId], foreignColumns: [documents.organizationId, documents.id] }).onDelete("restrict"),
  foreignKey({ name: "document_grants_principal_id_fk", columns: [t.organizationId, t.principalId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  foreignKey({ name: "document_grants_partner_id_fk", columns: [t.organizationId, t.partnerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  foreignKey({ name: "document_grants_consent_id_fk", columns: [t.organizationId, t.consentId], foreignColumns: [consents.organizationId, consents.id] }).onDelete("restrict"),
  index("document_grants_consent_id_idx").on(t.organizationId, t.consentId),
  foreignKey({ name: "document_grants_granted_by_id_fk", columns: [t.organizationId, t.grantedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("document_grants_granted_by_id_idx").on(t.organizationId, t.grantedById),
  check("document_grants_c1", sql`(${t.principalId} IS NOT NULL) <> (${t.partnerId} IS NOT NULL)`),
]);
export type DocumentGrantsSelect = typeof documentGrants.$inferSelect;
export type DocumentGrantsInsert = typeof documentGrants.$inferInsert;

/** Non-clinical itinerary and follow-up instructions originating from providers. */
export const carePlans = pgTable("care_plans", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  authorId: uuid("author_id"),
  doctorId: uuid("doctor_id"),
  summaryCiphertext: text("summary_ciphertext").notNull(),
  keyVersion: text("key_version"),
  visibleToPatient: boolean("visible_to_patient").notNull().default(false),
  publishedAt: timestamp("published_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("care_plans_org_id_uq").on(t.organizationId, t.id),
  index("care_plans_i1").on(t.organizationId, t.caseId),
  foreignKey({ name: "care_plans_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "care_plans_author_id_fk", columns: [t.organizationId, t.authorId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("care_plans_author_id_idx").on(t.organizationId, t.authorId),
  foreignKey({ name: "care_plans_doctor_id_fk", columns: [t.organizationId, t.doctorId], foreignColumns: [doctors.organizationId, doctors.id] }).onDelete("restrict"),
  index("care_plans_doctor_id_idx").on(t.organizationId, t.doctorId),
]);
export type CarePlansSelect = typeof carePlans.$inferSelect;
export type CarePlansInsert = typeof carePlans.$inferInsert;

/** Planned/actual care progression and non-clinical milestone. */
export const careMilestones = pgTable("care_milestones", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  name: text("name").notNull(),
  plannedAt: timestamp("planned_at", { withTimezone: true, mode: "date" }),
  completedAt: timestamp("completed_at", { withTimezone: true, mode: "date" }),
  notes: text("notes"),
  status: taskStatusEnum("status").notNull().default("OPEN"),
}, (t) => [
  unique("care_milestones_org_id_uq").on(t.organizationId, t.id),
  index("care_milestones_i1").on(t.organizationId, t.caseId, t.status),
  foreignKey({ name: "care_milestones_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
]);
export type CareMilestonesSelect = typeof careMilestones.$inferSelect;
export type CareMilestonesInsert = typeof careMilestones.$inferInsert;
