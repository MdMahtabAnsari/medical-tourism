// Shared with the Next.js client. No server credentials or database imports.
import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements } from "better-auth/plugins/organization/access";

export const crmStatements = {
  "org_settings": [
    "read",
    "update"
  ],
  "principals": [
    "read",
    "invite",
    "suspend",
    "assign_role"
  ],
  "roles": [
    "read",
    "create",
    "grant_permission",
    "revoke_permission"
  ],
  "permissions": [
    "read"
  ],
  "partners": [
    "read",
    "create",
    "update"
  ],
  "hospitals": [
    "read",
    "create",
    "update"
  ],
  "specialties": [
    "read",
    "create",
    "update"
  ],
  "doctors": [
    "read",
    "create",
    "update"
  ],
  "treatments": [
    "read",
    "create",
    "update"
  ],
  "partner_contracts": [
    "read",
    "create",
    "update"
  ],
  "leads": [
    "read",
    "create",
    "update",
    "assign",
    "transition",
    "request_conversion"
  ],
  "lead_activities": [
    "read",
    "create"
  ],
  "patients": [
    "read",
    "update"
  ],
  "patient_portal_links": [
    "read",
    "create"
  ],
  "consents": [
    "read",
    "grant",
    "revoke",
    "create"
  ],
  "cases": [
    "read",
    "create",
    "update",
    "assign",
    "transition",
    "request_share"
  ],
  "case_shares": [
    "read",
    "revoke"
  ],
  "followups": [
    "read",
    "create",
    "update"
  ],
  "medical_reviews": [
    "read",
    "create",
    "update",
    "submit_review"
  ],
  "appointments": [
    "read",
    "create",
    "update",
    "transition"
  ],
  "documents": [
    "read",
    "upload",
    "complete_upload",
    "download"
  ],
  "document_grants": [
    "read",
    "revoke",
    "request_document_grant"
  ],
  "care_plans": [
    "read",
    "create",
    "update",
    "publish"
  ],
  "care_milestones": [
    "read",
    "create",
    "update"
  ],
  "quotes": [
    "read",
    "create",
    "update",
    "request_release",
    "revise",
    "accept",
    "decline"
  ],
  "invoices": [
    "read",
    "create",
    "issue",
    "void"
  ],
  "payments": [
    "read",
    "checkout",
    "record",
    "allocate"
  ],
  "refunds": [
    "read",
    "create"
  ],
  "commissions": [
    "read",
    "calculate"
  ],
  "commission_settlements": [
    "read",
    "create"
  ],
  "expenses": [
    "read",
    "create",
    "update"
  ],
  "exchange_rates": [
    "read",
    "create"
  ],
  "visas": [
    "read",
    "create",
    "update",
    "transition"
  ],
  "travel_bookings": [
    "read",
    "create",
    "update",
    "transition"
  ],
  "hotel_bookings": [
    "read",
    "create",
    "update",
    "transition"
  ],
  "transfers": [
    "read",
    "create",
    "update",
    "transition"
  ],
  "companions": [
    "read",
    "create",
    "update"
  ],
  "interpreters": [
    "read",
    "create",
    "update",
    "transition"
  ],
  "tasks": [
    "read",
    "create",
    "update",
    "complete"
  ],
  "conversations": [
    "read",
    "create"
  ],
  "messages": [
    "read",
    "send"
  ],
  "approval_requests": [
    "read",
    "decide",
    "request_provider",
    "request_access"
  ],
  "notifications": [
    "read",
    "mark_read"
  ],
  "audit_events": [
    "read"
  ],
  "access_logs": [
    "read"
  ],
  "incidents": [
    "read",
    "create",
    "update"
  ],
  "export_jobs": [
    "read",
    "create"
  ],
  "system": [
    "context",
    "overview"
  ]
} as const;
export const ac = createAccessControl({ ...defaultStatements, ...crmStatements } as const);
export const memberRoleByCode = {
  "OWNER": "owner",
  "ADMIN": "admin",
  "CRM_MANAGER": "crm_manager",
  "SALES_EXECUTIVE": "sales_executive",
  "COORDINATOR": "coordinator",
  "MEDICAL_REVIEWER": "medical_reviewer",
  "TRAVEL_COORDINATOR": "travel_coordinator",
  "FINANCE_OFFICER": "finance_officer",
  "FINANCE_MANAGER": "finance_manager",
  "PARTNER_MANAGER": "partner_manager",
  "PATIENT_SUPPORT": "patient_support",
  "COMPLIANCE_AUDITOR": "compliance_auditor",
  "HOSPITAL_PARTNER": "hospital_partner",
  "REFERRAL_PARTNER": "referral_partner",
  "PATIENT": "patient"
} as const;
export type RoleCode = keyof typeof memberRoleByCode;
export const grantsByRole = {
  "OWNER": {
    "org_settings": [
      "read",
      "update"
    ],
    "principals": [
      "read",
      "invite",
      "suspend",
      "assign_role"
    ],
    "roles": [
      "read",
      "create",
      "grant_permission",
      "revoke_permission"
    ],
    "permissions": [
      "read"
    ],
    "partners": [
      "read"
    ],
    "hospitals": [
      "read"
    ],
    "specialties": [
      "read"
    ],
    "doctors": [
      "read"
    ],
    "treatments": [
      "read"
    ],
    "partner_contracts": [
      "read"
    ],
    "leads": [
      "read",
      "create",
      "update"
    ],
    "lead_activities": [
      "read"
    ],
    "patients": [
      "read"
    ],
    "patient_portal_links": [
      "read",
      "create"
    ],
    "consents": [
      "read"
    ],
    "cases": [
      "read"
    ],
    "case_shares": [
      "read"
    ],
    "followups": [
      "read"
    ],
    "appointments": [
      "read"
    ],
    "documents": [
      "read"
    ],
    "care_milestones": [
      "read"
    ],
    "quotes": [
      "read"
    ],
    "invoices": [
      "read"
    ],
    "payments": [
      "read"
    ],
    "refunds": [
      "read"
    ],
    "commissions": [
      "read"
    ],
    "commission_settlements": [
      "read"
    ],
    "expenses": [
      "read"
    ],
    "exchange_rates": [
      "read"
    ],
    "visas": [
      "read"
    ],
    "travel_bookings": [
      "read"
    ],
    "hotel_bookings": [
      "read"
    ],
    "transfers": [
      "read"
    ],
    "companions": [
      "read"
    ],
    "interpreters": [
      "read"
    ],
    "tasks": [
      "read"
    ],
    "conversations": [
      "read"
    ],
    "messages": [
      "read"
    ],
    "approval_requests": [
      "read",
      "decide"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "audit_events": [
      "read"
    ],
    "access_logs": [
      "read"
    ],
    "incidents": [
      "read",
      "create",
      "update"
    ],
    "export_jobs": [
      "read",
      "create"
    ],
    "system": [
      "context",
      "overview"
    ]
  },
  "ADMIN": {
    "org_settings": [
      "read",
      "update"
    ],
    "principals": [
      "read",
      "invite",
      "suspend",
      "assign_role"
    ],
    "roles": [
      "read"
    ],
    "permissions": [
      "read"
    ],
    "patient_portal_links": [
      "read",
      "create"
    ],
    "approval_requests": [
      "read",
      "request_access"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "audit_events": [
      "read"
    ],
    "system": [
      "context"
    ]
  },
  "CRM_MANAGER": {
    "partners": [
      "read"
    ],
    "hospitals": [
      "read"
    ],
    "specialties": [
      "read"
    ],
    "doctors": [
      "read"
    ],
    "treatments": [
      "read"
    ],
    "leads": [
      "read",
      "create",
      "update",
      "assign",
      "transition"
    ],
    "lead_activities": [
      "read",
      "create"
    ],
    "patients": [
      "read",
      "update"
    ],
    "cases": [
      "read",
      "create",
      "update",
      "assign",
      "transition"
    ],
    "case_shares": [
      "read",
      "revoke"
    ],
    "appointments": [
      "read"
    ],
    "documents": [
      "read"
    ],
    "document_grants": [
      "read",
      "revoke"
    ],
    "care_milestones": [
      "read"
    ],
    "quotes": [
      "read",
      "create",
      "update",
      "revise"
    ],
    "tasks": [
      "read",
      "create",
      "update",
      "complete"
    ],
    "conversations": [
      "read",
      "create"
    ],
    "messages": [
      "read",
      "send"
    ],
    "approval_requests": [
      "read",
      "decide",
      "request_access"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "export_jobs": [
      "read",
      "create"
    ],
    "system": [
      "context",
      "overview"
    ]
  },
  "SALES_EXECUTIVE": {
    "hospitals": [
      "read"
    ],
    "specialties": [
      "read"
    ],
    "doctors": [
      "read"
    ],
    "treatments": [
      "read"
    ],
    "leads": [
      "read",
      "create",
      "update",
      "transition",
      "request_conversion"
    ],
    "lead_activities": [
      "read",
      "create"
    ],
    "tasks": [
      "read",
      "create",
      "update",
      "complete"
    ],
    "approval_requests": [
      "read"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "system": [
      "context"
    ]
  },
  "COORDINATOR": {
    "hospitals": [
      "read"
    ],
    "specialties": [
      "read"
    ],
    "doctors": [
      "read"
    ],
    "treatments": [
      "read"
    ],
    "patients": [
      "read",
      "update"
    ],
    "consents": [
      "read",
      "grant",
      "revoke",
      "create"
    ],
    "cases": [
      "read",
      "create",
      "update",
      "transition",
      "request_share"
    ],
    "case_shares": [
      "read",
      "revoke"
    ],
    "followups": [
      "read",
      "create",
      "update"
    ],
    "appointments": [
      "read",
      "create",
      "update",
      "transition"
    ],
    "documents": [
      "read",
      "upload",
      "complete_upload",
      "download"
    ],
    "document_grants": [
      "read",
      "revoke",
      "request_document_grant"
    ],
    "care_plans": [
      "read",
      "create",
      "update",
      "publish"
    ],
    "care_milestones": [
      "read",
      "create",
      "update"
    ],
    "quotes": [
      "read",
      "create",
      "update",
      "request_release",
      "revise"
    ],
    "invoices": [
      "read"
    ],
    "visas": [
      "read"
    ],
    "travel_bookings": [
      "read"
    ],
    "hotel_bookings": [
      "read"
    ],
    "transfers": [
      "read"
    ],
    "companions": [
      "read"
    ],
    "interpreters": [
      "read"
    ],
    "tasks": [
      "read",
      "create",
      "update",
      "complete"
    ],
    "conversations": [
      "read",
      "create"
    ],
    "messages": [
      "read",
      "send"
    ],
    "approval_requests": [
      "read",
      "request_access"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "system": [
      "context"
    ]
  },
  "MEDICAL_REVIEWER": {
    "hospitals": [
      "read"
    ],
    "specialties": [
      "read"
    ],
    "doctors": [
      "read"
    ],
    "treatments": [
      "read"
    ],
    "patients": [
      "read"
    ],
    "consents": [
      "read"
    ],
    "cases": [
      "read",
      "request_share"
    ],
    "case_shares": [
      "read"
    ],
    "followups": [
      "read"
    ],
    "medical_reviews": [
      "read",
      "create",
      "update",
      "submit_review"
    ],
    "appointments": [
      "read"
    ],
    "documents": [
      "read",
      "upload",
      "complete_upload",
      "download"
    ],
    "document_grants": [
      "read",
      "request_document_grant"
    ],
    "care_plans": [
      "read",
      "create",
      "update",
      "publish"
    ],
    "tasks": [
      "read",
      "create",
      "update",
      "complete"
    ],
    "approval_requests": [
      "read"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "system": [
      "context"
    ]
  },
  "TRAVEL_COORDINATOR": {
    "patients": [
      "read"
    ],
    "cases": [
      "read",
      "request_share"
    ],
    "appointments": [
      "read"
    ],
    "documents": [
      "read",
      "download"
    ],
    "visas": [
      "read",
      "create",
      "update",
      "transition"
    ],
    "travel_bookings": [
      "read",
      "create",
      "update",
      "transition"
    ],
    "hotel_bookings": [
      "read",
      "create",
      "update",
      "transition"
    ],
    "transfers": [
      "read",
      "create",
      "update",
      "transition"
    ],
    "companions": [
      "read",
      "create",
      "update"
    ],
    "interpreters": [
      "read",
      "create",
      "update",
      "transition"
    ],
    "tasks": [
      "read",
      "create",
      "update",
      "complete"
    ],
    "approval_requests": [
      "read"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "system": [
      "context"
    ]
  },
  "FINANCE_OFFICER": {
    "patients": [
      "read"
    ],
    "quotes": [
      "read"
    ],
    "invoices": [
      "read",
      "create",
      "issue",
      "void"
    ],
    "payments": [
      "read",
      "record",
      "allocate"
    ],
    "refunds": [
      "read",
      "create"
    ],
    "commissions": [
      "read",
      "calculate"
    ],
    "commission_settlements": [
      "read",
      "create"
    ],
    "expenses": [
      "read",
      "create",
      "update"
    ],
    "exchange_rates": [
      "read"
    ],
    "tasks": [
      "read",
      "create",
      "update",
      "complete"
    ],
    "approval_requests": [
      "read"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "export_jobs": [
      "read",
      "create"
    ],
    "system": [
      "context",
      "overview"
    ]
  },
  "FINANCE_MANAGER": {
    "partner_contracts": [
      "read"
    ],
    "patients": [
      "read"
    ],
    "quotes": [
      "read"
    ],
    "invoices": [
      "read"
    ],
    "payments": [
      "read"
    ],
    "refunds": [
      "read"
    ],
    "commissions": [
      "read"
    ],
    "commission_settlements": [
      "read"
    ],
    "expenses": [
      "read"
    ],
    "exchange_rates": [
      "read",
      "create"
    ],
    "tasks": [
      "read"
    ],
    "approval_requests": [
      "read",
      "decide",
      "request_access"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "export_jobs": [
      "read",
      "create"
    ],
    "system": [
      "context",
      "overview"
    ]
  },
  "PARTNER_MANAGER": {
    "partners": [
      "read",
      "create",
      "update"
    ],
    "hospitals": [
      "read",
      "create",
      "update"
    ],
    "specialties": [
      "read",
      "create",
      "update"
    ],
    "doctors": [
      "read",
      "create",
      "update"
    ],
    "treatments": [
      "read",
      "create",
      "update"
    ],
    "partner_contracts": [
      "read",
      "create",
      "update"
    ],
    "commissions": [
      "read"
    ],
    "tasks": [
      "read",
      "create",
      "update",
      "complete"
    ],
    "approval_requests": [
      "read",
      "request_provider"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "system": [
      "context"
    ]
  },
  "PATIENT_SUPPORT": {
    "patients": [
      "read"
    ],
    "cases": [
      "read",
      "request_share"
    ],
    "followups": [
      "read",
      "create",
      "update"
    ],
    "appointments": [
      "read"
    ],
    "care_milestones": [
      "read"
    ],
    "tasks": [
      "read",
      "create",
      "update",
      "complete"
    ],
    "conversations": [
      "read",
      "create"
    ],
    "messages": [
      "read",
      "send"
    ],
    "approval_requests": [
      "read"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "system": [
      "context"
    ]
  },
  "COMPLIANCE_AUDITOR": {
    "principals": [
      "read"
    ],
    "roles": [
      "read"
    ],
    "permissions": [
      "read"
    ],
    "consents": [
      "read"
    ],
    "case_shares": [
      "read"
    ],
    "documents": [
      "read"
    ],
    "document_grants": [
      "read"
    ],
    "approval_requests": [
      "read"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "audit_events": [
      "read"
    ],
    "access_logs": [
      "read"
    ],
    "incidents": [
      "read"
    ],
    "export_jobs": [
      "read",
      "create"
    ],
    "system": [
      "context"
    ]
  },
  "HOSPITAL_PARTNER": {
    "patients": [
      "read"
    ],
    "cases": [
      "read",
      "request_share"
    ],
    "medical_reviews": [
      "read",
      "submit_review"
    ],
    "appointments": [
      "read",
      "transition"
    ],
    "documents": [
      "read",
      "download"
    ],
    "care_plans": [
      "read"
    ],
    "quotes": [
      "read",
      "create",
      "update",
      "request_release"
    ],
    "approval_requests": [
      "read"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "system": [
      "context"
    ]
  },
  "REFERRAL_PARTNER": {
    "leads": [
      "read",
      "create"
    ],
    "commissions": [
      "read"
    ],
    "commission_settlements": [
      "read"
    ],
    "approval_requests": [
      "read"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "system": [
      "context"
    ]
  },
  "PATIENT": {
    "patients": [
      "read"
    ],
    "consents": [
      "read",
      "grant",
      "revoke",
      "create"
    ],
    "cases": [
      "read"
    ],
    "followups": [
      "read"
    ],
    "appointments": [
      "read"
    ],
    "documents": [
      "read",
      "upload",
      "complete_upload",
      "download"
    ],
    "care_plans": [
      "read"
    ],
    "care_milestones": [
      "read"
    ],
    "quotes": [
      "read",
      "accept",
      "decline"
    ],
    "invoices": [
      "read"
    ],
    "payments": [
      "read",
      "checkout"
    ],
    "refunds": [
      "read"
    ],
    "visas": [
      "read"
    ],
    "travel_bookings": [
      "read"
    ],
    "hotel_bookings": [
      "read"
    ],
    "transfers": [
      "read"
    ],
    "companions": [
      "read"
    ],
    "interpreters": [
      "read"
    ],
    "conversations": [
      "read",
      "create"
    ],
    "messages": [
      "read",
      "send"
    ],
    "notifications": [
      "read",
      "mark_read"
    ],
    "system": [
      "context"
    ]
  }
} as const;

// Native team membership needs member.update/delete. Block direct member management in the hook.
// Use audited server-side provisioning. Unknown or unprovisioned members get no CRM permissions.
export const organizationRoles = {
  member: ac.newRole({}),
  owner: ac.newRole({...grantsByRole.OWNER, ac:defaultStatements.ac,team:defaultStatements.team,member:["update","delete"]}),
  admin: ac.newRole(grantsByRole.ADMIN),
  crm_manager: ac.newRole(grantsByRole.CRM_MANAGER),
  sales_executive: ac.newRole(grantsByRole.SALES_EXECUTIVE),
  coordinator: ac.newRole(grantsByRole.COORDINATOR),
  medical_reviewer: ac.newRole(grantsByRole.MEDICAL_REVIEWER),
  travel_coordinator: ac.newRole(grantsByRole.TRAVEL_COORDINATOR),
  finance_officer: ac.newRole(grantsByRole.FINANCE_OFFICER),
  finance_manager: ac.newRole(grantsByRole.FINANCE_MANAGER),
  partner_manager: ac.newRole(grantsByRole.PARTNER_MANAGER),
  patient_support: ac.newRole(grantsByRole.PATIENT_SUPPORT),
  compliance_auditor: ac.newRole(grantsByRole.COMPLIANCE_AUDITOR),
  hospital_partner: ac.newRole(grantsByRole.HOSPITAL_PARTNER),
  referral_partner: ac.newRole(grantsByRole.REFERRAL_PARTNER),
  patient: ac.newRole(grantsByRole.PATIENT),
};

export function hasMatchingGrant(memberRole: string, code: string, permission: string): code is RoleCode {
  if (!Object.hasOwn(memberRoleByCode, code)) return false;
  const key = code as RoleCode;
  if (!memberRole.split(",").map(s => s.trim()).includes(memberRoleByCode[key])) return false;
  const parts = permission.split(".");
  if (parts.length !== 2) return false;
  const [resource, action] = parts;
  const allowed: Record<string, readonly string[]> = grantsByRole[key];
  return Object.hasOwn(allowed, resource) && allowed[resource].includes(action);
}

export function matchesKind(kind: string, role: string) {
  switch (role) {
    case "PATIENT": return kind === "PATIENT";
    case "HOSPITAL_PARTNER": return kind === "HOSPITAL";
    case "REFERRAL_PARTNER": return kind === "REFERRAL";
    default: return kind === "STAFF";
  }
}

// A dynamic role narrows an approved staff template. Fail closed on missing or invalid bindings.
export function allowsBoundGrant(memberRole:string, template:string, permission:string,
 binding:string|null, name:string|null, json:string|null) {
 if (!binding) return hasMatchingGrant(memberRole,template,permission);
 if (!name || !json || !memberRole.split(",").map(x=>x.trim()).includes(name)
   || Object.hasOwn(organizationRoles,name) || !Object.hasOwn(memberRoleByCode,template)
   || ["OWNER","ADMIN","PATIENT","HOSPITAL_PARTNER","REFERRAL_PARTNER"].includes(template)) return false;
 if (!hasMatchingGrant(memberRoleByCode[template as RoleCode],template,permission)) return false;
 try {
   const map=JSON.parse(json), [resource, action]=permission.split(".");
   return !!map && Object.hasOwn(map,resource) && Array.isArray(map[resource]) && map[resource].includes(action);
 } catch {return false}
}
