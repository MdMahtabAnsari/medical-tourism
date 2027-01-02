import { pgTable, uuid, text, boolean, integer, date, timestamp, numeric, varchar, bigint, jsonb, unique, index, foreignKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organization, user, member } from "./auth.js";
import { commissionStatusEnum, currencyRateSourceEnum, expenseStatusEnum, invoiceStatusEnum, itemKindEnum, paymentStatusEnum, quoteStatusEnum, refundStatusEnum } from "./enums.js";
import { cases } from "./crm.js";
import { hospitals, partnerContracts, partners } from "./providers.js";
import { principals } from "./access.js";

/** Immutable released price proposal revisions; drafts editable only. */
export const quotes = pgTable("quotes", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  hospitalId: uuid("hospital_id"),
  quoteNumber: text("quote_number").notNull(),
  revision: integer("revision").notNull().default(1),
  currency: varchar("currency", { length: 3 }).notNull(),
  status: quoteStatusEnum("status").notNull().default("DRAFT"),
  validUntil: date("valid_until").notNull(),
  subtotal: numeric("subtotal", { precision: 19, scale: 4 }).notNull().default("0"),
  discount: numeric("discount", { precision: 19, scale: 4 }).notNull().default("0"),
  tax: numeric("tax", { precision: 19, scale: 4 }).notNull().default("0"),
  total: numeric("total", { precision: 19, scale: 4 }).notNull().default("0"),
  createdById: uuid("created_by_id"),
  approvedById: uuid("approved_by_id"),
  releasedAt: timestamp("released_at", { withTimezone: true, mode: "date" }),
  acceptedAt: timestamp("accepted_at", { withTimezone: true, mode: "date" }),
  version: integer("version").notNull().default(0),
}, (t) => [
  unique("quotes_org_id_uq").on(t.organizationId, t.id),
  unique("quotes_u1").on(t.organizationId, t.quoteNumber, t.revision),
  index("quotes_i1").on(t.organizationId, t.caseId, t.status),
  index("quotes_i2").on(t.organizationId, t.validUntil),
  foreignKey({ name: "quotes_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "quotes_hospital_id_fk", columns: [t.organizationId, t.hospitalId], foreignColumns: [hospitals.organizationId, hospitals.id] }).onDelete("restrict"),
  index("quotes_hospital_id_idx").on(t.organizationId, t.hospitalId),
  foreignKey({ name: "quotes_created_by_id_fk", columns: [t.organizationId, t.createdById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("quotes_created_by_id_idx").on(t.organizationId, t.createdById),
  foreignKey({ name: "quotes_approved_by_id_fk", columns: [t.organizationId, t.approvedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("quotes_approved_by_id_idx").on(t.organizationId, t.approvedById),
  check("quotes_c1", sql`${t.revision} > 0`),
  check("quotes_c2", sql`${t.subtotal} >= 0`),
  check("quotes_c3", sql`${t.discount} >= 0 AND ${t.discount} <= ${t.subtotal}`),
  check("quotes_c4", sql`${t.tax} >= 0`),
  check("quotes_c5", sql`${t.total} = ${t.subtotal} - ${t.discount} + ${t.tax}`),
]);
export type QuotesSelect = typeof quotes.$inferSelect;
export type QuotesInsert = typeof quotes.$inferInsert;

/** Snapshot line amounts, quantity, taxes, provider and exclusions. */
export const quoteItems = pgTable("quote_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  quoteId: uuid("quote_id").notNull(),
  itemKind: itemKindEnum("item_kind").notNull(),
  description: text("description").notNull(),
  quantity: numeric("quantity", { precision: 16, scale: 4 }).notNull().default("1"),
  unitPrice: numeric("unit_price", { precision: 19, scale: 4 }).notNull(),
  discount: numeric("discount", { precision: 19, scale: 4 }).notNull().default("0"),
  tax: numeric("tax", { precision: 19, scale: 4 }).notNull().default("0"),
  lineTotal: numeric("line_total", { precision: 19, scale: 4 }).notNull(),
  providerId: uuid("provider_id"),
}, (t) => [
  unique("quote_items_org_id_uq").on(t.organizationId, t.id),
  index("quote_items_i1").on(t.organizationId, t.quoteId),
  foreignKey({ name: "quote_items_quote_id_fk", columns: [t.organizationId, t.quoteId], foreignColumns: [quotes.organizationId, quotes.id] }).onDelete("restrict"),
  foreignKey({ name: "quote_items_provider_id_fk", columns: [t.organizationId, t.providerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  index("quote_items_provider_id_idx").on(t.organizationId, t.providerId),
  check("quote_items_c1", sql`${t.quantity} > 0`),
  check("quote_items_c2", sql`${t.unitPrice} >= 0`),
  check("quote_items_c3", sql`${t.discount} >= 0`),
  check("quote_items_c4", sql`${t.tax} >= 0`),
  check("quote_items_c5", sql`${t.lineTotal} >= 0`),
]);
export type QuoteItemsSelect = typeof quoteItems.$inferSelect;
export type QuoteItemsInsert = typeof quoteItems.$inferInsert;

/** Quote transition and acceptance evidence. */
export const quoteEvents = pgTable("quote_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  quoteId: uuid("quote_id").notNull(),
  actorId: uuid("actor_id"),
  fromStatus: quoteStatusEnum("from_status"),
  toStatus: quoteStatusEnum("to_status").notNull(),
  reason: text("reason"),
  occurredAt: timestamp("occurred_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
}, (t) => [
  unique("quote_events_org_id_uq").on(t.organizationId, t.id),
  index("quote_events_i1").on(t.organizationId, t.quoteId, t.occurredAt),
  foreignKey({ name: "quote_events_quote_id_fk", columns: [t.organizationId, t.quoteId], foreignColumns: [quotes.organizationId, quotes.id] }).onDelete("restrict"),
  foreignKey({ name: "quote_events_actor_id_fk", columns: [t.organizationId, t.actorId], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("quote_events_actor_id_idx").on(t.organizationId, t.actorId),
]);
export type QuoteEventsSelect = typeof quoteEvents.$inferSelect;
export type QuoteEventsInsert = typeof quoteEvents.$inferInsert;

/** Issued billing snapshot; balances derived from allocations. */
export const invoices = pgTable("invoices", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  quoteId: uuid("quote_id"),
  invoiceNumber: text("invoice_number").notNull(),
  currency: varchar("currency", { length: 3 }).notNull(),
  status: invoiceStatusEnum("status").notNull().default("DRAFT"),
  issueDate: date("issue_date"),
  dueDate: date("due_date"),
  subtotal: numeric("subtotal", { precision: 19, scale: 4 }).notNull().default("0"),
  discount: numeric("discount", { precision: 19, scale: 4 }).notNull().default("0"),
  tax: numeric("tax", { precision: 19, scale: 4 }).notNull().default("0"),
  total: numeric("total", { precision: 19, scale: 4 }).notNull().default("0"),
  issuedAt: timestamp("issued_at", { withTimezone: true, mode: "date" }),
  version: integer("version").notNull().default(0),
}, (t) => [
  unique("invoices_org_id_uq").on(t.organizationId, t.id),
  unique("invoices_u1").on(t.organizationId, t.invoiceNumber),
  index("invoices_i1").on(t.organizationId, t.caseId, t.status),
  index("invoices_i2").on(t.organizationId, t.dueDate),
  foreignKey({ name: "invoices_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "invoices_quote_id_fk", columns: [t.organizationId, t.quoteId], foreignColumns: [quotes.organizationId, quotes.id] }).onDelete("restrict"),
  index("invoices_quote_id_idx").on(t.organizationId, t.quoteId),
  check("invoices_c1", sql`${t.subtotal} >= 0`),
  check("invoices_c2", sql`${t.discount} >= 0 AND ${t.discount} <= ${t.subtotal}`),
  check("invoices_c3", sql`${t.tax} >= 0`),
  check("invoices_c4", sql`${t.total} = ${t.subtotal} - ${t.discount} + ${t.tax}`),
]);
export type InvoicesSelect = typeof invoices.$inferSelect;
export type InvoicesInsert = typeof invoices.$inferInsert;

/** Billing snapshot line item. */
export const invoiceItems = pgTable("invoice_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  invoiceId: uuid("invoice_id").notNull(),
  description: text("description").notNull(),
  quantity: numeric("quantity", { precision: 16, scale: 4 }).notNull().default("1"),
  unitPrice: numeric("unit_price", { precision: 19, scale: 4 }).notNull(),
  discount: numeric("discount", { precision: 19, scale: 4 }).notNull().default("0"),
  tax: numeric("tax", { precision: 19, scale: 4 }).notNull().default("0"),
  lineTotal: numeric("line_total", { precision: 19, scale: 4 }).notNull(),
}, (t) => [
  unique("invoice_items_org_id_uq").on(t.organizationId, t.id),
  index("invoice_items_i1").on(t.organizationId, t.invoiceId),
  foreignKey({ name: "invoice_items_invoice_id_fk", columns: [t.organizationId, t.invoiceId], foreignColumns: [invoices.organizationId, invoices.id] }).onDelete("restrict"),
  check("invoice_items_c1", sql`${t.quantity} > 0`),
  check("invoice_items_c2", sql`${t.unitPrice} >= 0`),
  check("invoice_items_c3", sql`${t.discount} >= 0`),
  check("invoice_items_c4", sql`${t.tax} >= 0`),
  check("invoice_items_c5", sql`${t.lineTotal} >= 0`),
]);
export type InvoiceItemsSelect = typeof invoiceItems.$inferSelect;
export type InvoiceItemsInsert = typeof invoiceItems.$inferInsert;

/** Provider or recorded payment; never stores card credentials. */
export const payments = pgTable("payments", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  paymentNumber: text("payment_number").notNull(),
  provider: text("provider").notNull(),
  providerPaymentId: text("provider_payment_id"),
  currency: varchar("currency", { length: 3 }).notNull(),
  amount: numeric("amount", { precision: 19, scale: 4 }).notNull(),
  status: paymentStatusEnum("status").notNull().default("PENDING"),
  method: text("method"),
  receivedAt: timestamp("received_at", { withTimezone: true, mode: "date" }),
  recordedById: uuid("recorded_by_id"),
}, (t) => [
  unique("payments_org_id_uq").on(t.organizationId, t.id),
  unique("payments_u1").on(t.organizationId, t.paymentNumber),
  unique("payments_u2").on(t.organizationId, t.provider, t.providerPaymentId),
  index("payments_i1").on(t.organizationId, t.caseId, t.status),
  index("payments_i2").on(t.organizationId, t.receivedAt),
  foreignKey({ name: "payments_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "payments_recorded_by_id_fk", columns: [t.organizationId, t.recordedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("payments_recorded_by_id_idx").on(t.organizationId, t.recordedById),
  check("payments_c1", sql`${t.amount} > 0`),
]);
export type PaymentsSelect = typeof payments.$inferSelect;
export type PaymentsInsert = typeof payments.$inferInsert;

/** Allocation of captured payment to an invoice in matching currency. */
export const paymentAllocations = pgTable("payment_allocations", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  paymentId: uuid("payment_id").notNull(),
  invoiceId: uuid("invoice_id").notNull(),
  amount: numeric("amount", { precision: 19, scale: 4 }).notNull(),
  allocatedAt: timestamp("allocated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
}, (t) => [
  unique("payment_allocations_org_id_uq").on(t.organizationId, t.id),
  unique("payment_allocations_u1").on(t.organizationId, t.paymentId, t.invoiceId),
  index("payment_allocations_i1").on(t.organizationId, t.invoiceId),
  foreignKey({ name: "payment_allocations_payment_id_fk", columns: [t.organizationId, t.paymentId], foreignColumns: [payments.organizationId, payments.id] }).onDelete("restrict"),
  foreignKey({ name: "payment_allocations_invoice_id_fk", columns: [t.organizationId, t.invoiceId], foreignColumns: [invoices.organizationId, invoices.id] }).onDelete("restrict"),
  check("payment_allocations_c1", sql`${t.amount} > 0`),
]);
export type PaymentAllocationsSelect = typeof paymentAllocations.$inferSelect;
export type PaymentAllocationsInsert = typeof paymentAllocations.$inferInsert;

/** Refund request and gateway refund; finance manager independent approval. */
export const refunds = pgTable("refunds", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  paymentId: uuid("payment_id").notNull(),
  refundNumber: text("refund_number").notNull(),
  currency: varchar("currency", { length: 3 }).notNull(),
  amount: numeric("amount", { precision: 19, scale: 4 }).notNull(),
  reason: text("reason").notNull(),
  status: refundStatusEnum("status").notNull().default("REQUESTED"),
  requestedById: uuid("requested_by_id"),
  approvedById: uuid("approved_by_id"),
  providerRefundId: text("provider_refund_id"),
  processedAt: timestamp("processed_at", { withTimezone: true, mode: "date" }),
}, (t) => [
  unique("refunds_org_id_uq").on(t.organizationId, t.id),
  unique("refunds_u1").on(t.organizationId, t.refundNumber),
  unique("refunds_u2").on(t.organizationId, t.paymentId, t.providerRefundId),
  index("refunds_i1").on(t.organizationId, t.paymentId, t.status),
  foreignKey({ name: "refunds_payment_id_fk", columns: [t.organizationId, t.paymentId], foreignColumns: [payments.organizationId, payments.id] }).onDelete("restrict"),
  foreignKey({ name: "refunds_requested_by_id_fk", columns: [t.organizationId, t.requestedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("refunds_requested_by_id_idx").on(t.organizationId, t.requestedById),
  foreignKey({ name: "refunds_approved_by_id_fk", columns: [t.organizationId, t.approvedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("refunds_approved_by_id_idx").on(t.organizationId, t.approvedById),
  check("refunds_c1", sql`${t.amount} > 0`),
]);
export type RefundsSelect = typeof refunds.$inferSelect;
export type RefundsInsert = typeof refunds.$inferInsert;

/** Reversal against original invoice allocation. */
export const refundAllocations = pgTable("refund_allocations", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  refundId: uuid("refund_id").notNull(),
  paymentAllocationId: uuid("payment_allocation_id").notNull(),
  amount: numeric("amount", { precision: 19, scale: 4 }).notNull(),
}, (t) => [
  unique("refund_allocations_org_id_uq").on(t.organizationId, t.id),
  unique("refund_allocations_u1").on(t.organizationId, t.refundId, t.paymentAllocationId),
  index("refund_allocations_i1").on(t.organizationId, t.paymentAllocationId),
  foreignKey({ name: "refund_allocations_refund_id_fk", columns: [t.organizationId, t.refundId], foreignColumns: [refunds.organizationId, refunds.id] }).onDelete("restrict"),
  foreignKey({ name: "refund_allocations_payment_allocation_id_fk", columns: [t.organizationId, t.paymentAllocationId], foreignColumns: [paymentAllocations.organizationId, paymentAllocations.id] }).onDelete("restrict"),
  check("refund_allocations_c1", sql`${t.amount} > 0`),
]);
export type RefundAllocationsSelect = typeof refundAllocations.$inferSelect;
export type RefundAllocationsInsert = typeof refundAllocations.$inferInsert;

/** Accrual per referral/partner with contractual basis and settlement status. */
export const commissions = pgTable("commissions", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  partnerId: uuid("partner_id").notNull(),
  contractId: uuid("contract_id"),
  invoiceId: uuid("invoice_id"),
  currency: varchar("currency", { length: 3 }).notNull(),
  basisAmount: numeric("basis_amount", { precision: 19, scale: 4 }).notNull(),
  rate: numeric("rate", { precision: 7, scale: 4 }),
  amount: numeric("amount", { precision: 19, scale: 4 }).notNull(),
  status: commissionStatusEnum("status").notNull().default("ACCRUED"),
}, (t) => [
  unique("commissions_org_id_uq").on(t.organizationId, t.id),
  index("commissions_i1").on(t.organizationId, t.partnerId, t.status),
  index("commissions_i2").on(t.organizationId, t.caseId),
  foreignKey({ name: "commissions_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "commissions_partner_id_fk", columns: [t.organizationId, t.partnerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  foreignKey({ name: "commissions_contract_id_fk", columns: [t.organizationId, t.contractId], foreignColumns: [partnerContracts.organizationId, partnerContracts.id] }).onDelete("restrict"),
  index("commissions_contract_id_idx").on(t.organizationId, t.contractId),
  foreignKey({ name: "commissions_invoice_id_fk", columns: [t.organizationId, t.invoiceId], foreignColumns: [invoices.organizationId, invoices.id] }).onDelete("restrict"),
  index("commissions_invoice_id_idx").on(t.organizationId, t.invoiceId),
  check("commissions_c1", sql`${t.basisAmount} >= 0`),
  check("commissions_c2", sql`${t.amount} >= 0`),
  check("commissions_c3", sql`${t.rate} >= 0 AND ${t.rate} <= 100`),
]);
export type CommissionsSelect = typeof commissions.$inferSelect;
export type CommissionsInsert = typeof commissions.$inferInsert;

/** Approved settlement batch by partner/currency. */
export const commissionSettlements = pgTable("commission_settlements", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  partnerId: uuid("partner_id").notNull(),
  settlementNumber: text("settlement_number").notNull(),
  currency: varchar("currency", { length: 3 }).notNull(),
  total: numeric("total", { precision: 19, scale: 4 }).notNull(),
  status: commissionStatusEnum("status").notNull().default("SUBMITTED"),
  approvedById: uuid("approved_by_id"),
  paidAt: timestamp("paid_at", { withTimezone: true, mode: "date" }),
  paymentReference: text("payment_reference"),
}, (t) => [
  unique("commission_settlements_org_id_uq").on(t.organizationId, t.id),
  unique("commission_settlements_u1").on(t.organizationId, t.settlementNumber),
  index("commission_settlements_i1").on(t.organizationId, t.partnerId, t.status),
  foreignKey({ name: "commission_settlements_partner_id_fk", columns: [t.organizationId, t.partnerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  foreignKey({ name: "commission_settlements_approved_by_id_fk", columns: [t.organizationId, t.approvedById], foreignColumns: [principals.organizationId, principals.id] }).onDelete("restrict"),
  index("commission_settlements_approved_by_id_idx").on(t.organizationId, t.approvedById),
  check("commission_settlements_c1", sql`${t.total} >= 0`),
]);
export type CommissionSettlementsSelect = typeof commissionSettlements.$inferSelect;
export type CommissionSettlementsInsert = typeof commissionSettlements.$inferInsert;

/** Commission line allocated to settlement (one settlement per commission). */
export const settlementItems = pgTable("settlement_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  settlementId: uuid("settlement_id").notNull(),
  commissionId: uuid("commission_id").notNull(),
  amount: numeric("amount", { precision: 19, scale: 4 }).notNull(),
}, (t) => [
  unique("settlement_items_org_id_uq").on(t.organizationId, t.id),
  unique("settlement_items_u1").on(t.organizationId, t.commissionId),
  index("settlement_items_i1").on(t.organizationId, t.settlementId),
  foreignKey({ name: "settlement_items_settlement_id_fk", columns: [t.organizationId, t.settlementId], foreignColumns: [commissionSettlements.organizationId, commissionSettlements.id] }).onDelete("restrict"),
  foreignKey({ name: "settlement_items_commission_id_fk", columns: [t.organizationId, t.commissionId], foreignColumns: [commissions.organizationId, commissions.id] }).onDelete("restrict"),
  check("settlement_items_c1", sql`${t.amount} >= 0`),
]);
export type SettlementItemsSelect = typeof settlementItems.$inferSelect;
export type SettlementItemsInsert = typeof settlementItems.$inferInsert;

/** Case service cost or reimbursable expense, restricted finance. */
export const expenses = pgTable("expenses", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id"),
  partnerId: uuid("partner_id"),
  category: text("category").notNull(),
  currency: varchar("currency", { length: 3 }).notNull(),
  amount: numeric("amount", { precision: 19, scale: 4 }).notNull(),
  incurredOn: date("incurred_on").notNull(),
  status: expenseStatusEnum("status").notNull().default("DRAFT"),
  reference: text("reference"),
}, (t) => [
  unique("expenses_org_id_uq").on(t.organizationId, t.id),
  index("expenses_i1").on(t.organizationId, t.caseId),
  index("expenses_i2").on(t.organizationId, t.status, t.incurredOn),
  foreignKey({ name: "expenses_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "expenses_partner_id_fk", columns: [t.organizationId, t.partnerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  index("expenses_partner_id_idx").on(t.organizationId, t.partnerId),
  check("expenses_c1", sql`${t.amount} > 0`),
]);
export type ExpensesSelect = typeof expenses.$inferSelect;
export type ExpensesInsert = typeof expenses.$inferInsert;

/** Immutable FX quote snapshot; original amounts always retained. */
export const exchangeRates = pgTable("exchange_rates", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  baseCurrency: varchar("base_currency", { length: 3 }).notNull(),
  quoteCurrency: varchar("quote_currency", { length: 3 }).notNull(),
  rate: numeric("rate", { precision: 20, scale: 10 }).notNull(),
  source: currencyRateSourceEnum("source").notNull(),
  quotedAt: timestamp("quoted_at", { withTimezone: true, mode: "date" }).notNull(),
}, (t) => [
  unique("exchange_rates_org_id_uq").on(t.organizationId, t.id),
  unique("exchange_rates_u1").on(t.organizationId, t.baseCurrency, t.quoteCurrency, t.quotedAt),
  index("exchange_rates_i1").on(t.organizationId, t.quotedAt),
  check("exchange_rates_c1", sql`${t.rate} > 0`),
  check("exchange_rates_c2", sql` ${t.baseCurrency} <> ${t.quoteCurrency}`),
]);
export type ExchangeRatesSelect = typeof exchangeRates.$inferSelect;
export type ExchangeRatesInsert = typeof exchangeRates.$inferInsert;
