import { pgTable, uuid, text, boolean, integer, date, timestamp, numeric, varchar, bigint, jsonb, unique, index, foreignKey, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { organization, user, member } from "./auth.js";
import { bookingStatusEnum, visaStatusEnum } from "./enums.js";
import { cases } from "./crm.js";
import { partners } from "./providers.js";

/** Visa preparation workflow; sensitive passport stored in identity vault. */
export const visas = pgTable("visas", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  destinationCountry: varchar("destination_country", { length: 2 }).notNull(),
  visaType: text("visa_type").notNull(),
  status: visaStatusEnum("status").notNull().default("NOT_STARTED"),
  applicationReference: text("application_reference"),
  submittedAt: timestamp("submitted_at", { withTimezone: true, mode: "date" }),
  decisionAt: timestamp("decision_at", { withTimezone: true, mode: "date" }),
  validFrom: date("valid_from"),
  validUntil: date("valid_until"),
}, (t) => [
  unique("visas_org_id_uq").on(t.organizationId, t.id),
  index("visas_i1").on(t.organizationId, t.caseId, t.status),
  foreignKey({ name: "visas_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  check("visas_c1", sql`${t.validUntil} >= ${t.validFrom}`),
]);
export type VisasSelect = typeof visas.$inferSelect;
export type VisasInsert = typeof visas.$inferInsert;

/** Flight itinerary; booking references restricted. */
export const travelBookings = pgTable("travel_bookings", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  providerId: uuid("provider_id"),
  mode: text("mode").notNull(),
  bookingReference: text("booking_reference"),
  origin: text("origin").notNull(),
  destination: text("destination").notNull(),
  departAt: timestamp("depart_at", { withTimezone: true, mode: "date" }).notNull(),
  arrivalAt: timestamp("arrival_at", { withTimezone: true, mode: "date" }).notNull(),
  status: bookingStatusEnum("status").notNull().default("REQUESTED"),
  currency: varchar("currency", { length: 3 }),
  total: numeric("total", { precision: 19, scale: 4 }),
}, (t) => [
  unique("travel_bookings_org_id_uq").on(t.organizationId, t.id),
  index("travel_bookings_i1").on(t.organizationId, t.caseId, t.status),
  index("travel_bookings_i2").on(t.organizationId, t.departAt),
  foreignKey({ name: "travel_bookings_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "travel_bookings_provider_id_fk", columns: [t.organizationId, t.providerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  index("travel_bookings_provider_id_idx").on(t.organizationId, t.providerId),
  check("travel_bookings_c1", sql`${t.arrivalAt} > ${t.departAt}`),
  check("travel_bookings_c2", sql`${t.total} >= 0`),
]);
export type TravelBookingsSelect = typeof travelBookings.$inferSelect;
export type TravelBookingsInsert = typeof travelBookings.$inferInsert;

/** Patient/companion accommodation and check-in dates. */
export const hotelBookings = pgTable("hotel_bookings", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  providerId: uuid("provider_id"),
  hotelName: text("hotel_name").notNull(),
  address: text("address"),
  bookingReference: text("booking_reference"),
  checkIn: date("check_in").notNull(),
  checkOut: date("check_out").notNull(),
  rooms: integer("rooms").notNull().default(1),
  guests: integer("guests").notNull().default(1),
  status: bookingStatusEnum("status").notNull().default("REQUESTED"),
  currency: varchar("currency", { length: 3 }),
  total: numeric("total", { precision: 19, scale: 4 }),
}, (t) => [
  unique("hotel_bookings_org_id_uq").on(t.organizationId, t.id),
  index("hotel_bookings_i1").on(t.organizationId, t.caseId, t.status),
  index("hotel_bookings_i2").on(t.organizationId, t.checkIn),
  foreignKey({ name: "hotel_bookings_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "hotel_bookings_provider_id_fk", columns: [t.organizationId, t.providerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  index("hotel_bookings_provider_id_idx").on(t.organizationId, t.providerId),
  check("hotel_bookings_c1", sql`${t.checkOut} > ${t.checkIn}`),
  check("hotel_bookings_c2", sql`${t.rooms} > 0`),
  check("hotel_bookings_c3", sql`${t.guests} > 0`),
  check("hotel_bookings_c4", sql`${t.total} >= 0`),
]);
export type HotelBookingsSelect = typeof hotelBookings.$inferSelect;
export type HotelBookingsInsert = typeof hotelBookings.$inferInsert;

/** Pickup/drop-off logistics only, no clinical files. */
export const transfers = pgTable("transfers", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  providerId: uuid("provider_id"),
  pickup: text("pickup").notNull(),
  dropoff: text("dropoff").notNull(),
  scheduledAt: timestamp("scheduled_at", { withTimezone: true, mode: "date" }).notNull(),
  driverName: text("driver_name"),
  driverPhone: text("driver_phone"),
  vehicleReference: text("vehicle_reference"),
  status: bookingStatusEnum("status").notNull().default("REQUESTED"),
  currency: varchar("currency", { length: 3 }),
  total: numeric("total", { precision: 19, scale: 4 }),
}, (t) => [
  unique("transfers_org_id_uq").on(t.organizationId, t.id),
  index("transfers_i1").on(t.organizationId, t.caseId, t.status),
  index("transfers_i2").on(t.organizationId, t.scheduledAt),
  foreignKey({ name: "transfers_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "transfers_provider_id_fk", columns: [t.organizationId, t.providerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  index("transfers_provider_id_idx").on(t.organizationId, t.providerId),
  check("transfers_c1", sql`${t.total} >= 0`),
]);
export type TransfersSelect = typeof transfers.$inferSelect;
export type TransfersInsert = typeof transfers.$inferInsert;

/** Accompanying traveller details with separate consent. */
export const companions = pgTable("companions", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  name: text("name").notNull(),
  relationship: text("relationship"),
  phone: text("phone"),
  consentRecordedAt: timestamp("consent_recorded_at", { withTimezone: true, mode: "date" }),
  identityCiphertext: text("identity_ciphertext"),
  keyVersion: text("key_version"),
}, (t) => [
  unique("companions_org_id_uq").on(t.organizationId, t.id),
  index("companions_i1").on(t.organizationId, t.caseId),
  foreignKey({ name: "companions_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
]);
export type CompanionsSelect = typeof companions.$inferSelect;
export type CompanionsInsert = typeof companions.$inferInsert;

/** Language assistance and shift assignment. */
export const interpreters = pgTable("interpreters", {
  id: uuid("id").defaultRandom().primaryKey(),
  organizationId: text("organization_id").notNull().references(() => organization.id, { onDelete: "restrict" }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  caseId: uuid("case_id").notNull(),
  providerId: uuid("provider_id"),
  language: text("language").notNull(),
  startsAt: timestamp("starts_at", { withTimezone: true, mode: "date" }).notNull(),
  endsAt: timestamp("ends_at", { withTimezone: true, mode: "date" }).notNull(),
  status: bookingStatusEnum("status").notNull().default("REQUESTED"),
  bookingReference: text("booking_reference"),
}, (t) => [
  unique("interpreters_org_id_uq").on(t.organizationId, t.id),
  index("interpreters_i1").on(t.organizationId, t.caseId, t.startsAt),
  foreignKey({ name: "interpreters_case_id_fk", columns: [t.organizationId, t.caseId], foreignColumns: [cases.organizationId, cases.id] }).onDelete("restrict"),
  foreignKey({ name: "interpreters_provider_id_fk", columns: [t.organizationId, t.providerId], foreignColumns: [partners.organizationId, partners.id] }).onDelete("restrict"),
  index("interpreters_provider_id_idx").on(t.organizationId, t.providerId),
  check("interpreters_c1", sql`${t.endsAt} > ${t.startsAt}`),
]);
export type InterpretersSelect = typeof interpreters.$inferSelect;
export type InterpretersInsert = typeof interpreters.$inferInsert;
