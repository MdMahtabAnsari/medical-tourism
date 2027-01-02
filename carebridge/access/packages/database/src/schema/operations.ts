import { pgTable, uuid, text, boolean, integer, date, timestamp, numeric, varchar, bigint, jsonb, unique, index, foreignKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organization, user, member } from "./auth.js";
import { approvalStatusEnum, approvalTypeEnum, channelEnum, decisionEnum, directionEnum, eventStatusEnum, incidentStatusEnum, messageStatusEnum, priorityEnum, taskStatusEnum } from "./enums.js";
import { caseShares, cases, leads } from "./crm.js";
import { accessExceptions, principals, roles } from "./access.js";
import { documents } from "./clinical.js";
import { commissionSettlements, quotes, refunds } from "./finance.js";
import { partners } from "./providers.js";

/** Operational work items scoped to assigned principal. */
export const tasks = pgTable("tasks", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id"),
  leadId: uuid("lead_id"),
  title: text("title").notNull(),
  description: text("description"),
  assignedToId: uuid("assigned_to_id"),
  createdById: uuid("created_by_id"),
  dueAt: timestamp("due_at", { withTimezone: true, mode: "date" }),
  priority: priorityEnum("priority").notNull().default("NORMAL"),
  status: taskStatusEnum("status").notNull().default("OPEN"),
  completedAt: timestamp("completed_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("tasks_org_id_uq").on(t.organizationId, t.id),
  index("tasks_i1").on(t.organizationId, t.assignedToId, t.status, t.dueAt),
  index("tasks_i2").on(t.organizationId, t.caseId),
  foreignKey({ name: "tasks_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "tasks_lead_id_fk", columns: [t.organizationId, t.leadId], foreignColumns: [leads.organizationId, leads.id] }).onDelete("restrict"),
  index("tasks_lead_id_idx").on(t.organizationId, t.leadId),
  foreignKey({ name: "tasks_assigned_to_id_fk", columns: [t.organizationId, t.assignedToId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  foreignKey({ name: "tasks_created_by_id_fk", columns: [t.organizationId, t.createdById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("tasks_created_by_id_idx").on(t.organizationId, t.createdById),
]);
export type TasksSelect = typeof tasks.$inferSelect;
export type TasksInsert = typeof tasks.$inferInsert;

/** Case-linked or internal message thread. */
export const conversations = pgTable("conversations", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id"),
  leadId: uuid("lead_id"),
  subject: text("subject").notNull(),
  channel: channelEnum("channel").notNull(),
  status: text("status").notNull().default("OPEN"),
  createdById: uuid("created_by_id"),
}, (t) => [
  unique("conversations_org_id_uq").on(t.organizationId, t.id),
  index("conversations_i1").on(t.organizationId, t.caseId),
  index("conversations_i2").on(t.organizationId, t.leadId),
  foreignKey({ name: "conversations_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "conversations_lead_id_fk", columns: [t.organizationId, t.leadId], foreignColumns: [leads.organizationId, leads.id] }).onDelete("restrict"),
  foreignKey({ name: "conversations_created_by_id_fk", columns: [t.organizationId, t.createdById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("conversations_created_by_id_idx").on(t.organizationId, t.createdById),
]);
export type ConversationsSelect = typeof conversations.$inferSelect;
export type ConversationsInsert = typeof conversations.$inferInsert;

/** Explicit message thread participant. */
export const conversationMembers = pgTable("conversation_members", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  conversationId: uuid("conversation_id").notNull(),
  principalId: uuid("principal_id").notNull(),
  active: boolean("active").notNull().default(true),
}, (t) => [
  unique("conversation_members_org_id_uq").on(t.organizationId, t.id),
  unique("conversation_members_u1").on(t.organizationId, t.conversationId, t.principalId),
  index("conversation_members_i1").on(t.organizationId, t.principalId),
  foreignKey({ name: "conversation_members_conversation_id_fk", columns: [t.organizationId, t.conversationId], foreignColumns: [conversations.organizationId, conversations.id] }).onDelete("restrict"),
  foreignKey({ name: "conversation_members_principal_id_fk", columns: [t.organizationId, t.principalId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
]);
export type ConversationMembersSelect = typeof conversationMembers.$inferSelect;
export type ConversationMembersInsert = typeof conversationMembers.$inferInsert;

/** Thread messages; encrypted body and controlled attachment links. */
export const messages = pgTable("messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  conversationId: uuid("conversation_id").notNull(),
  senderId: uuid("sender_id"),
  direction: directionEnum("direction").notNull(),
  channel: channelEnum("channel").notNull(),
  bodyCiphertext: text("body_ciphertext").notNull(),
  keyVersion: text("key_version").notNull(),
  status: messageStatusEnum("status").notNull().default("QUEUED"),
  externalMessageId: text("external_message_id"),
  sentAt: timestamp("sent_at", { withTimezone: true, mode: "date" }),
  readAt: timestamp("read_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("messages_org_id_uq").on(t.organizationId, t.id),
  index("messages_i1").on(t.organizationId, t.conversationId, t.createdAt),
  index("messages_i2").on(t.organizationId, t.status),
  foreignKey({ name: "messages_conversation_id_fk", columns: [t.organizationId, t.conversationId], foreignColumns: [conversations.organizationId, conversations.id] }).onDelete("restrict"),
  foreignKey({ name: "messages_sender_id_fk", columns: [t.organizationId, t.senderId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("messages_sender_id_idx").on(t.organizationId, t.senderId),
]);
export type MessagesSelect = typeof messages.$inferSelect;
export type MessagesInsert = typeof messages.$inferInsert;

/** Attachment solely by authorized document ID. */
export const messageAttachments = pgTable("message_attachments", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  messageId: uuid("message_id").notNull(),
  documentId: uuid("document_id").notNull(),
}, (t) => [
  unique("message_attachments_org_id_uq").on(t.organizationId, t.id),
  unique("message_attachments_u1").on(t.organizationId, t.messageId, t.documentId),
  index("message_attachments_i1").on(t.organizationId, t.documentId),
  foreignKey({ name: "message_attachments_message_id_fk", columns: [t.organizationId, t.messageId], foreignColumns: [messages.organizationId, messages.id] }).onDelete("restrict"),
  foreignKey({ name: "message_attachments_document_id_fk", columns: [t.organizationId, t.documentId], foreignColumns: [documents.organizationId, documents.id] }).onDelete("restrict"),
]);
export type MessageAttachmentsSelect = typeof messageAttachments.$inferSelect;
export type MessageAttachmentsInsert = typeof messageAttachments.$inferInsert;

/** Maker-checker approval; typed target resolved in transaction, no unchecked polymorphic ID. */
export const approvalRequests = pgTable("approval_requests", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  type: approvalTypeEnum("type").notNull(),
  status: approvalStatusEnum("status").notNull().default("PENDING"),
  requestedById: uuid("requested_by_id").notNull(),
  assignedRoleId: uuid("assigned_role_id").notNull(),
  targetLeadId: uuid("target_lead_id"),
  targetQuoteId: uuid("target_quote_id"),
  targetPartnerId: uuid("target_partner_id"),
  targetRefundId: uuid("target_refund_id"),
  targetSettlementId: uuid("target_settlement_id"),
  targetCaseShareId: uuid("target_case_share_id"),
  targetAccessExceptionId: uuid("target_access_exception_id"),
  rationale: text("rationale").notNull(),
  targetVersion: integer("target_version"),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }),
  resolvedAt: timestamp("resolved_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("approval_requests_org_id_uq").on(t.organizationId, t.id),
  index("approval_requests_i1").on(t.organizationId, t.status, t.assignedRoleId),
  index("approval_requests_i2").on(t.organizationId, t.requestedById),
  foreignKey({ name: "approval_requests_requested_by_id_fk", columns: [t.organizationId, t.requestedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  foreignKey({ name: "approval_requests_assigned_role_id_fk", columns: [t.organizationId, t.assignedRoleId], foreignColumns: [roles.organizationId, roles.id] }).onDelete("restrict"),
  index("approval_requests_assigned_role_id_idx").on(t.organizationId, t.assignedRoleId),
  foreignKey({ name: "approval_requests_target_lead_id_fk", columns: [t.organizationId, t.targetLeadId], foreignColumns: [leads.organizationId, leads.id] }).onDelete("restrict"),
  index("approval_requests_target_lead_id_idx").on(t.organizationId, t.targetLeadId),
  foreignKey({ name: "approval_requests_target_quote_id_fk", columns: [t.organizationId, t.targetQuoteId], foreignColumns: [quotes.organizationId, quotes.id] }).onDelete("restrict"),
  index("approval_requests_target_quote_id_idx").on(t.organizationId, t.targetQuoteId),
  foreignKey({ name: "approval_requests_target_partner_id_fk", columns: [t.organizationId, t.targetPartnerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  index("approval_requests_target_partner_id_idx").on(t.organizationId, t.targetPartnerId),
  foreignKey({ name: "approval_requests_target_refund_id_fk", columns: [t.organizationId, t.targetRefundId], foreignColumns: [refunds.organizationId, refunds.id] }).onDelete("restrict"),
  index("approval_requests_target_refund_id_idx").on(t.organizationId, t.targetRefundId),
  foreignKey({ name: "approval_requests_target_settlement_id_fk", columns: [t.organizationId, t.targetSettlementId], foreignColumns: [commissionSettlements.organizationId, commissionSettlements.id] }).onDelete("restrict"),
  index("approval_requests_target_settlement_id_idx").on(t.organizationId, t.targetSettlementId),
  foreignKey({ name: "approval_requests_target_case_share_id_fk", columns: [t.organizationId, t.targetCaseShareId], foreignColumns: [caseShares.organizationId, caseShares.id] }).onDelete("restrict"),
  index("approval_requests_target_case_share_id_idx").on(t.organizationId, t.targetCaseShareId),
  foreignKey({ name: "approval_requests_target_access_exception_id_fk", columns: [t.organizationId, t.targetAccessExceptionId], foreignColumns: [accessExceptions.organizationId, accessExceptions.id] }).onDelete("restrict"),
  index("approval_requests_target_access_exception_id_idx").on(t.organizationId, t.targetAccessExceptionId),
  check("approval_requests_c1", sql`num_nonnulls(${t.targetLeadId},${t.targetQuoteId},${t.targetPartnerId},${t.targetRefundId},${t.targetSettlementId},${t.targetCaseShareId},${t.targetAccessExceptionId}) = 1`),
]);
export type ApprovalRequestsSelect = typeof approvalRequests.$inferSelect;
export type ApprovalRequestsInsert = typeof approvalRequests.$inferInsert;

/** Append-only independent maker-checker decision. */
export const approvalDecisions = pgTable("approval_decisions", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  approvalId: uuid("approval_id").notNull(),
  decidedById: uuid("decided_by_id").notNull(),
  decision: decisionEnum("decision").notNull(),
  reason: text("reason"),
  decidedAt: timestamp("decided_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
}, (t) => [
  unique("approval_decisions_org_id_uq").on(t.organizationId, t.id),
  unique("approval_decisions_u1").on(t.organizationId, t.approvalId),
  index("approval_decisions_i1").on(t.organizationId, t.decidedById),
  foreignKey({ name: "approval_decisions_approval_id_fk", columns: [t.organizationId, t.approvalId], foreignColumns: [approvalRequests.organizationId, approvalRequests.id] }).onDelete("restrict"),
  foreignKey({ name: "approval_decisions_decided_by_id_fk", columns: [t.organizationId, t.decidedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
]);
export type ApprovalDecisionsSelect = typeof approvalDecisions.$inferSelect;
export type ApprovalDecisionsInsert = typeof approvalDecisions.$inferInsert;

/** Recipient-specific delivery metadata and safe payload. */
export const notifications = pgTable("notifications", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  principalId: uuid("principal_id").notNull(),
  type: text("type").notNull(),
  title: text("title").notNull(),
  safePayload: jsonb("safe_payload").$type<Record<string, unknown>>(),
  readAt: timestamp("read_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("notifications_org_id_uq").on(t.organizationId, t.id),
  index("notifications_i1").on(t.organizationId, t.principalId, t.readAt, t.createdAt),
  foreignKey({ name: "notifications_principal_id_fk", columns: [t.organizationId, t.principalId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
]);
export type NotificationsSelect = typeof notifications.$inferSelect;
export type NotificationsInsert = typeof notifications.$inferInsert;

/** Append-only access/operation metadata; omit secrets and patient content. */
export const auditEvents = pgTable("audit_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  actorId: uuid("actor_id"),
  action: text("action").notNull(),
  resource: text("resource").notNull(),
  resourceId: text("resource_id"),
  requestId: text("request_id"),
  outcome: text("outcome").notNull(),
  reasonCode: text("reason_code"),
  metadata: jsonb("metadata").$type<Record<string, unknown>>(),
  happenedAt: timestamp("happened_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
}, (t) => [
  unique("audit_events_org_id_uq").on(t.organizationId, t.id),
  index("audit_events_i1").on(t.organizationId, t.happenedAt),
  index("audit_events_i2").on(t.organizationId, t.actorId, t.happenedAt),
  index("audit_events_i3").on(t.organizationId, t.resource, t.resourceId),
  foreignKey({ name: "audit_events_actor_id_fk", columns: [t.organizationId, t.actorId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
]);
export type AuditEventsSelect = typeof auditEvents.$inferSelect;
export type AuditEventsInsert = typeof auditEvents.$inferInsert;

/** Record-level sensitive data access and export provenance. */
export const accessLogs = pgTable("access_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  actorId: uuid("actor_id"),
  caseId: uuid("case_id"),
  documentId: uuid("document_id"),
  action: text("action").notNull(),
  purpose: text("purpose").notNull(),
  outcome: text("outcome").notNull(),
  requestId: text("request_id"),
  happenedAt: timestamp("happened_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
}, (t) => [
  unique("access_logs_org_id_uq").on(t.organizationId, t.id),
  index("access_logs_i1").on(t.organizationId, t.caseId, t.happenedAt),
  index("access_logs_i2").on(t.organizationId, t.actorId, t.happenedAt),
  index("access_logs_i3").on(t.organizationId, t.documentId),
  foreignKey({ name: "access_logs_actor_id_fk", columns: [t.organizationId, t.actorId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  foreignKey({ name: "access_logs_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "access_logs_document_id_fk", columns: [t.organizationId, t.documentId], foreignColumns: [documents.organizationId, documents.id] }).onDelete("restrict"),
]);
export type AccessLogsSelect = typeof accessLogs.$inferSelect;
export type AccessLogsInsert = typeof accessLogs.$inferInsert;

/** Security/privacy or operational incident workflow and resolution. */
export const incidents = pgTable("incidents", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id"),
  reportedById: uuid("reported_by_id"),
  severity: priorityEnum("severity").notNull(),
  status: incidentStatusEnum("status").notNull().default("OPEN"),
  title: text("title").notNull(),
  descriptionCiphertext: text("description_ciphertext"),
  keyVersion: text("key_version"),
  resolvedAt: timestamp("resolved_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("incidents_org_id_uq").on(t.organizationId, t.id),
  index("incidents_i1").on(t.organizationId, t.status, t.severity),
  foreignKey({ name: "incidents_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  index("incidents_case_id_idx").on(t.organizationId, t.caseId),
  foreignKey({ name: "incidents_reported_by_id_fk", columns: [t.organizationId, t.reportedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("incidents_reported_by_id_idx").on(t.organizationId, t.reportedById),
]);
export type IncidentsSelect = typeof incidents.$inferSelect;
export type IncidentsInsert = typeof incidents.$inferInsert;

/** Transactional asynchronous work; idempotent delivery. */
export const outboxEvents = pgTable("outbox_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  eventType: text("event_type").notNull(),
  aggregateType: text("aggregate_type").notNull(),
  aggregateId: text("aggregate_id").notNull(),
  payload: jsonb("payload").$type<Record<string, unknown>>().notNull(),
  status: eventStatusEnum("status").notNull().default("PENDING"),
  attempts: integer("attempts").notNull().default(0),
  availableAt: timestamp("available_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  processedAt: timestamp("processed_at", { withTimezone: true, mode: "date" }),
  dedupeKey: text("dedupe_key").notNull(),
  lastErrorCode: text("last_error_code"),
}, (t) => [
  unique("outbox_events_org_id_uq").on(t.organizationId, t.id),
  unique("outbox_events_u1").on(t.organizationId, t.dedupeKey),
  index("outbox_events_i1").on(t.organizationId, t.status, t.availableAt),
  check("outbox_events_c1", sql`${t.attempts} >= 0`),
]);
export type OutboxEventsSelect = typeof outboxEvents.$inferSelect;
export type OutboxEventsInsert = typeof outboxEvents.$inferInsert;

/** Verified external gateway message deduplication and processing. */
export const webhookEvents = pgTable("webhook_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  provider: text("provider").notNull(),
  externalEventId: text("external_event_id").notNull(),
  eventType: text("event_type").notNull(),
  payloadHash: text("payload_hash").notNull(),
  status: eventStatusEnum("status").notNull().default("PENDING"),
  receivedAt: timestamp("received_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  processedAt: timestamp("processed_at", { withTimezone: true, mode: "date" }),
  attempts: integer("attempts").notNull().default(0),
}, (t) => [
  unique("webhook_events_org_id_uq").on(t.organizationId, t.id),
  unique("webhook_events_u1").on(t.organizationId, t.provider, t.externalEventId),
  index("webhook_events_i1").on(t.organizationId, t.status, t.receivedAt),
  check("webhook_events_c1", sql`${t.attempts} >= 0`),
]);
export type WebhookEventsSelect = typeof webhookEvents.$inferSelect;
export type WebhookEventsInsert = typeof webhookEvents.$inferInsert;

/** Replay-safe mutation key scoped to authenticated principal and operation. */
export const idempotencyKeys = pgTable("idempotency_keys", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  principalId: uuid("principal_id").notNull(),
  operation: text("operation").notNull(),
  keyHash: text("key_hash").notNull(),
  requestHash: text("request_hash").notNull(),
  responseReference: text("response_reference"),
  responseStatus: integer("response_status"),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }).notNull(),
}, (t) => [
  unique("idempotency_keys_org_id_uq").on(t.organizationId, t.id),
  unique("idempotency_keys_u1").on(t.organizationId, t.principalId, t.operation, t.keyHash),
  index("idempotency_keys_i1").on(t.organizationId, t.expiresAt),
  foreignKey({ name: "idempotency_keys_principal_id_fk", columns: [t.organizationId, t.principalId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
]);
export type IdempotencyKeysSelect = typeof idempotencyKeys.$inferSelect;
export type IdempotencyKeysInsert = typeof idempotencyKeys.$inferInsert;

/** Asynchronous authorized export with expiry, filter digest and private object reference. */
export const exportJobs = pgTable("export_jobs", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  requestedById: uuid("requested_by_id").notNull(),
  resource: text("resource").notNull(),
  filterHash: text("filter_hash").notNull(),
  status: eventStatusEnum("status").notNull().default("PENDING"),
  objectKey: text("object_key"),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }),
  completedAt: timestamp("completed_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("export_jobs_org_id_uq").on(t.organizationId, t.id),
  index("export_jobs_i1").on(t.organizationId, t.requestedById, t.status),
  foreignKey({ name: "export_jobs_requested_by_id_fk", columns: [t.organizationId, t.requestedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
]);
export type ExportJobsSelect = typeof exportJobs.$inferSelect;
export type ExportJobsInsert = typeof exportJobs.$inferInsert;
