export const roleNames = {
  "OWNER": "Owner",
  "ADMIN": "Admin",
  "CRM_MANAGER": "CRM manager",
  "SALES_EXECUTIVE": "Sales executive",
  "COORDINATOR": "Coordinator",
  "MEDICAL_REVIEWER": "Medical reviewer",
  "TRAVEL_COORDINATOR": "Travel coordinator",
  "FINANCE_OFFICER": "Finance",
  "FINANCE_MANAGER": "Finance manager",
  "PARTNER_MANAGER": "Partner manager",
  "PATIENT_SUPPORT": "Patient support",
  "COMPLIANCE_AUDITOR": "Compliance auditor",
  "HOSPITAL_PARTNER": "Hospital partner",
  "REFERRAL_PARTNER": "Referral partner",
  "PATIENT": "Patient"
} as const;
export const policy = [
  {
    "role": "OWNER",
    "permission": "org_settings.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "org_settings.read",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "org_settings.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "org_settings.update",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "departments.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "departments.read",
    "scope": "METADATA"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "departments.read",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "departments.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "departments.create",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "departments.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "departments.update",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "principals.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "principals.read",
    "scope": "METADATA"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "principals.read",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "principals.invite",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "principals.invite",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "principals.suspend",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "principals.suspend",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "principals.assign_role",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "principals.assign_role",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "roles.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "roles.read",
    "scope": "METADATA"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "roles.read",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "permissions.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "permissions.read",
    "scope": "METADATA"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "permissions.read",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "roles.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "roles.grant_permission",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "roles.revoke_permission",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "partners.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "partners.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "partners.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "partners.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "partners.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "hospitals.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "hospitals.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "hospitals.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "hospitals.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "hospitals.read",
    "scope": "SHARED"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "hospitals.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "hospitals.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "hospitals.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "specialties.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "specialties.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "specialties.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "specialties.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "specialties.read",
    "scope": "SHARED"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "specialties.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "specialties.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "specialties.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "doctors.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "doctors.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "doctors.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "doctors.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "doctors.read",
    "scope": "SHARED"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "doctors.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "doctors.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "doctors.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "treatments.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "treatments.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "treatments.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "treatments.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "treatments.read",
    "scope": "SHARED"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "treatments.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "treatments.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "treatments.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "partner_contracts.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "partner_contracts.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "partner_contracts.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "partner_contracts.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "partner_contracts.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "leads.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "leads.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "leads.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "REFERRAL_PARTNER",
    "permission": "leads.read",
    "scope": "PARTNER"
  },
  {
    "role": "OWNER",
    "permission": "leads.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "leads.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "leads.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "REFERRAL_PARTNER",
    "permission": "leads.create",
    "scope": "PARTNER"
  },
  {
    "role": "OWNER",
    "permission": "leads.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "leads.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "leads.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "leads.assign",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "leads.transition",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "leads.transition",
    "scope": "ASSIGNED"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "leads.request_conversion",
    "scope": "ASSIGNED"
  },
  {
    "role": "OWNER",
    "permission": "lead_activities.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "lead_activities.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "lead_activities.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "lead_activities.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "lead_activities.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "OWNER",
    "permission": "patients.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "patients.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "patients.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "patients.read",
    "scope": "SHARED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "patients.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "patients.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "patients.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "patients.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "patients.read",
    "scope": "PARTNER"
  },
  {
    "role": "PATIENT",
    "permission": "patients.read",
    "scope": "SELF"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "patients.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "patients.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "OWNER",
    "permission": "patient_portal_links.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "patient_portal_links.read",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "patient_portal_links.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "patient_portal_links.create",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "consents.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "consents.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "consents.read",
    "scope": "SHARED"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "consents.read",
    "scope": "METADATA"
  },
  {
    "role": "PATIENT",
    "permission": "consents.read",
    "scope": "SELF"
  },
  {
    "role": "COORDINATOR",
    "permission": "consents.grant",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "consents.grant",
    "scope": "SELF"
  },
  {
    "role": "COORDINATOR",
    "permission": "consents.revoke",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "consents.revoke",
    "scope": "SELF"
  },
  {
    "role": "COORDINATOR",
    "permission": "consents.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "consents.create",
    "scope": "SELF"
  },
  {
    "role": "OWNER",
    "permission": "cases.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "cases.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "cases.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "cases.read",
    "scope": "SHARED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "cases.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "cases.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "cases.read",
    "scope": "PARTNER"
  },
  {
    "role": "PATIENT",
    "permission": "cases.read",
    "scope": "SELF"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "cases.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "cases.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "cases.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "cases.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "cases.assign",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "cases.transition",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "cases.transition",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "cases.request_share",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "cases.request_share",
    "scope": "SHARED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "cases.request_share",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "cases.request_share",
    "scope": "ASSIGNED"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "cases.request_share",
    "scope": "PARTNER"
  },
  {
    "role": "OWNER",
    "permission": "case_shares.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "case_shares.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "case_shares.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "case_shares.read",
    "scope": "SHARED"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "case_shares.read",
    "scope": "METADATA"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "case_shares.revoke",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "case_shares.revoke",
    "scope": "ASSIGNED"
  },
  {
    "role": "OWNER",
    "permission": "followups.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "followups.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "followups.read",
    "scope": "SHARED"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "followups.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "followups.read",
    "scope": "SELF"
  },
  {
    "role": "COORDINATOR",
    "permission": "followups.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "followups.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "followups.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "followups.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "medical_reviews.read",
    "scope": "SHARED"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "medical_reviews.read",
    "scope": "PARTNER"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "medical_reviews.create",
    "scope": "SHARED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "medical_reviews.update",
    "scope": "SHARED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "medical_reviews.submit_review",
    "scope": "SHARED"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "medical_reviews.submit_review",
    "scope": "PARTNER"
  },
  {
    "role": "OWNER",
    "permission": "appointments.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "appointments.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "appointments.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "appointments.read",
    "scope": "SHARED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "appointments.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "appointments.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "appointments.read",
    "scope": "PARTNER"
  },
  {
    "role": "PATIENT",
    "permission": "appointments.read",
    "scope": "SELF"
  },
  {
    "role": "COORDINATOR",
    "permission": "appointments.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "appointments.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "appointments.transition",
    "scope": "ASSIGNED"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "appointments.transition",
    "scope": "PARTNER"
  },
  {
    "role": "OWNER",
    "permission": "documents.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "documents.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "documents.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "documents.read",
    "scope": "SHARED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "documents.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "documents.read",
    "scope": "METADATA"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "documents.read",
    "scope": "PARTNER"
  },
  {
    "role": "PATIENT",
    "permission": "documents.read",
    "scope": "SELF"
  },
  {
    "role": "COORDINATOR",
    "permission": "documents.upload",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "documents.upload",
    "scope": "SHARED"
  },
  {
    "role": "PATIENT",
    "permission": "documents.upload",
    "scope": "SELF"
  },
  {
    "role": "COORDINATOR",
    "permission": "documents.complete_upload",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "documents.complete_upload",
    "scope": "SHARED"
  },
  {
    "role": "PATIENT",
    "permission": "documents.complete_upload",
    "scope": "SELF"
  },
  {
    "role": "COORDINATOR",
    "permission": "documents.download",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "documents.download",
    "scope": "SHARED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "documents.download",
    "scope": "ASSIGNED"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "documents.download",
    "scope": "PARTNER"
  },
  {
    "role": "PATIENT",
    "permission": "documents.download",
    "scope": "SELF"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "document_grants.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "document_grants.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "document_grants.read",
    "scope": "SHARED"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "document_grants.read",
    "scope": "METADATA"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "document_grants.revoke",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "document_grants.revoke",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "care_plans.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "care_plans.read",
    "scope": "SHARED"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "care_plans.read",
    "scope": "PARTNER"
  },
  {
    "role": "PATIENT",
    "permission": "care_plans.read",
    "scope": "SELF"
  },
  {
    "role": "COORDINATOR",
    "permission": "care_plans.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "care_plans.create",
    "scope": "SHARED"
  },
  {
    "role": "COORDINATOR",
    "permission": "care_plans.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "care_plans.update",
    "scope": "SHARED"
  },
  {
    "role": "COORDINATOR",
    "permission": "care_plans.publish",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "care_plans.publish",
    "scope": "SHARED"
  },
  {
    "role": "OWNER",
    "permission": "care_milestones.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "care_milestones.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "care_milestones.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "care_milestones.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "care_milestones.read",
    "scope": "SELF"
  },
  {
    "role": "COORDINATOR",
    "permission": "care_milestones.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "care_milestones.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "OWNER",
    "permission": "quotes.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "quotes.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "quotes.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "quotes.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "quotes.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "quotes.read",
    "scope": "PARTNER"
  },
  {
    "role": "PATIENT",
    "permission": "quotes.read",
    "scope": "SELF"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "quotes.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "quotes.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "quotes.create",
    "scope": "PARTNER"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "quotes.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "quotes.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "quotes.update",
    "scope": "PARTNER"
  },
  {
    "role": "COORDINATOR",
    "permission": "quotes.request_release",
    "scope": "ASSIGNED"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "quotes.request_release",
    "scope": "PARTNER"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "quotes.revise",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "quotes.revise",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "quotes.accept",
    "scope": "SELF"
  },
  {
    "role": "PATIENT",
    "permission": "quotes.decline",
    "scope": "SELF"
  },
  {
    "role": "OWNER",
    "permission": "invoices.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "invoices.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "invoices.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "invoices.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PATIENT",
    "permission": "invoices.read",
    "scope": "SELF"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "invoices.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "invoices.issue",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "invoices.void",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "payments.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "payments.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "payments.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PATIENT",
    "permission": "payments.read",
    "scope": "SELF"
  },
  {
    "role": "PATIENT",
    "permission": "payments.checkout",
    "scope": "SELF"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "payments.record",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "payments.allocate",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "refunds.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "refunds.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "refunds.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PATIENT",
    "permission": "refunds.read",
    "scope": "SELF"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "refunds.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "commissions.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "commissions.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "commissions.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "commissions.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "REFERRAL_PARTNER",
    "permission": "commissions.read",
    "scope": "PARTNER"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "commissions.calculate",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "commission_settlements.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "commission_settlements.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "commission_settlements.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "REFERRAL_PARTNER",
    "permission": "commission_settlements.read",
    "scope": "PARTNER"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "commission_settlements.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "expenses.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "expenses.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "expenses.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "expenses.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "expenses.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "exchange_rates.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "exchange_rates.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "exchange_rates.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "exchange_rates.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "visas.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "visas.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "visas.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "visas.read",
    "scope": "SELF"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "visas.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "visas.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "visas.transition",
    "scope": "ASSIGNED"
  },
  {
    "role": "OWNER",
    "permission": "travel_bookings.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "travel_bookings.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "travel_bookings.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "travel_bookings.read",
    "scope": "SELF"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "travel_bookings.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "travel_bookings.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "travel_bookings.transition",
    "scope": "ASSIGNED"
  },
  {
    "role": "OWNER",
    "permission": "hotel_bookings.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "hotel_bookings.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "hotel_bookings.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "hotel_bookings.read",
    "scope": "SELF"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "hotel_bookings.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "hotel_bookings.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "hotel_bookings.transition",
    "scope": "ASSIGNED"
  },
  {
    "role": "OWNER",
    "permission": "transfers.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "transfers.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "transfers.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "transfers.read",
    "scope": "SELF"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "transfers.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "transfers.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "transfers.transition",
    "scope": "ASSIGNED"
  },
  {
    "role": "OWNER",
    "permission": "companions.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "companions.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "companions.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "companions.read",
    "scope": "SELF"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "companions.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "companions.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "OWNER",
    "permission": "interpreters.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "interpreters.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "interpreters.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "interpreters.read",
    "scope": "SELF"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "interpreters.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "interpreters.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "interpreters.transition",
    "scope": "ASSIGNED"
  },
  {
    "role": "OWNER",
    "permission": "tasks.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "tasks.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "tasks.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "tasks.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "tasks.read",
    "scope": "SHARED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "tasks.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "tasks.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "tasks.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "tasks.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "tasks.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "tasks.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "tasks.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "tasks.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "tasks.create",
    "scope": "SHARED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "tasks.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "tasks.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "tasks.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "tasks.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "tasks.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "tasks.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "tasks.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "tasks.update",
    "scope": "SHARED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "tasks.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "tasks.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "tasks.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "tasks.update",
    "scope": "ASSIGNED"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "tasks.complete",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "tasks.complete",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "tasks.complete",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "tasks.complete",
    "scope": "SHARED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "tasks.complete",
    "scope": "ASSIGNED"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "tasks.complete",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "tasks.complete",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "tasks.complete",
    "scope": "ASSIGNED"
  },
  {
    "role": "OWNER",
    "permission": "conversations.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "conversations.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "conversations.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "conversations.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "conversations.read",
    "scope": "SELF"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "conversations.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "conversations.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "conversations.create",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "conversations.create",
    "scope": "SELF"
  },
  {
    "role": "OWNER",
    "permission": "messages.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "messages.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "messages.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "messages.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "messages.read",
    "scope": "SELF"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "messages.send",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "messages.send",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "messages.send",
    "scope": "ASSIGNED"
  },
  {
    "role": "PATIENT",
    "permission": "messages.send",
    "scope": "SELF"
  },
  {
    "role": "OWNER",
    "permission": "approval_requests.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "approval_requests.read",
    "scope": "METADATA"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "approval_requests.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "approval_requests.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "approval_requests.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "approval_requests.read",
    "scope": "SHARED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "approval_requests.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "approval_requests.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "approval_requests.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "approval_requests.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "approval_requests.read",
    "scope": "ASSIGNED"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "approval_requests.read",
    "scope": "METADATA"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "approval_requests.read",
    "scope": "PARTNER"
  },
  {
    "role": "REFERRAL_PARTNER",
    "permission": "approval_requests.read",
    "scope": "PARTNER"
  },
  {
    "role": "OWNER",
    "permission": "approval_requests.decide",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "approval_requests.decide",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "approval_requests.decide",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "ADMIN",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "COORDINATOR",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "REFERRAL_PARTNER",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "PATIENT",
    "permission": "notifications.read",
    "scope": "SELF"
  },
  {
    "role": "OWNER",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "ADMIN",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "COORDINATOR",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "REFERRAL_PARTNER",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "PATIENT",
    "permission": "notifications.mark_read",
    "scope": "SELF"
  },
  {
    "role": "OWNER",
    "permission": "audit_events.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "audit_events.read",
    "scope": "METADATA"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "audit_events.read",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "access_logs.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "access_logs.read",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "incidents.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "incidents.read",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "incidents.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "incidents.update",
    "scope": "ORGANIZATION"
  },
  {
    "role": "OWNER",
    "permission": "export_jobs.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "export_jobs.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "export_jobs.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "export_jobs.read",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "export_jobs.read",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "export_jobs.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "export_jobs.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "export_jobs.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "export_jobs.create",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "export_jobs.create",
    "scope": "METADATA"
  },
  {
    "role": "OWNER",
    "permission": "system.context",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "system.context",
    "scope": "METADATA"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "system.context",
    "scope": "ORGANIZATION"
  },
  {
    "role": "SALES_EXECUTIVE",
    "permission": "system.context",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "system.context",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "system.context",
    "scope": "SHARED"
  },
  {
    "role": "TRAVEL_COORDINATOR",
    "permission": "system.context",
    "scope": "ASSIGNED"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "system.context",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "system.context",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "system.context",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PATIENT_SUPPORT",
    "permission": "system.context",
    "scope": "ASSIGNED"
  },
  {
    "role": "COMPLIANCE_AUDITOR",
    "permission": "system.context",
    "scope": "METADATA"
  },
  {
    "role": "HOSPITAL_PARTNER",
    "permission": "system.context",
    "scope": "PARTNER"
  },
  {
    "role": "REFERRAL_PARTNER",
    "permission": "system.context",
    "scope": "PARTNER"
  },
  {
    "role": "PATIENT",
    "permission": "system.context",
    "scope": "SELF"
  },
  {
    "role": "OWNER",
    "permission": "system.overview",
    "scope": "ORGANIZATION"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "system.overview",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_OFFICER",
    "permission": "system.overview",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "system.overview",
    "scope": "ORGANIZATION"
  },
  {
    "role": "PARTNER_MANAGER",
    "permission": "approval_requests.request_provider",
    "scope": "ORGANIZATION"
  },
  {
    "role": "ADMIN",
    "permission": "approval_requests.request_access",
    "scope": "METADATA"
  },
  {
    "role": "CRM_MANAGER",
    "permission": "approval_requests.request_access",
    "scope": "ORGANIZATION"
  },
  {
    "role": "FINANCE_MANAGER",
    "permission": "approval_requests.request_access",
    "scope": "ORGANIZATION"
  },
  {
    "role": "COORDINATOR",
    "permission": "approval_requests.request_access",
    "scope": "ASSIGNED"
  },
  {
    "role": "COORDINATOR",
    "permission": "document_grants.request_document_grant",
    "scope": "ASSIGNED"
  },
  {
    "role": "MEDICAL_REVIEWER",
    "permission": "document_grants.request_document_grant",
    "scope": "SHARED"
  }
] as const;
