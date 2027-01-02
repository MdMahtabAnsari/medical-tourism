# Implementation rules, response projections and production tests

## Authorization model
Determine tenant from request selection + verified Better Auth session + active organization membership. Resolve active principal, roles, permissions, expiry and delegation. Every resource action then evaluates record scope and explicit field policy. ORGANIZATION is not permission to see all sensitive fields; TEAM means department assignments; ASSIGNED means lead owner or active case assignment; PARTNER requires active partner membership and relevant case/share; SHARED means unexpired consent-backed explicit grant; SELF means patient portal linkage or recipient; METADATA means redacted projection only. Role grants may overlap: evaluate row predicate and field projection together, not the broadest scope plus the most sensitive fields. Exceptions must be independently approved and expire. Default deny.

## Role projections
Owner: aggregate + CRM oversight, financial summaries, team/audit; no automatic clinical download or payment execution.
Admin: organization staff/roles/security settings and audit metadata; no patient, case or billing details.
CRM manager: full operational lead/case/quote fields, not passport ciphertext, clinical contents or bank/payment provider IDs; approvals for lead, quote, case share.
Sales executive: own assigned lead contact + intake, followups, tasks; no patient file/finance.
Coordinator: assigned patient contact, case, appointments, consent, estimates, document metadata and authorized download; no payment write or clinical diagnosis.
Medical reviewer: shared consented case minimum necessary clinical content; qualified provider owns medical decisions; no passport/payment fields.
Travel coordinator: assigned itinerary and identity/visa minimum required fields; no clinical report or invoice amounts.
Finance officer: invoices/receipts/commissions, billing identity projection only; no clinical documents; cannot approve own refund.
Finance manager: financial report and approval only; cannot enter receipts or pay settlements.
Partner manager: provider directory/contracts and partner aggregate commissions, no patient contact or settlement execution.
Patient support: assigned non-clinical patient contact, tasks and messages only; no detailed finance or diagnosis.
Compliance auditor: immutable metadata of approvals, access, consent and role records, no clinical file or full financial contents.
Hospital partner: scoped accepted case share and granted documents; provider-side estimate, appointment response; no internal margins.
Referral partner: own referral progress and commission summary; contact details suppressed after submit, no patient file.
Patient: own profile/case and shared patient content; own released quotes/invoices/receipts, never partner rates/commissions or staff notes.

## Important transactions
Lead conversion: lock qualified lead and pending approval, verify approver role and maker != checker, confirm consent and dedupe identity, allocate case and patient numbers, create patient/case/assignment, update lead and approval, append history + outbox. Unique lead->patient prevents duplicate conversion. Example provided; extend as noted.
Quote release: verify submitted revision + totals, validity, provider review and role; lock quote and approval, freeze line items; send via outbox. Acceptance: verify patient portal linkage, SENT state and validity; accept one revision, expire competing revisions in transaction; log evidence. Invoice issued from accepted quote snapshot only; no generic PUT of total.
Payment: verify provider signature, route tenant by provider account, persist unique provider/externalEventId; process durable outbox event retry safely. Lock captured payment and invoice; verify same case/currency; allocations <= captured amount and outstanding total. Refund approval creates approval decision only; separate authorized worker executes idempotent gateway refund and records success/reversal. Never refund more than captured minus succeeded/pending refunds. Commission approval locks all chosen accruals and contract snapshot. Settlement worker executes separate controlled payment and marks paid only after reconciliation.
Provider activation: requested by partner manager, owner approves verified evidence; check agreement expiry, credentials and explicit status transition. Share: verify consent of correct patient, PENDING caseShare, recipient organization and allowed fields; once approved activate until expires. Document grant additionally validates classification + current scan status. Revocation invalidates active sessions and short-lived object grants with event-driven checks.
Case transitions: ENQUIRY → MEDICAL_REVIEW → QUOTATIONS → BOOKING → PRE_TRAVEL → IN_TREATMENT → RECOVERY → POST_CARE → COMPLETED. ON_HOLD/CANCELLED require reason and authorized transition. Each stage predicate is business/coordination status, never automated clinical recommendations. Use optimistic version and append history; server determines transitions.
Approval rows have exactly one typed FK. Service verifies approval type matches that FK, assignedRoleId matches the decision-maker, target state/version, request is not expired, requester != approver. Separate execution for high-risk actions.
Audit/log: append-only database privileges for normal application user, no UPDATE/DELETE permission on auditEvents, accessLogs, status histories, decisions. Include safe metadata, request correlation ID and outcome, not sensitive message body. Immutable storage/retention by approved policy.
Outbox: row locks SKIP LOCKED, exponential retry, provider idempotency keys, dead-letter queue, scrub payloads; transaction includes outbox record. Idempotency keys hashed, scoped principal/operation, request hash prevents reused key with changed body. Unique gateway external references; dedupe upstream before processing.

## Constraints that are deliberately cross-row/service-level
Composite FK handles tenant, not same-case linkage across patient/doc/case, doctor/hospital, quote/case/invoice, allocation/currency, role/member mapping, document consent or payment amounts. Add business invariants in transaction with row locks; test race conditions. Approval type match, temporal policies, state transitions, sums and quote revision immutability are service enforced. SQL check nullable values follow PostgreSQL three-valued logic; DTOs enforce required values conditional on state. Add database constraints/triggers if these invariants must be guaranteed for all DB writers. Member FK is generated auth table; ensure membership's same org and user in service. No production RLS, DDL migration, or audit DB privileges are pre-applied. Configure these separately.
Policies in role-policy.json are starting defaults; fieldPolicy column is supported but serializer rules must be coded per resource. Do not let null fieldPolicy mean unrestricted. API read list/detail and specialized mutations use separate permissions. Every confidential mutation uses idempotency and audit; exports are queued and redacted with expiration.

## Verification checklist
- Fresh migration successful against pinned Drizzle RC and exact Better Auth generator; migration reviewed, auth signup/invite/login/MFA/password reset verified.
- Boot Node NestJS and browser cookie auth; same-origin proxy, Origin/CSRF protection, trusted headers, secure cookies. Reject stale session, suspended principal, inactive membership, wrong org, expired role.
- Test 15 roles for route allow/deny + row scope + field redaction + record existence concealment. Test direct object ID, cross-org FK, malformed org/role, revoked case share, PHI in list/export, UUID guessing.
- Concurrent lead convert/quote accept, only one approval; same version conflicts; duplicate webhook, concurrent allocations, wrong currency/same-case checks; refund/commission replay; retry and failure recovery.
- Malware upload, MIME spoof/size abuse, denied direct object key, expired URL, revoke permission mid-session; audit sensitive download, storage encryption and backup restore.
- Review legal/privacy, medical referral and payment handling obligations in each relevant jurisdiction with experts. Prototype does not establish regulatory compliance.
