import { pgTable, uuid, text, boolean, integer, date, timestamp, numeric, varchar, bigint, jsonb, unique, index, foreignKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organization, user, member, team } from "./auth.js";
import { caseAssignmentKindEnum, caseStatusEnum, channelEnum, consentStatusEnum, directionEnum, genderEnum, grantStatusEnum, leadSourceEnum, leadStatusEnum, priorityEnum, scopeEnum, taskStatusEnum } from "./enums.js";
import { doctors, hospitals, partners, treatments } from "./providers.js";
import { principals } from "./access.js";

/** Inquiry pipeline, assigned sales owner and contact preference. */
export const leads = pgTable("leads", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  assignedTeamId: text("assigned_team_id"),
  leadNumber: text("lead_number").notNull(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  country: varchar("country", { length: 2 }),
  preferredLanguage: text("preferred_language"),
  source: leadSourceEnum("source").notNull().default("WEBSITE"),
  status: leadStatusEnum("status").notNull().default("NEW"),
  priority: priorityEnum("priority").notNull().default("NORMAL"),
  referralPartnerId: uuid("referral_partner_id"),
  assignedToId: uuid("assigned_to_id"),
  requestedTreatmentId: uuid("requested_treatment_id"),
  nextFollowupAt: timestamp("next_followup_at", { withTimezone: true, mode: "date" }),
  lostReason: text("lost_reason"),
  version: integer("version").notNull().default(0),
}, (t) => [
  foreignKey({name:"lead_team_fk",columns:[t.organizationId,t.assignedTeamId],foreignColumns:[team.organizationId,team.id]}).onDelete("restrict"),
  index("lead_team_idx").on(t.organizationId,t.assignedTeamId),
  unique("leads_org_id_uq").on(t.organizationId, t.id),
  unique("leads_u1").on(t.organizationId, t.leadNumber),
  index("leads_i1").on(t.organizationId, t.status, t.assignedToId),
  index("leads_i2").on(t.organizationId, t.nextFollowupAt),
  index("leads_i3").on(t.organizationId, t.referralPartnerId),
  foreignKey({ name: "leads_referral_partner_id_fk", columns: [t.organizationId, t.referralPartnerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  foreignKey({ name: "leads_assigned_to_id_fk", columns: [t.organizationId, t.assignedToId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("leads_assigned_to_id_idx").on(t.organizationId, t.assignedToId),
  foreignKey({ name: "leads_requested_treatment_id_fk", columns: [t.organizationId, t.requestedTreatmentId], foreignColumns: [treatments.organizationId, treatments.id] }).onDelete("restrict"),
  index("leads_requested_treatment_id_idx").on(t.organizationId, t.requestedTreatmentId),
]);
export type LeadsSelect = typeof leads.$inferSelect;
export type LeadsInsert = typeof leads.$inferInsert;

/** Contact, outcome, internal note and stage changes. */
export const leadActivities = pgTable("lead_activities", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  leadId: uuid("lead_id").notNull(),
  actorId: uuid("actor_id"),
  channel: channelEnum("channel").notNull(),
  direction: directionEnum("direction").notNull(),
  subject: text("subject").notNull(),
  note: text("note"),
  occurredAt: timestamp("occurred_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
}, (t) => [
  unique("lead_activities_org_id_uq").on(t.organizationId, t.id),
  index("lead_activities_i1").on(t.organizationId, t.leadId, t.occurredAt),
  foreignKey({ name: "lead_activities_lead_id_fk", columns: [t.organizationId, t.leadId], foreignColumns: [leads.organizationId, leads.id] }).onDelete("restrict"),
  foreignKey({ name: "lead_activities_actor_id_fk", columns: [t.organizationId, t.actorId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("lead_activities_actor_id_idx").on(t.organizationId, t.actorId),
]);
export type LeadActivitiesSelect = typeof leadActivities.$inferSelect;
export type LeadActivitiesInsert = typeof leadActivities.$inferInsert;

/** Patient demographic profile; sensitive identity data kept separately. */
export const patients = pgTable("patients", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  patientNumber: text("patient_number").notNull(),
  leadId: uuid("lead_id"),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  birthDate: date("birth_date"),
  gender: genderEnum("gender").notNull().default("UNDISCLOSED"),
  country: varchar("country", { length: 2 }).notNull(),
  preferredLanguage: text("preferred_language"),
  timezone: text("timezone"),
  emergencyContactCiphertext: text("emergency_contact_ciphertext"),
  archivedAt: timestamp("archived_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("patients_org_id_uq").on(t.organizationId, t.id),
  unique("patients_u1").on(t.organizationId, t.patientNumber),
  unique("patients_u2").on(t.organizationId, t.leadId),
  index("patients_i1").on(t.organizationId, t.country),
  index("patients_i2").on(t.organizationId, t.email),
  foreignKey({ name: "patients_lead_id_fk", columns: [t.organizationId, t.leadId], foreignColumns: [leads.organizationId, leads.id] }).onDelete("restrict"),
]);
export type PatientsSelect = typeof patients.$inferSelect;
export type PatientsInsert = typeof patients.$inferInsert;

/** Encrypted identity/passport details, restricted and never directly exposed. */
export const patientIdentities = pgTable("patient_identities", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  patientId: uuid("patient_id").notNull(),
  passportCiphertext: text("passport_ciphertext").notNull(),
  passportFingerprint: text("passport_fingerprint"),
  issuingCountry: varchar("issuing_country", { length: 2 }).notNull(),
  expiryDate: date("expiry_date"),
  maskedNumber: text("masked_number"),
  keyVersion: text("key_version").notNull(),
}, (t) => [
  unique("patient_identities_org_id_uq").on(t.organizationId, t.id),
  unique("patient_identities_u1").on(t.organizationId, t.patientId),
  index("patient_identities_i1").on(t.organizationId, t.passportFingerprint),
  foreignKey({ name: "patient_identities_patient_id_fk", columns: [t.organizationId, t.patientId], foreignColumns: [patients.organizationId, patients.id] }).onDelete("restrict"),
]);
export type PatientIdentitiesSelect = typeof patientIdentities.$inferSelect;
export type PatientIdentitiesInsert = typeof patientIdentities.$inferInsert;

/** Patient-to-login association after verified identity match. */
export const patientPortalLinks = pgTable("patient_portal_links", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  patientId: uuid("patient_id").notNull(),
  principalId: uuid("principal_id").notNull(),
  verifiedAt: timestamp("verified_at", { withTimezone: true, mode: "date" }),
  revokedAt: timestamp("revoked_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("patient_portal_links_org_id_uq").on(t.organizationId, t.id),
  unique("patient_portal_links_u1").on(t.organizationId, t.patientId, t.principalId),
  index("patient_portal_links_i1").on(t.organizationId, t.principalId),
  foreignKey({ name: "patient_portal_links_patient_id_fk", columns: [t.organizationId, t.patientId], foreignColumns: [patients.organizationId, patients.id] }).onDelete("restrict"),
  foreignKey({ name: "patient_portal_links_principal_id_fk", columns: [t.organizationId, t.principalId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
]);
export type PatientPortalLinksSelect = typeof patientPortalLinks.$inferSelect;
export type PatientPortalLinksInsert = typeof patientPortalLinks.$inferInsert;

/** Purpose-specific consent receipt, version and withdrawal. */
export const consents = pgTable("consents", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  patientId: uuid("patient_id").notNull(),
  purpose: text("purpose").notNull(),
  version: text("version").notNull(),
  status: consentStatusEnum("status").notNull().default("PENDING"),
  grantedAt: timestamp("granted_at", { withTimezone: true, mode: "date" }),
  revokedAt: timestamp("revoked_at", { withTimezone: true, mode: "date" }),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }),
  evidenceReference: text("evidence_reference"),
  recordedById: uuid("recorded_by_id"),
}, (t) => [
  unique("consents_org_id_uq").on(t.organizationId, t.id),
  index("consents_i1").on(t.organizationId, t.patientId, t.purpose, t.status),
  foreignKey({ name: "consents_patient_id_fk", columns: [t.organizationId, t.patientId], foreignColumns: [patients.organizationId, patients.id] }).onDelete("restrict"),
  foreignKey({ name: "consents_recorded_by_id_fk", columns: [t.organizationId, t.recordedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("consents_recorded_by_id_idx").on(t.organizationId, t.recordedById),
]);
export type ConsentsSelect = typeof consents.$inferSelect;
export type ConsentsInsert = typeof consents.$inferInsert;

/** Travel treatment episode; independent from lead and patient. */
export const cases = pgTable("cases", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseNumber: text("case_number").notNull(),
  patientId: uuid("patient_id").notNull(),
  leadId: uuid("lead_id"),
  treatmentId: uuid("treatment_id"),
  status: caseStatusEnum("status").notNull().default("ENQUIRY"),
  priority: priorityEnum("priority").notNull().default("NORMAL"),
  destinationCountry: varchar("destination_country", { length: 2 }),
  destinationCity: text("destination_city"),
  arrivalTarget: date("arrival_target"),
  primaryCoordinatorId: uuid("primary_coordinator_id"),
  preferredHospitalId: uuid("preferred_hospital_id"),
  preferredDoctorId: uuid("preferred_doctor_id"),
  closureReason: text("closure_reason"),
  closedAt: timestamp("closed_at", { withTimezone: true, mode: "date" }),
  version: integer("version").notNull().default(0),
}, (t) => [
  unique("cases_org_id_uq").on(t.organizationId, t.id),
  unique("cases_u1").on(t.organizationId, t.caseNumber),
  index("cases_i1").on(t.organizationId, t.patientId, t.status),
  index("cases_i2").on(t.organizationId, t.status, t.primaryCoordinatorId),
  index("cases_i3").on(t.organizationId, t.arrivalTarget),
  foreignKey({ name: "cases_patient_id_fk", columns: [t.organizationId, t.patientId], foreignColumns: [patients.organizationId, patients.id] }).onDelete("restrict"),
  foreignKey({ name: "cases_lead_id_fk", columns: [t.organizationId, t.leadId], foreignColumns: [leads.organizationId, leads.id] }).onDelete("restrict"),
  index("cases_lead_id_idx").on(t.organizationId, t.leadId),
  foreignKey({ name: "cases_treatment_id_fk", columns: [t.organizationId, t.treatmentId], foreignColumns: [treatments.organizationId, treatments.id] }).onDelete("restrict"),
  index("cases_treatment_id_idx").on(t.organizationId, t.treatmentId),
  foreignKey({ name: "cases_primary_coordinator_id_fk", columns: [t.organizationId, t.primaryCoordinatorId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("cases_primary_coordinator_id_idx").on(t.organizationId, t.primaryCoordinatorId),
  foreignKey({ name: "cases_preferred_hospital_id_fk", columns: [t.organizationId, t.preferredHospitalId], foreignColumns: [hospitals.organizationId, hospitals.id] }).onDelete("restrict"),
  index("cases_preferred_hospital_id_idx").on(t.organizationId, t.preferredHospitalId),
  foreignKey({ name: "cases_preferred_doctor_id_fk", columns: [t.organizationId, t.preferredDoctorId], foreignColumns: [doctors.organizationId, doctors.id] }).onDelete("restrict"),
  index("cases_preferred_doctor_id_idx").on(t.organizationId, t.preferredDoctorId),
  check("cases_c1", sql`${t.version} >= 0`),
]);
export type CasesSelect = typeof cases.$inferSelect;
export type CasesInsert = typeof cases.$inferInsert;

/** Team membership and job assignment per case. */
export const caseAssignments = pgTable("case_assignments", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  principalId: uuid("principal_id").notNull(),
  kind: caseAssignmentKindEnum("kind").notNull(),
  assignedById: uuid("assigned_by_id"),
  active: boolean("active").notNull().default(true),
}, (t) => [
  unique("case_assignments_org_id_uq").on(t.organizationId, t.id),
  unique("case_assignments_u1").on(t.organizationId, t.caseId, t.principalId, t.kind),
  index("case_assignments_i1").on(t.organizationId, t.principalId, t.active),
  foreignKey({ name: "case_assignments_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "case_assignments_principal_id_fk", columns: [t.organizationId, t.principalId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  foreignKey({ name: "case_assignments_assigned_by_id_fk", columns: [t.organizationId, t.assignedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("case_assignments_assigned_by_id_idx").on(t.organizationId, t.assignedById),
]);
export type CaseAssignmentsSelect = typeof caseAssignments.$inferSelect;
export type CaseAssignmentsInsert = typeof caseAssignments.$inferInsert;

/** Append-only case transition timeline. */
export const caseStatusHistory = pgTable("case_status_history", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  fromStatus: caseStatusEnum("from_status"),
  toStatus: caseStatusEnum("to_status").notNull(),
  actorId: uuid("actor_id"),
  reason: text("reason"),
  occurredAt: timestamp("occurred_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
}, (t) => [
  unique("case_status_history_org_id_uq").on(t.organizationId, t.id),
  index("case_status_history_i1").on(t.organizationId, t.caseId, t.occurredAt),
  foreignKey({ name: "case_status_history_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "case_status_history_actor_id_fk", columns: [t.organizationId, t.actorId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("case_status_history_actor_id_idx").on(t.organizationId, t.actorId),
]);
export type CaseStatusHistorySelect = typeof caseStatusHistory.$inferSelect;
export type CaseStatusHistoryInsert = typeof caseStatusHistory.$inferInsert;

/** Consent-backed limited partner/principal case access, explicit expiry. */
export const caseShares = pgTable("case_shares", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  principalId: uuid("principal_id"),
  partnerId: uuid("partner_id"),
  consentId: uuid("consent_id"),
  grantedById: uuid("granted_by_id").notNull(),
  scope: scopeEnum("scope").notNull().default("SHARED"),
  fieldPolicy: jsonb("field_policy").$type<Record<string, unknown>>().notNull(),
  status: grantStatusEnum("status").notNull().default("PENDING"),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }).notNull(),
  revokedAt: timestamp("revoked_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("case_shares_org_id_uq").on(t.organizationId, t.id),
  index("case_shares_i1").on(t.organizationId, t.caseId, t.status),
  index("case_shares_i2").on(t.organizationId, t.principalId, t.status),
  index("case_shares_i3").on(t.organizationId, t.partnerId, t.status),
  foreignKey({ name: "case_shares_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "case_shares_principal_id_fk", columns: [t.organizationId, t.principalId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  foreignKey({ name: "case_shares_partner_id_fk", columns: [t.organizationId, t.partnerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  foreignKey({ name: "case_shares_consent_id_fk", columns: [t.organizationId, t.consentId], foreignColumns: [consents.organizationId, consents.id] }).onDelete("restrict"),
  index("case_shares_consent_id_idx").on(t.organizationId, t.consentId),
  foreignKey({ name: "case_shares_granted_by_id_fk", columns: [t.organizationId, t.grantedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("case_shares_granted_by_id_idx").on(t.organizationId, t.grantedById),
  check("case_shares_c1", sql`(${t.principalId} IS NOT NULL) <> (${t.partnerId} IS NOT NULL)`),
]);
export type CaseSharesSelect = typeof caseShares.$inferSelect;
export type CaseSharesInsert = typeof caseShares.$inferInsert;

/** Patient/lead contact reminders and post-care contact outcomes. */
export const followups = pgTable("followups", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id"),
  leadId: uuid("lead_id"),
  assignedToId: uuid("assigned_to_id").notNull(),
  dueAt: timestamp("due_at", { withTimezone: true, mode: "date" }).notNull(),
  channel: channelEnum("channel").notNull(),
  status: taskStatusEnum("status").notNull().default("OPEN"),
  outcome: text("outcome"),
  completedAt: timestamp("completed_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("followups_org_id_uq").on(t.organizationId, t.id),
  index("followups_i1").on(t.organizationId, t.assignedToId, t.status, t.dueAt),
  index("followups_i2").on(t.organizationId, t.caseId),
  index("followups_i3").on(t.organizationId, t.leadId),
  foreignKey({ name: "followups_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "followups_lead_id_fk", columns: [t.organizationId, t.leadId], foreignColumns: [leads.organizationId, leads.id] }).onDelete("restrict"),
  foreignKey({ name: "followups_assigned_to_id_fk", columns: [t.organizationId, t.assignedToId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  check("followups_c1", sql`(${t.caseId} IS NOT NULL) <> (${t.leadId} IS NOT NULL)`),
]);
export type FollowupsSelect = typeof followups.$inferSelect;
export type FollowupsInsert = typeof followups.$inferInsert;
