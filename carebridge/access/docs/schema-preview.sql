CREATE TYPE "appointment_status_enum" AS ENUM('REQUESTED', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'NO_SHOW');--> statement-breakpoint
CREATE TYPE "approval_status_enum" AS ENUM('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED', 'EXPIRED');--> statement-breakpoint
CREATE TYPE "approval_type_enum" AS ENUM('LEAD_CONVERSION', 'QUOTE_RELEASE', 'PROVIDER_ONBOARDING', 'REFUND', 'COMMISSION_SETTLEMENT', 'CASE_SHARE', 'ACCESS_EXCEPTION');--> statement-breakpoint
CREATE TYPE "booking_status_enum" AS ENUM('REQUESTED', 'RESERVED', 'CONFIRMED', 'CHECKED_IN', 'COMPLETED', 'CANCELLED', 'NO_SHOW');--> statement-breakpoint
CREATE TYPE "case_assignment_kind_enum" AS ENUM('SALES', 'COORDINATOR', 'MEDICAL', 'TRAVEL', 'FINANCE', 'SUPPORT', 'MANAGER');--> statement-breakpoint
CREATE TYPE "case_status_enum" AS ENUM('ENQUIRY', 'MEDICAL_REVIEW', 'QUOTATIONS', 'BOOKING', 'PRE_TRAVEL', 'IN_TREATMENT', 'RECOVERY', 'POST_CARE', 'COMPLETED', 'CANCELLED', 'ON_HOLD');--> statement-breakpoint
CREATE TYPE "channel_enum" AS ENUM('EMAIL', 'PHONE', 'WHATSAPP', 'SMS', 'PORTAL', 'INTERNAL');--> statement-breakpoint
CREATE TYPE "commission_status_enum" AS ENUM('ACCRUED', 'SUBMITTED', 'APPROVED', 'PAYABLE', 'PAID', 'VOID');--> statement-breakpoint
CREATE TYPE "consent_status_enum" AS ENUM('PENDING', 'GRANTED', 'REVOKED', 'EXPIRED');--> statement-breakpoint
CREATE TYPE "currency_rate_source_enum" AS ENUM('MANUAL', 'PROVIDER');--> statement-breakpoint
CREATE TYPE "decision_enum" AS ENUM('APPROVE', 'REJECT');--> statement-breakpoint
CREATE TYPE "direction_enum" AS ENUM('INBOUND', 'OUTBOUND', 'INTERNAL');--> statement-breakpoint
CREATE TYPE "document_kind_enum" AS ENUM('PASSPORT', 'VISA', 'MEDICAL_REPORT', 'IMAGING', 'PRESCRIPTION', 'DISCHARGE_SUMMARY', 'CONSENT', 'QUOTE', 'INVOICE', 'RECEIPT', 'OTHER');--> statement-breakpoint
CREATE TYPE "document_status_enum" AS ENUM('PENDING_SCAN', 'AVAILABLE', 'QUARANTINED', 'REJECTED', 'ARCHIVED');--> statement-breakpoint
CREATE TYPE "event_status_enum" AS ENUM('PENDING', 'PROCESSING', 'PROCESSED', 'FAILED', 'DEAD');--> statement-breakpoint
CREATE TYPE "expense_status_enum" AS ENUM('DRAFT', 'SUBMITTED', 'APPROVED', 'PAID', 'REJECTED');--> statement-breakpoint
CREATE TYPE "file_class_enum" AS ENUM('IDENTITY', 'CLINICAL', 'COMMERCIAL', 'GENERAL');--> statement-breakpoint
CREATE TYPE "gender_enum" AS ENUM('FEMALE', 'MALE', 'NON_BINARY', 'OTHER', 'UNDISCLOSED');--> statement-breakpoint
CREATE TYPE "grant_status_enum" AS ENUM('PENDING', 'ACTIVE', 'REVOKED', 'EXPIRED');--> statement-breakpoint
CREATE TYPE "incident_status_enum" AS ENUM('OPEN', 'INVESTIGATING', 'RESOLVED', 'CLOSED');--> statement-breakpoint
CREATE TYPE "invoice_status_enum" AS ENUM('DRAFT', 'ISSUED', 'PARTIALLY_PAID', 'PAID', 'VOID', 'OVERDUE');--> statement-breakpoint
CREATE TYPE "item_kind_enum" AS ENUM('TREATMENT', 'CONSULTATION', 'DIAGNOSTIC', 'HOTEL', 'TRANSPORT', 'INTERPRETER', 'VISA', 'SERVICE', 'OTHER');--> statement-breakpoint
CREATE TYPE "lead_source_enum" AS ENUM('WEBSITE', 'REFERRAL', 'WHATSAPP', 'EMAIL', 'PHONE', 'CAMPAIGN', 'WALK_IN', 'OTHER');--> statement-breakpoint
CREATE TYPE "lead_status_enum" AS ENUM('NEW', 'CONTACTED', 'QUALIFIED', 'NURTURING', 'CONVERTED', 'LOST', 'SPAM');--> statement-breakpoint
CREATE TYPE "message_status_enum" AS ENUM('DRAFT', 'QUEUED', 'SENT', 'DELIVERED', 'FAILED', 'READ');--> statement-breakpoint
CREATE TYPE "payment_status_enum" AS ENUM('PENDING', 'AUTHORIZED', 'CAPTURED', 'FAILED', 'REFUNDED', 'PARTIALLY_REFUNDED', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "portal_visibility_enum" AS ENUM('PRIVATE', 'PATIENT', 'PARTNER');--> statement-breakpoint
CREATE TYPE "principal_kind_enum" AS ENUM('STAFF', 'HOSPITAL', 'REFERRAL', 'PATIENT');--> statement-breakpoint
CREATE TYPE "principal_status_enum" AS ENUM('INVITED', 'ACTIVE', 'SUSPENDED', 'REVOKED');--> statement-breakpoint
CREATE TYPE "priority_enum" AS ENUM('LOW', 'NORMAL', 'HIGH', 'URGENT');--> statement-breakpoint
CREATE TYPE "provider_status_enum" AS ENUM('PENDING', 'VERIFIED', 'ACTIVE', 'SUSPENDED', 'INACTIVE');--> statement-breakpoint
CREATE TYPE "quote_status_enum" AS ENUM('DRAFT', 'SUBMITTED', 'APPROVED', 'SENT', 'ACCEPTED', 'DECLINED', 'EXPIRED', 'SUPERSEDED', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "refund_status_enum" AS ENUM('REQUESTED', 'APPROVED', 'REJECTED', 'PROCESSING', 'SUCCEEDED', 'FAILED');--> statement-breakpoint
CREATE TYPE "review_status_enum" AS ENUM('REQUESTED', 'IN_REVIEW', 'NEEDS_INFORMATION', 'COMPLETED', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "scope_enum" AS ENUM('ORGANIZATION', 'TEAM', 'ASSIGNED', 'PARTNER', 'SHARED', 'SELF', 'METADATA');--> statement-breakpoint
CREATE TYPE "task_status_enum" AS ENUM('OPEN', 'IN_PROGRESS', 'BLOCKED', 'DONE', 'CANCELLED');--> statement-breakpoint
CREATE TYPE "visa_status_enum" AS ENUM('NOT_STARTED', 'DOCUMENTS_PENDING', 'SUBMITTED', 'APPROVED', 'REFUSED', 'EXPIRED', 'CANCELLED');--> statement-breakpoint
CREATE TABLE "access_exceptions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"principal_id" uuid NOT NULL,
	"permission_id" uuid NOT NULL,
	"reason" text NOT NULL,
	"scope" "scope_enum" NOT NULL,
	"starts_at" timestamp with time zone NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"revoked_at" timestamp with time zone,
	CONSTRAINT "access_exceptions_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "access_exceptions_c1" CHECK ("expires_at" > "starts_at")
);
--> statement-breakpoint
CREATE TABLE "access_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"actor_id" uuid,
	"case_id" uuid,
	"document_id" uuid,
	"action" text NOT NULL,
	"purpose" text NOT NULL,
	"outcome" text NOT NULL,
	"request_id" text,
	"happened_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "access_logs_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "account" (
	"id" text PRIMARY KEY,
	"account_id" text NOT NULL,
	"provider_id" text NOT NULL,
	"user_id" text NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"id_token" text,
	"access_token_expires_at" timestamp,
	"refresh_token_expires_at" timestamp,
	"scope" text,
	"password" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "appointments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"hospital_id" uuid,
	"doctor_id" uuid,
	"starts_at" timestamp with time zone NOT NULL,
	"ends_at" timestamp with time zone NOT NULL,
	"timezone" text NOT NULL,
	"appointment_type" text NOT NULL,
	"status" "appointment_status_enum" DEFAULT 'REQUESTED'::"appointment_status_enum" NOT NULL,
	"meeting_url" text,
	"external_reference" text,
	CONSTRAINT "appointments_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "appointments_c1" CHECK ("ends_at" > "starts_at")
);
--> statement-breakpoint
CREATE TABLE "approval_decisions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"approval_id" uuid NOT NULL,
	"decided_by_id" uuid NOT NULL,
	"decision" "decision_enum" NOT NULL,
	"reason" text,
	"decided_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "approval_decisions_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "approval_decisions_u1" UNIQUE("organization_id","approval_id")
);
--> statement-breakpoint
CREATE TABLE "approval_requests" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"type" "approval_type_enum" NOT NULL,
	"status" "approval_status_enum" DEFAULT 'PENDING'::"approval_status_enum" NOT NULL,
	"requested_by_id" uuid NOT NULL,
	"assigned_role_id" uuid NOT NULL,
	"target_lead_id" uuid,
	"target_quote_id" uuid,
	"target_partner_id" uuid,
	"target_refund_id" uuid,
	"target_settlement_id" uuid,
	"target_case_share_id" uuid,
	"target_access_exception_id" uuid,
	"rationale" text NOT NULL,
	"target_version" integer,
	"expires_at" timestamp with time zone,
	"resolved_at" timestamp with time zone,
	CONSTRAINT "approval_requests_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "approval_requests_c1" CHECK (num_nonnulls("target_lead_id","target_quote_id","target_partner_id","target_refund_id","target_settlement_id","target_case_share_id","target_access_exception_id") = 1)
);
--> statement-breakpoint
CREATE TABLE "audit_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"actor_id" uuid,
	"action" text NOT NULL,
	"resource" text NOT NULL,
	"resource_id" text,
	"request_id" text,
	"outcome" text NOT NULL,
	"reason_code" text,
	"metadata" jsonb,
	"happened_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "audit_events_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "care_milestones" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"name" text NOT NULL,
	"planned_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	"notes" text,
	"status" "task_status_enum" DEFAULT 'OPEN'::"task_status_enum" NOT NULL,
	CONSTRAINT "care_milestones_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "care_plans" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"author_id" uuid,
	"doctor_id" uuid,
	"summary_ciphertext" text NOT NULL,
	"key_version" text,
	"visible_to_patient" boolean DEFAULT false NOT NULL,
	"published_at" timestamp with time zone,
	CONSTRAINT "care_plans_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "case_assignments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"principal_id" uuid NOT NULL,
	"kind" "case_assignment_kind_enum" NOT NULL,
	"assigned_by_id" uuid,
	"active" boolean DEFAULT true NOT NULL,
	CONSTRAINT "case_assignments_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "case_assignments_u1" UNIQUE("organization_id","case_id","principal_id","kind")
);
--> statement-breakpoint
CREATE TABLE "case_shares" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"principal_id" uuid,
	"partner_id" uuid,
	"consent_id" uuid,
	"granted_by_id" uuid NOT NULL,
	"scope" "scope_enum" DEFAULT 'SHARED'::"scope_enum" NOT NULL,
	"field_policy" jsonb NOT NULL,
	"status" "grant_status_enum" DEFAULT 'PENDING'::"grant_status_enum" NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"revoked_at" timestamp with time zone,
	CONSTRAINT "case_shares_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "case_shares_c1" CHECK (("principal_id" IS NOT NULL) <> ("partner_id" IS NOT NULL))
);
--> statement-breakpoint
CREATE TABLE "case_status_history" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"from_status" "case_status_enum",
	"to_status" "case_status_enum" NOT NULL,
	"actor_id" uuid,
	"reason" text,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "case_status_history_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "cases" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_number" text NOT NULL,
	"patient_id" uuid NOT NULL,
	"lead_id" uuid,
	"treatment_id" uuid,
	"status" "case_status_enum" DEFAULT 'ENQUIRY'::"case_status_enum" NOT NULL,
	"priority" "priority_enum" DEFAULT 'NORMAL'::"priority_enum" NOT NULL,
	"destination_country" varchar(2),
	"destination_city" text,
	"arrival_target" date,
	"primary_coordinator_id" uuid,
	"preferred_hospital_id" uuid,
	"preferred_doctor_id" uuid,
	"closure_reason" text,
	"closed_at" timestamp with time zone,
	"version" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "cases_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "cases_u1" UNIQUE("organization_id","case_number"),
	CONSTRAINT "cases_c1" CHECK ("version" >= 0)
);
--> statement-breakpoint
CREATE TABLE "commission_settlements" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"partner_id" uuid NOT NULL,
	"settlement_number" text NOT NULL,
	"currency" varchar(3) NOT NULL,
	"total" numeric(19,4) NOT NULL,
	"status" "commission_status_enum" DEFAULT 'SUBMITTED'::"commission_status_enum" NOT NULL,
	"approved_by_id" uuid,
	"paid_at" timestamp with time zone,
	"payment_reference" text,
	CONSTRAINT "commission_settlements_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "commission_settlements_u1" UNIQUE("organization_id","settlement_number"),
	CONSTRAINT "commission_settlements_c1" CHECK ("total" >= 0)
);
--> statement-breakpoint
CREATE TABLE "commissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"partner_id" uuid NOT NULL,
	"contract_id" uuid,
	"invoice_id" uuid,
	"currency" varchar(3) NOT NULL,
	"basis_amount" numeric(19,4) NOT NULL,
	"rate" numeric(7,4),
	"amount" numeric(19,4) NOT NULL,
	"status" "commission_status_enum" DEFAULT 'ACCRUED'::"commission_status_enum" NOT NULL,
	CONSTRAINT "commissions_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "commissions_c1" CHECK ("basis_amount" >= 0),
	CONSTRAINT "commissions_c2" CHECK ("amount" >= 0),
	CONSTRAINT "commissions_c3" CHECK ("rate" >= 0 AND "rate" <= 100)
);
--> statement-breakpoint
CREATE TABLE "companions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"name" text NOT NULL,
	"relationship" text,
	"phone" text,
	"consent_recorded_at" timestamp with time zone,
	"identity_ciphertext" text,
	"key_version" text,
	CONSTRAINT "companions_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "consents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"patient_id" uuid NOT NULL,
	"purpose" text NOT NULL,
	"version" text NOT NULL,
	"status" "consent_status_enum" DEFAULT 'PENDING'::"consent_status_enum" NOT NULL,
	"granted_at" timestamp with time zone,
	"revoked_at" timestamp with time zone,
	"expires_at" timestamp with time zone,
	"evidence_reference" text,
	"recorded_by_id" uuid,
	CONSTRAINT "consents_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "conversation_members" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"conversation_id" uuid NOT NULL,
	"principal_id" uuid NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	CONSTRAINT "conversation_members_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "conversation_members_u1" UNIQUE("organization_id","conversation_id","principal_id")
);
--> statement-breakpoint
CREATE TABLE "conversations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid,
	"lead_id" uuid,
	"subject" text NOT NULL,
	"channel" "channel_enum" NOT NULL,
	"status" text DEFAULT 'OPEN' NOT NULL,
	"created_by_id" uuid,
	CONSTRAINT "conversations_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "doctors" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"hospital_id" uuid NOT NULL,
	"specialty_id" uuid NOT NULL,
	"name" text NOT NULL,
	"registration_number" text,
	"registration_country" varchar(2),
	"languages" jsonb,
	"bio" text,
	"status" "provider_status_enum" DEFAULT 'PENDING'::"provider_status_enum" NOT NULL,
	CONSTRAINT "doctors_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "doctors_u1" UNIQUE("organization_id","hospital_id","registration_number")
);
--> statement-breakpoint
CREATE TABLE "document_grants" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"document_id" uuid NOT NULL,
	"principal_id" uuid,
	"partner_id" uuid,
	"consent_id" uuid,
	"granted_by_id" uuid NOT NULL,
	"status" "grant_status_enum" DEFAULT 'PENDING'::"grant_status_enum" NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"revoked_at" timestamp with time zone,
	CONSTRAINT "document_grants_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "document_grants_c1" CHECK (("principal_id" IS NOT NULL) <> ("partner_id" IS NOT NULL))
);
--> statement-breakpoint
CREATE TABLE "document_versions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"document_id" uuid NOT NULL,
	"version" integer NOT NULL,
	"object_key" text NOT NULL,
	"mime_type" text NOT NULL,
	"byte_size" bigint NOT NULL,
	"checksum_sha256" text NOT NULL,
	"encryption_key_version" text NOT NULL,
	"status" "document_status_enum" DEFAULT 'PENDING_SCAN'::"document_status_enum" NOT NULL,
	"uploaded_by_id" uuid,
	CONSTRAINT "document_versions_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "document_versions_u1" UNIQUE("organization_id","document_id","version"),
	CONSTRAINT "document_versions_u2" UNIQUE("organization_id","object_key"),
	CONSTRAINT "document_versions_c1" CHECK ("version" > 0),
	CONSTRAINT "document_versions_c2" CHECK ("byte_size" > 0)
);
--> statement-breakpoint
CREATE TABLE "documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"patient_id" uuid NOT NULL,
	"case_id" uuid,
	"kind" "document_kind_enum" NOT NULL,
	"classification" "file_class_enum" NOT NULL,
	"title" text NOT NULL,
	"status" "document_status_enum" DEFAULT 'PENDING_SCAN'::"document_status_enum" NOT NULL,
	"visibility" "portal_visibility_enum" DEFAULT 'PRIVATE'::"portal_visibility_enum" NOT NULL,
	"uploaded_by_id" uuid,
	"current_version" integer DEFAULT 1 NOT NULL,
	"archived_at" timestamp with time zone,
	CONSTRAINT "documents_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "documents_c1" CHECK ("current_version" > 0)
);
--> statement-breakpoint
CREATE TABLE "exchange_rates" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"base_currency" varchar(3) NOT NULL,
	"quote_currency" varchar(3) NOT NULL,
	"rate" numeric(20,10) NOT NULL,
	"source" "currency_rate_source_enum" NOT NULL,
	"quoted_at" timestamp with time zone NOT NULL,
	CONSTRAINT "exchange_rates_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "exchange_rates_u1" UNIQUE("organization_id","base_currency","quote_currency","quoted_at"),
	CONSTRAINT "exchange_rates_c1" CHECK ("rate" > 0),
	CONSTRAINT "exchange_rates_c2" CHECK ( "base_currency" <> "quote_currency")
);
--> statement-breakpoint
CREATE TABLE "expenses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid,
	"partner_id" uuid,
	"category" text NOT NULL,
	"currency" varchar(3) NOT NULL,
	"amount" numeric(19,4) NOT NULL,
	"incurred_on" date NOT NULL,
	"status" "expense_status_enum" DEFAULT 'DRAFT'::"expense_status_enum" NOT NULL,
	"reference" text,
	CONSTRAINT "expenses_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "expenses_c1" CHECK ("amount" > 0)
);
--> statement-breakpoint
CREATE TABLE "export_jobs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"requested_by_id" uuid NOT NULL,
	"resource" text NOT NULL,
	"filter_hash" text NOT NULL,
	"status" "event_status_enum" DEFAULT 'PENDING'::"event_status_enum" NOT NULL,
	"object_key" text,
	"expires_at" timestamp with time zone,
	"completed_at" timestamp with time zone,
	CONSTRAINT "export_jobs_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "followups" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid,
	"lead_id" uuid,
	"assigned_to_id" uuid NOT NULL,
	"due_at" timestamp with time zone NOT NULL,
	"channel" "channel_enum" NOT NULL,
	"status" "task_status_enum" DEFAULT 'OPEN'::"task_status_enum" NOT NULL,
	"outcome" text,
	"completed_at" timestamp with time zone,
	CONSTRAINT "followups_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "followups_c1" CHECK (("case_id" IS NOT NULL) <> ("lead_id" IS NOT NULL))
);
--> statement-breakpoint
CREATE TABLE "hospital_treatments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"hospital_id" uuid NOT NULL,
	"treatment_id" uuid NOT NULL,
	"currency" varchar(3) NOT NULL,
	"min_amount" numeric(19,4),
	"max_amount" numeric(19,4),
	"estimated_stay_days" integer,
	"active" boolean DEFAULT true NOT NULL,
	CONSTRAINT "hospital_treatments_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "hospital_treatments_u1" UNIQUE("organization_id","hospital_id","treatment_id"),
	CONSTRAINT "hospital_treatments_c1" CHECK ("min_amount" >= 0),
	CONSTRAINT "hospital_treatments_c2" CHECK ("max_amount" >= "min_amount"),
	CONSTRAINT "hospital_treatments_c3" CHECK ("estimated_stay_days" >= 0)
);
--> statement-breakpoint
CREATE TABLE "hospitals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"partner_id" uuid NOT NULL,
	"name" text NOT NULL,
	"country" varchar(2) NOT NULL,
	"city" text NOT NULL,
	"address" text,
	"accreditation" text,
	"status" "provider_status_enum" DEFAULT 'PENDING'::"provider_status_enum" NOT NULL,
	"verified_at" timestamp with time zone,
	CONSTRAINT "hospitals_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "hospitals_u1" UNIQUE("organization_id","partner_id","name")
);
--> statement-breakpoint
CREATE TABLE "hotel_bookings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"provider_id" uuid,
	"hotel_name" text NOT NULL,
	"address" text,
	"booking_reference" text,
	"check_in" date NOT NULL,
	"check_out" date NOT NULL,
	"rooms" integer DEFAULT 1 NOT NULL,
	"guests" integer DEFAULT 1 NOT NULL,
	"status" "booking_status_enum" DEFAULT 'REQUESTED'::"booking_status_enum" NOT NULL,
	"currency" varchar(3),
	"total" numeric(19,4),
	CONSTRAINT "hotel_bookings_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "hotel_bookings_c1" CHECK ("check_out" > "check_in"),
	CONSTRAINT "hotel_bookings_c2" CHECK ("rooms" > 0),
	CONSTRAINT "hotel_bookings_c3" CHECK ("guests" > 0),
	CONSTRAINT "hotel_bookings_c4" CHECK ("total" >= 0)
);
--> statement-breakpoint
CREATE TABLE "idempotency_keys" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"principal_id" uuid NOT NULL,
	"operation" text NOT NULL,
	"key_hash" text NOT NULL,
	"request_hash" text NOT NULL,
	"response_reference" text,
	"response_status" integer,
	"expires_at" timestamp with time zone NOT NULL,
	CONSTRAINT "idempotency_keys_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "idempotency_keys_u1" UNIQUE("organization_id","principal_id","operation","key_hash")
);
--> statement-breakpoint
CREATE TABLE "incidents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid,
	"reported_by_id" uuid,
	"severity" "priority_enum" NOT NULL,
	"status" "incident_status_enum" DEFAULT 'OPEN'::"incident_status_enum" NOT NULL,
	"title" text NOT NULL,
	"description_ciphertext" text,
	"key_version" text,
	"resolved_at" timestamp with time zone,
	CONSTRAINT "incidents_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "interpreters" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"provider_id" uuid,
	"language" text NOT NULL,
	"starts_at" timestamp with time zone NOT NULL,
	"ends_at" timestamp with time zone NOT NULL,
	"status" "booking_status_enum" DEFAULT 'REQUESTED'::"booking_status_enum" NOT NULL,
	"booking_reference" text,
	CONSTRAINT "interpreters_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "interpreters_c1" CHECK ("ends_at" > "starts_at")
);
--> statement-breakpoint
CREATE TABLE "invitation" (
	"id" text PRIMARY KEY,
	"organization_id" text NOT NULL,
	"email" text NOT NULL,
	"role" text,
	"team_id" text,
	"status" text DEFAULT 'pending' NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"inviter_id" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invoice_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"invoice_id" uuid NOT NULL,
	"description" text NOT NULL,
	"quantity" numeric(16,4) DEFAULT '1' NOT NULL,
	"unit_price" numeric(19,4) NOT NULL,
	"discount" numeric(19,4) DEFAULT '0' NOT NULL,
	"tax" numeric(19,4) DEFAULT '0' NOT NULL,
	"line_total" numeric(19,4) NOT NULL,
	CONSTRAINT "invoice_items_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "invoice_items_c1" CHECK ("quantity" > 0),
	CONSTRAINT "invoice_items_c2" CHECK ("unit_price" >= 0),
	CONSTRAINT "invoice_items_c3" CHECK ("discount" >= 0),
	CONSTRAINT "invoice_items_c4" CHECK ("tax" >= 0),
	CONSTRAINT "invoice_items_c5" CHECK ("line_total" >= 0)
);
--> statement-breakpoint
CREATE TABLE "invoices" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"quote_id" uuid,
	"invoice_number" text NOT NULL,
	"currency" varchar(3) NOT NULL,
	"status" "invoice_status_enum" DEFAULT 'DRAFT'::"invoice_status_enum" NOT NULL,
	"issue_date" date,
	"due_date" date,
	"subtotal" numeric(19,4) DEFAULT '0' NOT NULL,
	"discount" numeric(19,4) DEFAULT '0' NOT NULL,
	"tax" numeric(19,4) DEFAULT '0' NOT NULL,
	"total" numeric(19,4) DEFAULT '0' NOT NULL,
	"issued_at" timestamp with time zone,
	"version" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "invoices_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "invoices_u1" UNIQUE("organization_id","invoice_number"),
	CONSTRAINT "invoices_c1" CHECK ("subtotal" >= 0),
	CONSTRAINT "invoices_c2" CHECK ("discount" >= 0 AND "discount" <= "subtotal"),
	CONSTRAINT "invoices_c3" CHECK ("tax" >= 0),
	CONSTRAINT "invoices_c4" CHECK ("total" = "subtotal" - "discount" + "tax")
);
--> statement-breakpoint
CREATE TABLE "lead_activities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"lead_id" uuid NOT NULL,
	"actor_id" uuid,
	"channel" "channel_enum" NOT NULL,
	"direction" "direction_enum" NOT NULL,
	"subject" text NOT NULL,
	"note" text,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "lead_activities_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "leads" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"assigned_team_id" text,
	"lead_number" text NOT NULL,
	"name" text NOT NULL,
	"email" text,
	"phone" text,
	"country" varchar(2),
	"preferred_language" text,
	"source" "lead_source_enum" DEFAULT 'WEBSITE'::"lead_source_enum" NOT NULL,
	"status" "lead_status_enum" DEFAULT 'NEW'::"lead_status_enum" NOT NULL,
	"priority" "priority_enum" DEFAULT 'NORMAL'::"priority_enum" NOT NULL,
	"referral_partner_id" uuid,
	"assigned_to_id" uuid,
	"requested_treatment_id" uuid,
	"next_followup_at" timestamp with time zone,
	"lost_reason" text,
	"version" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "leads_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "leads_u1" UNIQUE("organization_id","lead_number")
);
--> statement-breakpoint
CREATE TABLE "medical_reviews" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"doctor_id" uuid,
	"reviewer_id" uuid,
	"status" "review_status_enum" DEFAULT 'REQUESTED'::"review_status_enum" NOT NULL,
	"request_note_ciphertext" text,
	"summary_ciphertext" text,
	"key_version" text,
	"requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	"reviewed_at" timestamp with time zone,
	CONSTRAINT "medical_reviews_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "member" (
	"id" text PRIMARY KEY,
	"organization_id" text NOT NULL,
	"user_id" text NOT NULL,
	"role" text DEFAULT 'member' NOT NULL,
	"created_at" timestamp NOT NULL,
	CONSTRAINT "member_organizationId_userId_uq" UNIQUE("organization_id","user_id"),
	CONSTRAINT "member_organizationId_userId_id_uq" UNIQUE("organization_id","user_id","id")
);
--> statement-breakpoint
CREATE TABLE "message_attachments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"message_id" uuid NOT NULL,
	"document_id" uuid NOT NULL,
	CONSTRAINT "message_attachments_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "message_attachments_u1" UNIQUE("organization_id","message_id","document_id")
);
--> statement-breakpoint
CREATE TABLE "messages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"conversation_id" uuid NOT NULL,
	"sender_id" uuid,
	"direction" "direction_enum" NOT NULL,
	"channel" "channel_enum" NOT NULL,
	"body_ciphertext" text NOT NULL,
	"key_version" text NOT NULL,
	"status" "message_status_enum" DEFAULT 'QUEUED'::"message_status_enum" NOT NULL,
	"external_message_id" text,
	"sent_at" timestamp with time zone,
	"read_at" timestamp with time zone,
	CONSTRAINT "messages_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "notifications" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"principal_id" uuid NOT NULL,
	"type" text NOT NULL,
	"title" text NOT NULL,
	"safe_payload" jsonb,
	"read_at" timestamp with time zone,
	CONSTRAINT "notifications_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "organization" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL,
	"slug" text NOT NULL UNIQUE,
	"logo" text,
	"created_at" timestamp NOT NULL,
	"metadata" text,
	"legal_name" text NOT NULL,
	"display_name" text NOT NULL,
	"base_currency" text DEFAULT 'USD' NOT NULL,
	"timezone" text DEFAULT 'UTC' NOT NULL,
	"default_locale" text DEFAULT 'en' NOT NULL,
	"next_case_sequence" integer DEFAULT 1 NOT NULL,
	"quote_validity_days" integer DEFAULT 14 NOT NULL,
	CONSTRAINT "positive_counter" CHECK ("next_case_sequence" > 0),
	CONSTRAINT "positive_validity" CHECK ("quote_validity_days" > 0)
);
--> statement-breakpoint
CREATE TABLE "organization_role" (
	"id" text PRIMARY KEY,
	"organization_id" text NOT NULL,
	"role" text NOT NULL,
	"permission" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp,
	CONSTRAINT "organizationRole_organizationId_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "organizationRole_organizationId_role_uq" UNIQUE("organization_id","role")
);
--> statement-breakpoint
CREATE TABLE "outbox_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"event_type" text NOT NULL,
	"aggregate_type" text NOT NULL,
	"aggregate_id" text NOT NULL,
	"payload" jsonb NOT NULL,
	"status" "event_status_enum" DEFAULT 'PENDING'::"event_status_enum" NOT NULL,
	"attempts" integer DEFAULT 0 NOT NULL,
	"available_at" timestamp with time zone DEFAULT now() NOT NULL,
	"processed_at" timestamp with time zone,
	"dedupe_key" text NOT NULL,
	"last_error_code" text,
	CONSTRAINT "outbox_events_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "outbox_events_u1" UNIQUE("organization_id","dedupe_key"),
	CONSTRAINT "outbox_events_c1" CHECK ("attempts" >= 0)
);
--> statement-breakpoint
CREATE TABLE "partner_contracts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"partner_id" uuid NOT NULL,
	"reference" text NOT NULL,
	"start_date" date NOT NULL,
	"end_date" date,
	"currency" varchar(3) NOT NULL,
	"commission_rate" numeric(7,4),
	"fixed_commission" numeric(19,4),
	"active" boolean DEFAULT false NOT NULL,
	CONSTRAINT "partner_contracts_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "partner_contracts_u1" UNIQUE("organization_id","partner_id","reference"),
	CONSTRAINT "partner_contracts_c1" CHECK ("end_date" >= "start_date"),
	CONSTRAINT "partner_contracts_c2" CHECK ("commission_rate" >= 0 AND "commission_rate" <= 100),
	CONSTRAINT "partner_contracts_c3" CHECK ("fixed_commission" >= 0)
);
--> statement-breakpoint
CREATE TABLE "partner_members" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"partner_id" uuid NOT NULL,
	"principal_id" uuid NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	CONSTRAINT "partner_members_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "partner_members_u1" UNIQUE("organization_id","partner_id","principal_id")
);
--> statement-breakpoint
CREATE TABLE "partners" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" text NOT NULL,
	"type" text NOT NULL,
	"country" varchar(2) NOT NULL,
	"city" text,
	"website" text,
	"status" "provider_status_enum" DEFAULT 'PENDING'::"provider_status_enum" NOT NULL,
	"contact_email" text,
	"contact_phone" text,
	"contract_reference" text,
	CONSTRAINT "partners_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "patient_identities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"patient_id" uuid NOT NULL,
	"passport_ciphertext" text NOT NULL,
	"passport_fingerprint" text,
	"issuing_country" varchar(2) NOT NULL,
	"expiry_date" date,
	"masked_number" text,
	"key_version" text NOT NULL,
	CONSTRAINT "patient_identities_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "patient_identities_u1" UNIQUE("organization_id","patient_id")
);
--> statement-breakpoint
CREATE TABLE "patient_portal_links" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"patient_id" uuid NOT NULL,
	"principal_id" uuid NOT NULL,
	"verified_at" timestamp with time zone,
	"revoked_at" timestamp with time zone,
	CONSTRAINT "patient_portal_links_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "patient_portal_links_u1" UNIQUE("organization_id","patient_id","principal_id")
);
--> statement-breakpoint
CREATE TABLE "patients" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"patient_number" text NOT NULL,
	"lead_id" uuid,
	"name" text NOT NULL,
	"email" text,
	"phone" text,
	"birth_date" date,
	"gender" "gender_enum" DEFAULT 'UNDISCLOSED'::"gender_enum" NOT NULL,
	"country" varchar(2) NOT NULL,
	"preferred_language" text,
	"timezone" text,
	"emergency_contact_ciphertext" text,
	"archived_at" timestamp with time zone,
	CONSTRAINT "patients_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "patients_u1" UNIQUE("organization_id","patient_number"),
	CONSTRAINT "patients_u2" UNIQUE("organization_id","lead_id")
);
--> statement-breakpoint
CREATE TABLE "payment_allocations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"payment_id" uuid NOT NULL,
	"invoice_id" uuid NOT NULL,
	"amount" numeric(19,4) NOT NULL,
	"allocated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "payment_allocations_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "payment_allocations_u1" UNIQUE("organization_id","payment_id","invoice_id"),
	CONSTRAINT "payment_allocations_c1" CHECK ("amount" > 0)
);
--> statement-breakpoint
CREATE TABLE "payments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"payment_number" text NOT NULL,
	"provider" text NOT NULL,
	"provider_payment_id" text,
	"currency" varchar(3) NOT NULL,
	"amount" numeric(19,4) NOT NULL,
	"status" "payment_status_enum" DEFAULT 'PENDING'::"payment_status_enum" NOT NULL,
	"method" text,
	"received_at" timestamp with time zone,
	"recorded_by_id" uuid,
	CONSTRAINT "payments_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "payments_u1" UNIQUE("organization_id","payment_number"),
	CONSTRAINT "payments_u2" UNIQUE("organization_id","provider","provider_payment_id"),
	CONSTRAINT "payments_c1" CHECK ("amount" > 0)
);
--> statement-breakpoint
CREATE TABLE "permissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"code" text NOT NULL,
	"resource" text NOT NULL,
	"action" text NOT NULL,
	"description" text,
	CONSTRAINT "permissions_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "permissions_u1" UNIQUE("organization_id","code")
);
--> statement-breakpoint
CREATE TABLE "principals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"user_id" text NOT NULL,
	"member_id" text,
	"kind" "principal_kind_enum" NOT NULL,
	"status" "principal_status_enum" DEFAULT 'INVITED'::"principal_status_enum" NOT NULL,
	"display_name" text NOT NULL,
	CONSTRAINT "principals_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "principals_u1" UNIQUE("organization_id","user_id"),
	CONSTRAINT "principals_u2" UNIQUE("organization_id","member_id")
);
--> statement-breakpoint
CREATE TABLE "quote_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"quote_id" uuid NOT NULL,
	"actor_id" uuid,
	"from_status" "quote_status_enum",
	"to_status" "quote_status_enum" NOT NULL,
	"reason" text,
	"occurred_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "quote_events_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "quote_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"quote_id" uuid NOT NULL,
	"item_kind" "item_kind_enum" NOT NULL,
	"description" text NOT NULL,
	"quantity" numeric(16,4) DEFAULT '1' NOT NULL,
	"unit_price" numeric(19,4) NOT NULL,
	"discount" numeric(19,4) DEFAULT '0' NOT NULL,
	"tax" numeric(19,4) DEFAULT '0' NOT NULL,
	"line_total" numeric(19,4) NOT NULL,
	"provider_id" uuid,
	CONSTRAINT "quote_items_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "quote_items_c1" CHECK ("quantity" > 0),
	CONSTRAINT "quote_items_c2" CHECK ("unit_price" >= 0),
	CONSTRAINT "quote_items_c3" CHECK ("discount" >= 0),
	CONSTRAINT "quote_items_c4" CHECK ("tax" >= 0),
	CONSTRAINT "quote_items_c5" CHECK ("line_total" >= 0)
);
--> statement-breakpoint
CREATE TABLE "quotes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"hospital_id" uuid,
	"quote_number" text NOT NULL,
	"revision" integer DEFAULT 1 NOT NULL,
	"currency" varchar(3) NOT NULL,
	"status" "quote_status_enum" DEFAULT 'DRAFT'::"quote_status_enum" NOT NULL,
	"valid_until" date NOT NULL,
	"subtotal" numeric(19,4) DEFAULT '0' NOT NULL,
	"discount" numeric(19,4) DEFAULT '0' NOT NULL,
	"tax" numeric(19,4) DEFAULT '0' NOT NULL,
	"total" numeric(19,4) DEFAULT '0' NOT NULL,
	"created_by_id" uuid,
	"approved_by_id" uuid,
	"released_at" timestamp with time zone,
	"accepted_at" timestamp with time zone,
	"version" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "quotes_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "quotes_u1" UNIQUE("organization_id","quote_number","revision"),
	CONSTRAINT "quotes_c1" CHECK ("revision" > 0),
	CONSTRAINT "quotes_c2" CHECK ("subtotal" >= 0),
	CONSTRAINT "quotes_c3" CHECK ("discount" >= 0 AND "discount" <= "subtotal"),
	CONSTRAINT "quotes_c4" CHECK ("tax" >= 0),
	CONSTRAINT "quotes_c5" CHECK ("total" = "subtotal" - "discount" + "tax")
);
--> statement-breakpoint
CREATE TABLE "refund_allocations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"refund_id" uuid NOT NULL,
	"payment_allocation_id" uuid NOT NULL,
	"amount" numeric(19,4) NOT NULL,
	CONSTRAINT "refund_allocations_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "refund_allocations_u1" UNIQUE("organization_id","refund_id","payment_allocation_id"),
	CONSTRAINT "refund_allocations_c1" CHECK ("amount" > 0)
);
--> statement-breakpoint
CREATE TABLE "refunds" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"payment_id" uuid NOT NULL,
	"refund_number" text NOT NULL,
	"currency" varchar(3) NOT NULL,
	"amount" numeric(19,4) NOT NULL,
	"reason" text NOT NULL,
	"status" "refund_status_enum" DEFAULT 'REQUESTED'::"refund_status_enum" NOT NULL,
	"requested_by_id" uuid,
	"approved_by_id" uuid,
	"provider_refund_id" text,
	"processed_at" timestamp with time zone,
	CONSTRAINT "refunds_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "refunds_u1" UNIQUE("organization_id","refund_number"),
	CONSTRAINT "refunds_u2" UNIQUE("organization_id","payment_id","provider_refund_id"),
	CONSTRAINT "refunds_c1" CHECK ("amount" > 0)
);
--> statement-breakpoint
CREATE TABLE "role_assignments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"principal_id" uuid NOT NULL,
	"role_id" uuid NOT NULL,
	"assigned_by_id" uuid,
	"dynamic_role_id" text,
	"starts_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone,
	"revoked_at" timestamp with time zone,
	CONSTRAINT "role_assignments_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "role_assignments_u1" UNIQUE("organization_id","principal_id","role_id")
);
--> statement-breakpoint
CREATE TABLE "role_permissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"role_id" uuid NOT NULL,
	"permission_id" uuid NOT NULL,
	"scope" "scope_enum" NOT NULL,
	"field_policy" jsonb,
	CONSTRAINT "role_permissions_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "role_permissions_u1" UNIQUE("organization_id","role_id","permission_id")
);
--> statement-breakpoint
CREATE TABLE "roles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"code" text NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"is_system" boolean DEFAULT false NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	CONSTRAINT "roles_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "roles_u1" UNIQUE("organization_id","code")
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" text PRIMARY KEY,
	"expires_at" timestamp NOT NULL,
	"token" text NOT NULL UNIQUE,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"user_id" text NOT NULL,
	"active_organization_id" text,
	"active_team_id" text,
	"impersonated_by" text
);
--> statement-breakpoint
CREATE TABLE "settlement_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"settlement_id" uuid NOT NULL,
	"commission_id" uuid NOT NULL,
	"amount" numeric(19,4) NOT NULL,
	CONSTRAINT "settlement_items_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "settlement_items_u1" UNIQUE("organization_id","commission_id"),
	CONSTRAINT "settlement_items_c1" CHECK ("amount" >= 0)
);
--> statement-breakpoint
CREATE TABLE "specialties" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" text NOT NULL,
	"slug" text NOT NULL,
	"active" boolean DEFAULT true NOT NULL,
	CONSTRAINT "specialties_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "specialties_u1" UNIQUE("organization_id","slug")
);
--> statement-breakpoint
CREATE TABLE "tasks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid,
	"lead_id" uuid,
	"title" text NOT NULL,
	"description" text,
	"assigned_to_id" uuid,
	"created_by_id" uuid,
	"due_at" timestamp with time zone,
	"priority" "priority_enum" DEFAULT 'NORMAL'::"priority_enum" NOT NULL,
	"status" "task_status_enum" DEFAULT 'OPEN'::"task_status_enum" NOT NULL,
	"completed_at" timestamp with time zone,
	CONSTRAINT "tasks_org_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "team" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL,
	"member_count" integer DEFAULT 0 NOT NULL,
	"organization_id" text NOT NULL,
	"created_at" timestamp NOT NULL,
	"updated_at" timestamp,
	CONSTRAINT "team_organizationId_id_uq" UNIQUE("organization_id","id")
);
--> statement-breakpoint
CREATE TABLE "team_member" (
	"id" text PRIMARY KEY,
	"team_id" text NOT NULL,
	"user_id" text NOT NULL,
	"membership_key" text UNIQUE,
	"created_at" timestamp,
	CONSTRAINT "teamMember_teamId_userId_uq" UNIQUE("team_id","user_id")
);
--> statement-breakpoint
CREATE TABLE "transfers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"provider_id" uuid,
	"pickup" text NOT NULL,
	"dropoff" text NOT NULL,
	"scheduled_at" timestamp with time zone NOT NULL,
	"driver_name" text,
	"driver_phone" text,
	"vehicle_reference" text,
	"status" "booking_status_enum" DEFAULT 'REQUESTED'::"booking_status_enum" NOT NULL,
	"currency" varchar(3),
	"total" numeric(19,4),
	CONSTRAINT "transfers_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "transfers_c1" CHECK ("total" >= 0)
);
--> statement-breakpoint
CREATE TABLE "travel_bookings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"provider_id" uuid,
	"mode" text NOT NULL,
	"booking_reference" text,
	"origin" text NOT NULL,
	"destination" text NOT NULL,
	"depart_at" timestamp with time zone NOT NULL,
	"arrival_at" timestamp with time zone NOT NULL,
	"status" "booking_status_enum" DEFAULT 'REQUESTED'::"booking_status_enum" NOT NULL,
	"currency" varchar(3),
	"total" numeric(19,4),
	CONSTRAINT "travel_bookings_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "travel_bookings_c1" CHECK ("arrival_at" > "depart_at"),
	CONSTRAINT "travel_bookings_c2" CHECK ("total" >= 0)
);
--> statement-breakpoint
CREATE TABLE "treatments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"specialty_id" uuid NOT NULL,
	"name" text NOT NULL,
	"slug" text NOT NULL,
	"description" text,
	"active" boolean DEFAULT true NOT NULL,
	CONSTRAINT "treatments_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "treatments_u1" UNIQUE("organization_id","slug")
);
--> statement-breakpoint
CREATE TABLE "two_factor" (
	"id" text PRIMARY KEY,
	"secret" text NOT NULL,
	"backup_codes" text NOT NULL,
	"user_id" text NOT NULL,
	"verified" boolean DEFAULT true,
	"failed_verification_count" integer DEFAULT 0,
	"locked_until" timestamp
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL,
	"email" text NOT NULL UNIQUE,
	"email_verified" boolean DEFAULT false NOT NULL,
	"image" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"is_anonymous" boolean DEFAULT false,
	"phone_number" text UNIQUE,
	"phone_number_verified" boolean,
	"two_factor_enabled" boolean DEFAULT false,
	"username" text UNIQUE,
	"display_username" text,
	"role" text,
	"banned" boolean DEFAULT false,
	"ban_reason" text,
	"ban_expires" timestamp
);
--> statement-breakpoint
CREATE TABLE "verification" (
	"id" text PRIMARY KEY,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "visas" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"case_id" uuid NOT NULL,
	"destination_country" varchar(2) NOT NULL,
	"visa_type" text NOT NULL,
	"status" "visa_status_enum" DEFAULT 'NOT_STARTED'::"visa_status_enum" NOT NULL,
	"application_reference" text,
	"submitted_at" timestamp with time zone,
	"decision_at" timestamp with time zone,
	"valid_from" date,
	"valid_until" date,
	CONSTRAINT "visas_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "visas_c1" CHECK ("valid_until" >= "valid_from")
);
--> statement-breakpoint
CREATE TABLE "webhook_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"organization_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"provider" text NOT NULL,
	"external_event_id" text NOT NULL,
	"event_type" text NOT NULL,
	"payload_hash" text NOT NULL,
	"status" "event_status_enum" DEFAULT 'PENDING'::"event_status_enum" NOT NULL,
	"received_at" timestamp with time zone DEFAULT now() NOT NULL,
	"processed_at" timestamp with time zone,
	"attempts" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "webhook_events_org_id_uq" UNIQUE("organization_id","id"),
	CONSTRAINT "webhook_events_u1" UNIQUE("organization_id","provider","external_event_id"),
	CONSTRAINT "webhook_events_c1" CHECK ("attempts" >= 0)
);
--> statement-breakpoint
CREATE INDEX "access_exceptions_i1" ON "access_exceptions" ("organization_id","principal_id","expires_at");--> statement-breakpoint
CREATE INDEX "access_exceptions_permission_id_idx" ON "access_exceptions" ("organization_id","permission_id");--> statement-breakpoint
CREATE INDEX "access_logs_i1" ON "access_logs" ("organization_id","case_id","happened_at");--> statement-breakpoint
CREATE INDEX "access_logs_i2" ON "access_logs" ("organization_id","actor_id","happened_at");--> statement-breakpoint
CREATE INDEX "access_logs_i3" ON "access_logs" ("organization_id","document_id");--> statement-breakpoint
CREATE INDEX "account_userId_idx" ON "account" ("user_id");--> statement-breakpoint
CREATE INDEX "appointments_i1" ON "appointments" ("organization_id","case_id","starts_at");--> statement-breakpoint
CREATE INDEX "appointments_i2" ON "appointments" ("organization_id","doctor_id","starts_at");--> statement-breakpoint
CREATE INDEX "appointments_i3" ON "appointments" ("organization_id","status");--> statement-breakpoint
CREATE INDEX "appointments_hospital_id_idx" ON "appointments" ("organization_id","hospital_id");--> statement-breakpoint
CREATE INDEX "approval_decisions_i1" ON "approval_decisions" ("organization_id","decided_by_id");--> statement-breakpoint
CREATE INDEX "approval_requests_i1" ON "approval_requests" ("organization_id","status","assigned_role_id");--> statement-breakpoint
CREATE INDEX "approval_requests_i2" ON "approval_requests" ("organization_id","requested_by_id");--> statement-breakpoint
CREATE INDEX "approval_requests_assigned_role_id_idx" ON "approval_requests" ("organization_id","assigned_role_id");--> statement-breakpoint
CREATE INDEX "approval_requests_target_lead_id_idx" ON "approval_requests" ("organization_id","target_lead_id");--> statement-breakpoint
CREATE INDEX "approval_requests_target_quote_id_idx" ON "approval_requests" ("organization_id","target_quote_id");--> statement-breakpoint
CREATE INDEX "approval_requests_target_partner_id_idx" ON "approval_requests" ("organization_id","target_partner_id");--> statement-breakpoint
CREATE INDEX "approval_requests_target_refund_id_idx" ON "approval_requests" ("organization_id","target_refund_id");--> statement-breakpoint
CREATE INDEX "approval_requests_target_settlement_id_idx" ON "approval_requests" ("organization_id","target_settlement_id");--> statement-breakpoint
CREATE INDEX "approval_requests_target_case_share_id_idx" ON "approval_requests" ("organization_id","target_case_share_id");--> statement-breakpoint
CREATE INDEX "approval_requests_target_access_exception_id_idx" ON "approval_requests" ("organization_id","target_access_exception_id");--> statement-breakpoint
CREATE INDEX "audit_events_i1" ON "audit_events" ("organization_id","happened_at");--> statement-breakpoint
CREATE INDEX "audit_events_i2" ON "audit_events" ("organization_id","actor_id","happened_at");--> statement-breakpoint
CREATE INDEX "audit_events_i3" ON "audit_events" ("organization_id","resource","resource_id");--> statement-breakpoint
CREATE INDEX "care_milestones_i1" ON "care_milestones" ("organization_id","case_id","status");--> statement-breakpoint
CREATE INDEX "care_plans_i1" ON "care_plans" ("organization_id","case_id");--> statement-breakpoint
CREATE INDEX "care_plans_author_id_idx" ON "care_plans" ("organization_id","author_id");--> statement-breakpoint
CREATE INDEX "care_plans_doctor_id_idx" ON "care_plans" ("organization_id","doctor_id");--> statement-breakpoint
CREATE INDEX "case_assignments_i1" ON "case_assignments" ("organization_id","principal_id","active");--> statement-breakpoint
CREATE INDEX "case_assignments_assigned_by_id_idx" ON "case_assignments" ("organization_id","assigned_by_id");--> statement-breakpoint
CREATE INDEX "case_shares_i1" ON "case_shares" ("organization_id","case_id","status");--> statement-breakpoint
CREATE INDEX "case_shares_i2" ON "case_shares" ("organization_id","principal_id","status");--> statement-breakpoint
CREATE INDEX "case_shares_i3" ON "case_shares" ("organization_id","partner_id","status");--> statement-breakpoint
CREATE INDEX "case_shares_consent_id_idx" ON "case_shares" ("organization_id","consent_id");--> statement-breakpoint
CREATE INDEX "case_shares_granted_by_id_idx" ON "case_shares" ("organization_id","granted_by_id");--> statement-breakpoint
CREATE INDEX "case_status_history_i1" ON "case_status_history" ("organization_id","case_id","occurred_at");--> statement-breakpoint
CREATE INDEX "case_status_history_actor_id_idx" ON "case_status_history" ("organization_id","actor_id");--> statement-breakpoint
CREATE INDEX "cases_i1" ON "cases" ("organization_id","patient_id","status");--> statement-breakpoint
CREATE INDEX "cases_i2" ON "cases" ("organization_id","status","primary_coordinator_id");--> statement-breakpoint
CREATE INDEX "cases_i3" ON "cases" ("organization_id","arrival_target");--> statement-breakpoint
CREATE INDEX "cases_lead_id_idx" ON "cases" ("organization_id","lead_id");--> statement-breakpoint
CREATE INDEX "cases_treatment_id_idx" ON "cases" ("organization_id","treatment_id");--> statement-breakpoint
CREATE INDEX "cases_primary_coordinator_id_idx" ON "cases" ("organization_id","primary_coordinator_id");--> statement-breakpoint
CREATE INDEX "cases_preferred_hospital_id_idx" ON "cases" ("organization_id","preferred_hospital_id");--> statement-breakpoint
CREATE INDEX "cases_preferred_doctor_id_idx" ON "cases" ("organization_id","preferred_doctor_id");--> statement-breakpoint
CREATE INDEX "commission_settlements_i1" ON "commission_settlements" ("organization_id","partner_id","status");--> statement-breakpoint
CREATE INDEX "commission_settlements_approved_by_id_idx" ON "commission_settlements" ("organization_id","approved_by_id");--> statement-breakpoint
CREATE INDEX "commissions_i1" ON "commissions" ("organization_id","partner_id","status");--> statement-breakpoint
CREATE INDEX "commissions_i2" ON "commissions" ("organization_id","case_id");--> statement-breakpoint
CREATE INDEX "commissions_contract_id_idx" ON "commissions" ("organization_id","contract_id");--> statement-breakpoint
CREATE INDEX "commissions_invoice_id_idx" ON "commissions" ("organization_id","invoice_id");--> statement-breakpoint
CREATE INDEX "companions_i1" ON "companions" ("organization_id","case_id");--> statement-breakpoint
CREATE INDEX "consents_i1" ON "consents" ("organization_id","patient_id","purpose","status");--> statement-breakpoint
CREATE INDEX "consents_recorded_by_id_idx" ON "consents" ("organization_id","recorded_by_id");--> statement-breakpoint
CREATE INDEX "conversation_members_i1" ON "conversation_members" ("organization_id","principal_id");--> statement-breakpoint
CREATE INDEX "conversations_i1" ON "conversations" ("organization_id","case_id");--> statement-breakpoint
CREATE INDEX "conversations_i2" ON "conversations" ("organization_id","lead_id");--> statement-breakpoint
CREATE INDEX "conversations_created_by_id_idx" ON "conversations" ("organization_id","created_by_id");--> statement-breakpoint
CREATE INDEX "doctors_i1" ON "doctors" ("organization_id","hospital_id","status");--> statement-breakpoint
CREATE INDEX "doctors_i2" ON "doctors" ("organization_id","specialty_id");--> statement-breakpoint
CREATE INDEX "document_grants_i1" ON "document_grants" ("organization_id","document_id","status");--> statement-breakpoint
CREATE INDEX "document_grants_i2" ON "document_grants" ("organization_id","principal_id","status");--> statement-breakpoint
CREATE INDEX "document_grants_i3" ON "document_grants" ("organization_id","partner_id","status");--> statement-breakpoint
CREATE INDEX "document_grants_consent_id_idx" ON "document_grants" ("organization_id","consent_id");--> statement-breakpoint
CREATE INDEX "document_grants_granted_by_id_idx" ON "document_grants" ("organization_id","granted_by_id");--> statement-breakpoint
CREATE INDEX "document_versions_i1" ON "document_versions" ("organization_id","document_id");--> statement-breakpoint
CREATE INDEX "document_versions_uploaded_by_id_idx" ON "document_versions" ("organization_id","uploaded_by_id");--> statement-breakpoint
CREATE INDEX "documents_i1" ON "documents" ("organization_id","patient_id","kind");--> statement-breakpoint
CREATE INDEX "documents_i2" ON "documents" ("organization_id","case_id","status");--> statement-breakpoint
CREATE INDEX "documents_uploaded_by_id_idx" ON "documents" ("organization_id","uploaded_by_id");--> statement-breakpoint
CREATE INDEX "exchange_rates_i1" ON "exchange_rates" ("organization_id","quoted_at");--> statement-breakpoint
CREATE INDEX "expenses_i1" ON "expenses" ("organization_id","case_id");--> statement-breakpoint
CREATE INDEX "expenses_i2" ON "expenses" ("organization_id","status","incurred_on");--> statement-breakpoint
CREATE INDEX "expenses_partner_id_idx" ON "expenses" ("organization_id","partner_id");--> statement-breakpoint
CREATE INDEX "export_jobs_i1" ON "export_jobs" ("organization_id","requested_by_id","status");--> statement-breakpoint
CREATE INDEX "followups_i1" ON "followups" ("organization_id","assigned_to_id","status","due_at");--> statement-breakpoint
CREATE INDEX "followups_i2" ON "followups" ("organization_id","case_id");--> statement-breakpoint
CREATE INDEX "followups_i3" ON "followups" ("organization_id","lead_id");--> statement-breakpoint
CREATE INDEX "hospital_treatments_i1" ON "hospital_treatments" ("organization_id","treatment_id");--> statement-breakpoint
CREATE INDEX "hospitals_i1" ON "hospitals" ("organization_id","country","city");--> statement-breakpoint
CREATE INDEX "hospitals_i2" ON "hospitals" ("organization_id","status");--> statement-breakpoint
CREATE INDEX "hotel_bookings_i1" ON "hotel_bookings" ("organization_id","case_id","status");--> statement-breakpoint
CREATE INDEX "hotel_bookings_i2" ON "hotel_bookings" ("organization_id","check_in");--> statement-breakpoint
CREATE INDEX "hotel_bookings_provider_id_idx" ON "hotel_bookings" ("organization_id","provider_id");--> statement-breakpoint
CREATE INDEX "idempotency_keys_i1" ON "idempotency_keys" ("organization_id","expires_at");--> statement-breakpoint
CREATE INDEX "incidents_i1" ON "incidents" ("organization_id","status","severity");--> statement-breakpoint
CREATE INDEX "incidents_case_id_idx" ON "incidents" ("organization_id","case_id");--> statement-breakpoint
CREATE INDEX "incidents_reported_by_id_idx" ON "incidents" ("organization_id","reported_by_id");--> statement-breakpoint
CREATE INDEX "interpreters_i1" ON "interpreters" ("organization_id","case_id","starts_at");--> statement-breakpoint
CREATE INDEX "interpreters_provider_id_idx" ON "interpreters" ("organization_id","provider_id");--> statement-breakpoint
CREATE INDEX "invitation_organizationId_idx" ON "invitation" ("organization_id");--> statement-breakpoint
CREATE INDEX "invitation_email_idx" ON "invitation" ("email");--> statement-breakpoint
CREATE INDEX "invoice_items_i1" ON "invoice_items" ("organization_id","invoice_id");--> statement-breakpoint
CREATE INDEX "invoices_i1" ON "invoices" ("organization_id","case_id","status");--> statement-breakpoint
CREATE INDEX "invoices_i2" ON "invoices" ("organization_id","due_date");--> statement-breakpoint
CREATE INDEX "invoices_quote_id_idx" ON "invoices" ("organization_id","quote_id");--> statement-breakpoint
CREATE INDEX "lead_activities_i1" ON "lead_activities" ("organization_id","lead_id","occurred_at");--> statement-breakpoint
CREATE INDEX "lead_activities_actor_id_idx" ON "lead_activities" ("organization_id","actor_id");--> statement-breakpoint
CREATE INDEX "lead_team_idx" ON "leads" ("organization_id","assigned_team_id");--> statement-breakpoint
CREATE INDEX "leads_i1" ON "leads" ("organization_id","status","assigned_to_id");--> statement-breakpoint
CREATE INDEX "leads_i2" ON "leads" ("organization_id","next_followup_at");--> statement-breakpoint
CREATE INDEX "leads_i3" ON "leads" ("organization_id","referral_partner_id");--> statement-breakpoint
CREATE INDEX "leads_assigned_to_id_idx" ON "leads" ("organization_id","assigned_to_id");--> statement-breakpoint
CREATE INDEX "leads_requested_treatment_id_idx" ON "leads" ("organization_id","requested_treatment_id");--> statement-breakpoint
CREATE INDEX "medical_reviews_i1" ON "medical_reviews" ("organization_id","case_id","status");--> statement-breakpoint
CREATE INDEX "medical_reviews_i2" ON "medical_reviews" ("organization_id","reviewer_id","status");--> statement-breakpoint
CREATE INDEX "medical_reviews_doctor_id_idx" ON "medical_reviews" ("organization_id","doctor_id");--> statement-breakpoint
CREATE INDEX "member_organizationId_idx" ON "member" ("organization_id");--> statement-breakpoint
CREATE INDEX "member_userId_idx" ON "member" ("user_id");--> statement-breakpoint
CREATE INDEX "message_attachments_i1" ON "message_attachments" ("organization_id","document_id");--> statement-breakpoint
CREATE INDEX "messages_i1" ON "messages" ("organization_id","conversation_id","created_at");--> statement-breakpoint
CREATE INDEX "messages_i2" ON "messages" ("organization_id","status");--> statement-breakpoint
CREATE INDEX "messages_sender_id_idx" ON "messages" ("organization_id","sender_id");--> statement-breakpoint
CREATE INDEX "notifications_i1" ON "notifications" ("organization_id","principal_id","read_at","created_at");--> statement-breakpoint
CREATE INDEX "organizationRole_organizationId_idx" ON "organization_role" ("organization_id");--> statement-breakpoint
CREATE INDEX "organizationRole_role_idx" ON "organization_role" ("role");--> statement-breakpoint
CREATE INDEX "outbox_events_i1" ON "outbox_events" ("organization_id","status","available_at");--> statement-breakpoint
CREATE INDEX "partner_contracts_i1" ON "partner_contracts" ("organization_id","partner_id","active");--> statement-breakpoint
CREATE INDEX "partner_members_i1" ON "partner_members" ("organization_id","principal_id");--> statement-breakpoint
CREATE INDEX "partners_i1" ON "partners" ("organization_id","type","status");--> statement-breakpoint
CREATE INDEX "partners_i2" ON "partners" ("organization_id","country");--> statement-breakpoint
CREATE INDEX "patient_identities_i1" ON "patient_identities" ("organization_id","passport_fingerprint");--> statement-breakpoint
CREATE INDEX "patient_portal_links_i1" ON "patient_portal_links" ("organization_id","principal_id");--> statement-breakpoint
CREATE INDEX "patients_i1" ON "patients" ("organization_id","country");--> statement-breakpoint
CREATE INDEX "patients_i2" ON "patients" ("organization_id","email");--> statement-breakpoint
CREATE INDEX "payment_allocations_i1" ON "payment_allocations" ("organization_id","invoice_id");--> statement-breakpoint
CREATE INDEX "payments_i1" ON "payments" ("organization_id","case_id","status");--> statement-breakpoint
CREATE INDEX "payments_i2" ON "payments" ("organization_id","received_at");--> statement-breakpoint
CREATE INDEX "payments_recorded_by_id_idx" ON "payments" ("organization_id","recorded_by_id");--> statement-breakpoint
CREATE INDEX "permissions_i1" ON "permissions" ("organization_id","resource","action");--> statement-breakpoint
CREATE INDEX "principals_i1" ON "principals" ("organization_id","status");--> statement-breakpoint
CREATE INDEX "quote_events_i1" ON "quote_events" ("organization_id","quote_id","occurred_at");--> statement-breakpoint
CREATE INDEX "quote_events_actor_id_idx" ON "quote_events" ("organization_id","actor_id");--> statement-breakpoint
CREATE INDEX "quote_items_i1" ON "quote_items" ("organization_id","quote_id");--> statement-breakpoint
CREATE INDEX "quote_items_provider_id_idx" ON "quote_items" ("organization_id","provider_id");--> statement-breakpoint
CREATE INDEX "quotes_i1" ON "quotes" ("organization_id","case_id","status");--> statement-breakpoint
CREATE INDEX "quotes_i2" ON "quotes" ("organization_id","valid_until");--> statement-breakpoint
CREATE INDEX "quotes_hospital_id_idx" ON "quotes" ("organization_id","hospital_id");--> statement-breakpoint
CREATE INDEX "quotes_created_by_id_idx" ON "quotes" ("organization_id","created_by_id");--> statement-breakpoint
CREATE INDEX "quotes_approved_by_id_idx" ON "quotes" ("organization_id","approved_by_id");--> statement-breakpoint
CREATE INDEX "refund_allocations_i1" ON "refund_allocations" ("organization_id","payment_allocation_id");--> statement-breakpoint
CREATE INDEX "refunds_i1" ON "refunds" ("organization_id","payment_id","status");--> statement-breakpoint
CREATE INDEX "refunds_requested_by_id_idx" ON "refunds" ("organization_id","requested_by_id");--> statement-breakpoint
CREATE INDEX "refunds_approved_by_id_idx" ON "refunds" ("organization_id","approved_by_id");--> statement-breakpoint
CREATE INDEX "role_assignments_i1" ON "role_assignments" ("organization_id","role_id","revoked_at");--> statement-breakpoint
CREATE INDEX "role_assignments_assigned_by_id_idx" ON "role_assignments" ("organization_id","assigned_by_id");--> statement-breakpoint
CREATE INDEX "role_permissions_i1" ON "role_permissions" ("organization_id","permission_id");--> statement-breakpoint
CREATE INDEX "session_userId_idx" ON "session" ("user_id");--> statement-breakpoint
CREATE INDEX "settlement_items_i1" ON "settlement_items" ("organization_id","settlement_id");--> statement-breakpoint
CREATE INDEX "tasks_i1" ON "tasks" ("organization_id","assigned_to_id","status","due_at");--> statement-breakpoint
CREATE INDEX "tasks_i2" ON "tasks" ("organization_id","case_id");--> statement-breakpoint
CREATE INDEX "tasks_lead_id_idx" ON "tasks" ("organization_id","lead_id");--> statement-breakpoint
CREATE INDEX "tasks_created_by_id_idx" ON "tasks" ("organization_id","created_by_id");--> statement-breakpoint
CREATE INDEX "team_organizationId_idx" ON "team" ("organization_id");--> statement-breakpoint
CREATE INDEX "teamMember_teamId_idx" ON "team_member" ("team_id");--> statement-breakpoint
CREATE INDEX "teamMember_userId_idx" ON "team_member" ("user_id");--> statement-breakpoint
CREATE INDEX "transfers_i1" ON "transfers" ("organization_id","case_id","status");--> statement-breakpoint
CREATE INDEX "transfers_i2" ON "transfers" ("organization_id","scheduled_at");--> statement-breakpoint
CREATE INDEX "transfers_provider_id_idx" ON "transfers" ("organization_id","provider_id");--> statement-breakpoint
CREATE INDEX "travel_bookings_i1" ON "travel_bookings" ("organization_id","case_id","status");--> statement-breakpoint
CREATE INDEX "travel_bookings_i2" ON "travel_bookings" ("organization_id","depart_at");--> statement-breakpoint
CREATE INDEX "travel_bookings_provider_id_idx" ON "travel_bookings" ("organization_id","provider_id");--> statement-breakpoint
CREATE INDEX "treatments_i1" ON "treatments" ("organization_id","specialty_id");--> statement-breakpoint
CREATE INDEX "twoFactor_secret_idx" ON "two_factor" ("secret");--> statement-breakpoint
CREATE INDEX "twoFactor_userId_idx" ON "two_factor" ("user_id");--> statement-breakpoint
CREATE INDEX "verification_identifier_idx" ON "verification" ("identifier");--> statement-breakpoint
CREATE INDEX "visas_i1" ON "visas" ("organization_id","case_id","status");--> statement-breakpoint
CREATE INDEX "webhook_events_i1" ON "webhook_events" ("organization_id","status","received_at");--> statement-breakpoint
ALTER TABLE "access_exceptions" ADD CONSTRAINT "access_exceptions_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "access_exceptions" ADD CONSTRAINT "access_exceptions_principal_id_fk" FOREIGN KEY ("organization_id","principal_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "access_exceptions" ADD CONSTRAINT "access_exceptions_permission_id_fk" FOREIGN KEY ("organization_id","permission_id") REFERENCES "permissions"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "access_logs" ADD CONSTRAINT "access_logs_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "access_logs" ADD CONSTRAINT "access_logs_actor_id_fk" FOREIGN KEY ("organization_id","actor_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "access_logs" ADD CONSTRAINT "access_logs_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "access_logs" ADD CONSTRAINT "access_logs_document_id_fk" FOREIGN KEY ("organization_id","document_id") REFERENCES "documents"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_hospital_id_fk" FOREIGN KEY ("organization_id","hospital_id") REFERENCES "hospitals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "appointments" ADD CONSTRAINT "appointments_doctor_id_fk" FOREIGN KEY ("organization_id","doctor_id") REFERENCES "doctors"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_decisions" ADD CONSTRAINT "approval_decisions_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_decisions" ADD CONSTRAINT "approval_decisions_approval_id_fk" FOREIGN KEY ("organization_id","approval_id") REFERENCES "approval_requests"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_decisions" ADD CONSTRAINT "approval_decisions_decided_by_id_fk" FOREIGN KEY ("organization_id","decided_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_requests" ADD CONSTRAINT "approval_requests_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_requests" ADD CONSTRAINT "approval_requests_requested_by_id_fk" FOREIGN KEY ("organization_id","requested_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_requests" ADD CONSTRAINT "approval_requests_assigned_role_id_fk" FOREIGN KEY ("organization_id","assigned_role_id") REFERENCES "roles"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_requests" ADD CONSTRAINT "approval_requests_target_lead_id_fk" FOREIGN KEY ("organization_id","target_lead_id") REFERENCES "leads"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_requests" ADD CONSTRAINT "approval_requests_target_quote_id_fk" FOREIGN KEY ("organization_id","target_quote_id") REFERENCES "quotes"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_requests" ADD CONSTRAINT "approval_requests_target_partner_id_fk" FOREIGN KEY ("organization_id","target_partner_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_requests" ADD CONSTRAINT "approval_requests_target_refund_id_fk" FOREIGN KEY ("organization_id","target_refund_id") REFERENCES "refunds"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_requests" ADD CONSTRAINT "approval_requests_target_settlement_id_fk" FOREIGN KEY ("organization_id","target_settlement_id") REFERENCES "commission_settlements"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_requests" ADD CONSTRAINT "approval_requests_target_case_share_id_fk" FOREIGN KEY ("organization_id","target_case_share_id") REFERENCES "case_shares"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "approval_requests" ADD CONSTRAINT "approval_requests_target_access_exception_id_fk" FOREIGN KEY ("organization_id","target_access_exception_id") REFERENCES "access_exceptions"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "audit_events" ADD CONSTRAINT "audit_events_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "audit_events" ADD CONSTRAINT "audit_events_actor_id_fk" FOREIGN KEY ("organization_id","actor_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "care_milestones" ADD CONSTRAINT "care_milestones_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "care_milestones" ADD CONSTRAINT "care_milestones_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "care_plans" ADD CONSTRAINT "care_plans_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "care_plans" ADD CONSTRAINT "care_plans_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "care_plans" ADD CONSTRAINT "care_plans_author_id_fk" FOREIGN KEY ("organization_id","author_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "care_plans" ADD CONSTRAINT "care_plans_doctor_id_fk" FOREIGN KEY ("organization_id","doctor_id") REFERENCES "doctors"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_assignments" ADD CONSTRAINT "case_assignments_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_assignments" ADD CONSTRAINT "case_assignments_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_assignments" ADD CONSTRAINT "case_assignments_principal_id_fk" FOREIGN KEY ("organization_id","principal_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_assignments" ADD CONSTRAINT "case_assignments_assigned_by_id_fk" FOREIGN KEY ("organization_id","assigned_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_shares" ADD CONSTRAINT "case_shares_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_shares" ADD CONSTRAINT "case_shares_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_shares" ADD CONSTRAINT "case_shares_principal_id_fk" FOREIGN KEY ("organization_id","principal_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_shares" ADD CONSTRAINT "case_shares_partner_id_fk" FOREIGN KEY ("organization_id","partner_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_shares" ADD CONSTRAINT "case_shares_consent_id_fk" FOREIGN KEY ("organization_id","consent_id") REFERENCES "consents"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_shares" ADD CONSTRAINT "case_shares_granted_by_id_fk" FOREIGN KEY ("organization_id","granted_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_status_history" ADD CONSTRAINT "case_status_history_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_status_history" ADD CONSTRAINT "case_status_history_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "case_status_history" ADD CONSTRAINT "case_status_history_actor_id_fk" FOREIGN KEY ("organization_id","actor_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "cases" ADD CONSTRAINT "cases_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "cases" ADD CONSTRAINT "cases_patient_id_fk" FOREIGN KEY ("organization_id","patient_id") REFERENCES "patients"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "cases" ADD CONSTRAINT "cases_lead_id_fk" FOREIGN KEY ("organization_id","lead_id") REFERENCES "leads"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "cases" ADD CONSTRAINT "cases_treatment_id_fk" FOREIGN KEY ("organization_id","treatment_id") REFERENCES "treatments"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "cases" ADD CONSTRAINT "cases_primary_coordinator_id_fk" FOREIGN KEY ("organization_id","primary_coordinator_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "cases" ADD CONSTRAINT "cases_preferred_hospital_id_fk" FOREIGN KEY ("organization_id","preferred_hospital_id") REFERENCES "hospitals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "cases" ADD CONSTRAINT "cases_preferred_doctor_id_fk" FOREIGN KEY ("organization_id","preferred_doctor_id") REFERENCES "doctors"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "commission_settlements" ADD CONSTRAINT "commission_settlements_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "commission_settlements" ADD CONSTRAINT "commission_settlements_partner_id_fk" FOREIGN KEY ("organization_id","partner_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "commission_settlements" ADD CONSTRAINT "commission_settlements_approved_by_id_fk" FOREIGN KEY ("organization_id","approved_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "commissions" ADD CONSTRAINT "commissions_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "commissions" ADD CONSTRAINT "commissions_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "commissions" ADD CONSTRAINT "commissions_partner_id_fk" FOREIGN KEY ("organization_id","partner_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "commissions" ADD CONSTRAINT "commissions_contract_id_fk" FOREIGN KEY ("organization_id","contract_id") REFERENCES "partner_contracts"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "commissions" ADD CONSTRAINT "commissions_invoice_id_fk" FOREIGN KEY ("organization_id","invoice_id") REFERENCES "invoices"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "companions" ADD CONSTRAINT "companions_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "companions" ADD CONSTRAINT "companions_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "consents" ADD CONSTRAINT "consents_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "consents" ADD CONSTRAINT "consents_patient_id_fk" FOREIGN KEY ("organization_id","patient_id") REFERENCES "patients"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "consents" ADD CONSTRAINT "consents_recorded_by_id_fk" FOREIGN KEY ("organization_id","recorded_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "conversation_members" ADD CONSTRAINT "conversation_members_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "conversation_members" ADD CONSTRAINT "conversation_members_conversation_id_fk" FOREIGN KEY ("organization_id","conversation_id") REFERENCES "conversations"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "conversation_members" ADD CONSTRAINT "conversation_members_principal_id_fk" FOREIGN KEY ("organization_id","principal_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "conversations" ADD CONSTRAINT "conversations_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "conversations" ADD CONSTRAINT "conversations_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "conversations" ADD CONSTRAINT "conversations_lead_id_fk" FOREIGN KEY ("organization_id","lead_id") REFERENCES "leads"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "conversations" ADD CONSTRAINT "conversations_created_by_id_fk" FOREIGN KEY ("organization_id","created_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "doctors" ADD CONSTRAINT "doctors_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "doctors" ADD CONSTRAINT "doctors_hospital_id_fk" FOREIGN KEY ("organization_id","hospital_id") REFERENCES "hospitals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "doctors" ADD CONSTRAINT "doctors_specialty_id_fk" FOREIGN KEY ("organization_id","specialty_id") REFERENCES "specialties"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "document_grants" ADD CONSTRAINT "document_grants_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "document_grants" ADD CONSTRAINT "document_grants_document_id_fk" FOREIGN KEY ("organization_id","document_id") REFERENCES "documents"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "document_grants" ADD CONSTRAINT "document_grants_principal_id_fk" FOREIGN KEY ("organization_id","principal_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "document_grants" ADD CONSTRAINT "document_grants_partner_id_fk" FOREIGN KEY ("organization_id","partner_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "document_grants" ADD CONSTRAINT "document_grants_consent_id_fk" FOREIGN KEY ("organization_id","consent_id") REFERENCES "consents"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "document_grants" ADD CONSTRAINT "document_grants_granted_by_id_fk" FOREIGN KEY ("organization_id","granted_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "document_versions" ADD CONSTRAINT "document_versions_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "document_versions" ADD CONSTRAINT "document_versions_document_id_fk" FOREIGN KEY ("organization_id","document_id") REFERENCES "documents"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "document_versions" ADD CONSTRAINT "document_versions_uploaded_by_id_fk" FOREIGN KEY ("organization_id","uploaded_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "documents" ADD CONSTRAINT "documents_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "documents" ADD CONSTRAINT "documents_patient_id_fk" FOREIGN KEY ("organization_id","patient_id") REFERENCES "patients"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "documents" ADD CONSTRAINT "documents_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "documents" ADD CONSTRAINT "documents_uploaded_by_id_fk" FOREIGN KEY ("organization_id","uploaded_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "exchange_rates" ADD CONSTRAINT "exchange_rates_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "expenses" ADD CONSTRAINT "expenses_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "expenses" ADD CONSTRAINT "expenses_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "expenses" ADD CONSTRAINT "expenses_partner_id_fk" FOREIGN KEY ("organization_id","partner_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "export_jobs" ADD CONSTRAINT "export_jobs_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "export_jobs" ADD CONSTRAINT "export_jobs_requested_by_id_fk" FOREIGN KEY ("organization_id","requested_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "followups" ADD CONSTRAINT "followups_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "followups" ADD CONSTRAINT "followups_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "followups" ADD CONSTRAINT "followups_lead_id_fk" FOREIGN KEY ("organization_id","lead_id") REFERENCES "leads"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "followups" ADD CONSTRAINT "followups_assigned_to_id_fk" FOREIGN KEY ("organization_id","assigned_to_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "hospital_treatments" ADD CONSTRAINT "hospital_treatments_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "hospital_treatments" ADD CONSTRAINT "hospital_treatments_hospital_id_fk" FOREIGN KEY ("organization_id","hospital_id") REFERENCES "hospitals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "hospital_treatments" ADD CONSTRAINT "hospital_treatments_treatment_id_fk" FOREIGN KEY ("organization_id","treatment_id") REFERENCES "treatments"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "hospitals" ADD CONSTRAINT "hospitals_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "hospitals" ADD CONSTRAINT "hospitals_partner_id_fk" FOREIGN KEY ("organization_id","partner_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "hotel_bookings" ADD CONSTRAINT "hotel_bookings_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "hotel_bookings" ADD CONSTRAINT "hotel_bookings_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "hotel_bookings" ADD CONSTRAINT "hotel_bookings_provider_id_fk" FOREIGN KEY ("organization_id","provider_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "idempotency_keys" ADD CONSTRAINT "idempotency_keys_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "idempotency_keys" ADD CONSTRAINT "idempotency_keys_principal_id_fk" FOREIGN KEY ("organization_id","principal_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "incidents" ADD CONSTRAINT "incidents_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "incidents" ADD CONSTRAINT "incidents_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "incidents" ADD CONSTRAINT "incidents_reported_by_id_fk" FOREIGN KEY ("organization_id","reported_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "interpreters" ADD CONSTRAINT "interpreters_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "interpreters" ADD CONSTRAINT "interpreters_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "interpreters" ADD CONSTRAINT "interpreters_provider_id_fk" FOREIGN KEY ("organization_id","provider_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "invitation" ADD CONSTRAINT "invitation_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "invitation" ADD CONSTRAINT "invitation_inviter_id_user_id_fkey" FOREIGN KEY ("inviter_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "invoice_items" ADD CONSTRAINT "invoice_items_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "invoice_items" ADD CONSTRAINT "invoice_items_invoice_id_fk" FOREIGN KEY ("organization_id","invoice_id") REFERENCES "invoices"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "invoices" ADD CONSTRAINT "invoices_quote_id_fk" FOREIGN KEY ("organization_id","quote_id") REFERENCES "quotes"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "lead_activities" ADD CONSTRAINT "lead_activities_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "lead_activities" ADD CONSTRAINT "lead_activities_lead_id_fk" FOREIGN KEY ("organization_id","lead_id") REFERENCES "leads"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "lead_activities" ADD CONSTRAINT "lead_activities_actor_id_fk" FOREIGN KEY ("organization_id","actor_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "leads" ADD CONSTRAINT "leads_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "leads" ADD CONSTRAINT "lead_team_fk" FOREIGN KEY ("organization_id","assigned_team_id") REFERENCES "team"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "leads" ADD CONSTRAINT "leads_referral_partner_id_fk" FOREIGN KEY ("organization_id","referral_partner_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "leads" ADD CONSTRAINT "leads_assigned_to_id_fk" FOREIGN KEY ("organization_id","assigned_to_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "leads" ADD CONSTRAINT "leads_requested_treatment_id_fk" FOREIGN KEY ("organization_id","requested_treatment_id") REFERENCES "treatments"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "medical_reviews" ADD CONSTRAINT "medical_reviews_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "medical_reviews" ADD CONSTRAINT "medical_reviews_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "medical_reviews" ADD CONSTRAINT "medical_reviews_doctor_id_fk" FOREIGN KEY ("organization_id","doctor_id") REFERENCES "doctors"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "medical_reviews" ADD CONSTRAINT "medical_reviews_reviewer_id_fk" FOREIGN KEY ("organization_id","reviewer_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "member" ADD CONSTRAINT "member_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "member" ADD CONSTRAINT "member_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "message_attachments" ADD CONSTRAINT "message_attachments_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "message_attachments" ADD CONSTRAINT "message_attachments_message_id_fk" FOREIGN KEY ("organization_id","message_id") REFERENCES "messages"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "message_attachments" ADD CONSTRAINT "message_attachments_document_id_fk" FOREIGN KEY ("organization_id","document_id") REFERENCES "documents"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "messages" ADD CONSTRAINT "messages_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "messages" ADD CONSTRAINT "messages_conversation_id_fk" FOREIGN KEY ("organization_id","conversation_id") REFERENCES "conversations"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "messages" ADD CONSTRAINT "messages_sender_id_fk" FOREIGN KEY ("organization_id","sender_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_principal_id_fk" FOREIGN KEY ("organization_id","principal_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "organization_role" ADD CONSTRAINT "organization_role_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "outbox_events" ADD CONSTRAINT "outbox_events_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "partner_contracts" ADD CONSTRAINT "partner_contracts_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "partner_contracts" ADD CONSTRAINT "partner_contracts_partner_id_fk" FOREIGN KEY ("organization_id","partner_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "partner_members" ADD CONSTRAINT "partner_members_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "partner_members" ADD CONSTRAINT "partner_members_partner_id_fk" FOREIGN KEY ("organization_id","partner_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "partner_members" ADD CONSTRAINT "partner_members_principal_id_fk" FOREIGN KEY ("organization_id","principal_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "partners" ADD CONSTRAINT "partners_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "patient_identities" ADD CONSTRAINT "patient_identities_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "patient_identities" ADD CONSTRAINT "patient_identities_patient_id_fk" FOREIGN KEY ("organization_id","patient_id") REFERENCES "patients"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "patient_portal_links" ADD CONSTRAINT "patient_portal_links_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "patient_portal_links" ADD CONSTRAINT "patient_portal_links_patient_id_fk" FOREIGN KEY ("organization_id","patient_id") REFERENCES "patients"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "patient_portal_links" ADD CONSTRAINT "patient_portal_links_principal_id_fk" FOREIGN KEY ("organization_id","principal_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "patients" ADD CONSTRAINT "patients_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "patients" ADD CONSTRAINT "patients_lead_id_fk" FOREIGN KEY ("organization_id","lead_id") REFERENCES "leads"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "payment_allocations" ADD CONSTRAINT "payment_allocations_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "payment_allocations" ADD CONSTRAINT "payment_allocations_payment_id_fk" FOREIGN KEY ("organization_id","payment_id") REFERENCES "payments"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "payment_allocations" ADD CONSTRAINT "payment_allocations_invoice_id_fk" FOREIGN KEY ("organization_id","invoice_id") REFERENCES "invoices"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_recorded_by_id_fk" FOREIGN KEY ("organization_id","recorded_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "permissions" ADD CONSTRAINT "permissions_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "principals" ADD CONSTRAINT "principals_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "principals" ADD CONSTRAINT "principals_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "principals" ADD CONSTRAINT "principals_member_id_member_id_fkey" FOREIGN KEY ("member_id") REFERENCES "member"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "principals" ADD CONSTRAINT "principal_membership_fk" FOREIGN KEY ("organization_id","user_id","member_id") REFERENCES "member"("organization_id","user_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "quote_events" ADD CONSTRAINT "quote_events_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "quote_events" ADD CONSTRAINT "quote_events_quote_id_fk" FOREIGN KEY ("organization_id","quote_id") REFERENCES "quotes"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "quote_events" ADD CONSTRAINT "quote_events_actor_id_fk" FOREIGN KEY ("organization_id","actor_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "quote_items" ADD CONSTRAINT "quote_items_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "quote_items" ADD CONSTRAINT "quote_items_quote_id_fk" FOREIGN KEY ("organization_id","quote_id") REFERENCES "quotes"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "quote_items" ADD CONSTRAINT "quote_items_provider_id_fk" FOREIGN KEY ("organization_id","provider_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "quotes" ADD CONSTRAINT "quotes_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "quotes" ADD CONSTRAINT "quotes_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "quotes" ADD CONSTRAINT "quotes_hospital_id_fk" FOREIGN KEY ("organization_id","hospital_id") REFERENCES "hospitals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "quotes" ADD CONSTRAINT "quotes_created_by_id_fk" FOREIGN KEY ("organization_id","created_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "quotes" ADD CONSTRAINT "quotes_approved_by_id_fk" FOREIGN KEY ("organization_id","approved_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "refund_allocations" ADD CONSTRAINT "refund_allocations_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "refund_allocations" ADD CONSTRAINT "refund_allocations_refund_id_fk" FOREIGN KEY ("organization_id","refund_id") REFERENCES "refunds"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "refund_allocations" ADD CONSTRAINT "refund_allocations_payment_allocation_id_fk" FOREIGN KEY ("organization_id","payment_allocation_id") REFERENCES "payment_allocations"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "refunds" ADD CONSTRAINT "refunds_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "refunds" ADD CONSTRAINT "refunds_payment_id_fk" FOREIGN KEY ("organization_id","payment_id") REFERENCES "payments"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "refunds" ADD CONSTRAINT "refunds_requested_by_id_fk" FOREIGN KEY ("organization_id","requested_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "refunds" ADD CONSTRAINT "refunds_approved_by_id_fk" FOREIGN KEY ("organization_id","approved_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "role_assignments" ADD CONSTRAINT "role_assignments_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "role_assignments" ADD CONSTRAINT "assignment_dynamic_fk" FOREIGN KEY ("organization_id","dynamic_role_id") REFERENCES "organization_role"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "role_assignments" ADD CONSTRAINT "role_assignments_principal_id_fk" FOREIGN KEY ("organization_id","principal_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "role_assignments" ADD CONSTRAINT "role_assignments_role_id_fk" FOREIGN KEY ("organization_id","role_id") REFERENCES "roles"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "role_assignments" ADD CONSTRAINT "role_assignments_assigned_by_id_fk" FOREIGN KEY ("organization_id","assigned_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_role_id_fk" FOREIGN KEY ("organization_id","role_id") REFERENCES "roles"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_permission_id_fk" FOREIGN KEY ("organization_id","permission_id") REFERENCES "permissions"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "roles" ADD CONSTRAINT "roles_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "settlement_items" ADD CONSTRAINT "settlement_items_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "settlement_items" ADD CONSTRAINT "settlement_items_settlement_id_fk" FOREIGN KEY ("organization_id","settlement_id") REFERENCES "commission_settlements"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "settlement_items" ADD CONSTRAINT "settlement_items_commission_id_fk" FOREIGN KEY ("organization_id","commission_id") REFERENCES "commissions"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "specialties" ADD CONSTRAINT "specialties_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_lead_id_fk" FOREIGN KEY ("organization_id","lead_id") REFERENCES "leads"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_assigned_to_id_fk" FOREIGN KEY ("organization_id","assigned_to_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "tasks" ADD CONSTRAINT "tasks_created_by_id_fk" FOREIGN KEY ("organization_id","created_by_id") REFERENCES "principals"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "team" ADD CONSTRAINT "team_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "team_member" ADD CONSTRAINT "team_member_team_id_team_id_fkey" FOREIGN KEY ("team_id") REFERENCES "team"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "team_member" ADD CONSTRAINT "team_member_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "transfers" ADD CONSTRAINT "transfers_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "transfers" ADD CONSTRAINT "transfers_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "transfers" ADD CONSTRAINT "transfers_provider_id_fk" FOREIGN KEY ("organization_id","provider_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "travel_bookings" ADD CONSTRAINT "travel_bookings_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "travel_bookings" ADD CONSTRAINT "travel_bookings_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "travel_bookings" ADD CONSTRAINT "travel_bookings_provider_id_fk" FOREIGN KEY ("organization_id","provider_id") REFERENCES "partners"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "treatments" ADD CONSTRAINT "treatments_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "treatments" ADD CONSTRAINT "treatments_specialty_id_fk" FOREIGN KEY ("organization_id","specialty_id") REFERENCES "specialties"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "two_factor" ADD CONSTRAINT "two_factor_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "visas" ADD CONSTRAINT "visas_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "visas" ADD CONSTRAINT "visas_case_id_fk" FOREIGN KEY ("organization_id","case_id") REFERENCES "cases"("organization_id","id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "webhook_events" ADD CONSTRAINT "webhook_events_organization_id_organization_id_fkey" FOREIGN KEY ("organization_id") REFERENCES "organization"("id") ON DELETE RESTRICT;