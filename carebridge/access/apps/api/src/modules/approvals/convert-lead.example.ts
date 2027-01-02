import { and, eq, sql } from "drizzle-orm";
import { db, leads, patients, cases, orgSettings, approvalRequests, approvalDecisions, auditEvents, caseStatusHistory, outboxEvents } from "@carebridge/database";
import type { AccessContext } from "../../common/access/context.service.js";
import { ConflictException, ForbiddenException, NotFoundException } from "@nestjs/common";

/** Transaction example: route must require approval_requests.decide and validate DTO + idempotency. */
export async function approveLeadConversion(ctx: AccessContext, approvalId: string, reason: string) {
  const organizationId = ctx.organizationId;
  if (!ctx.grants.some(g => g.role === "CRM_MANAGER" && g.scope === "ORGANIZATION")) throw new ForbiddenException();
  return db.transaction(async tx => {
    const [approval] = await tx.select().from(approvalRequests)
      .where(and(eq(approvalRequests.organizationId, organizationId), eq(approvalRequests.id, approvalId))).for("update");
    if (!approval) throw new NotFoundException();
    if (approval.type !== "LEAD_CONVERSION" || approval.status !== "PENDING" || !approval.targetLeadId ||
        approval.requestedById === ctx.principalId || (approval.expiresAt && approval.expiresAt <= new Date())) throw new ConflictException();
    if (!ctx.grants.some(g => g.roleId === approval.assignedRoleId && g.role === "CRM_MANAGER" && g.scope === "ORGANIZATION")) throw new ForbiddenException();
    // Recheck membership and grant inside transaction before production use to prevent revocation race.
    const [lead] = await tx.select().from(leads).where(and(eq(leads.organizationId, organizationId), eq(leads.id, approval.targetLeadId))).for("update");
    if (!lead || lead.status !== "QUALIFIED" || lead.version !== approval.targetVersion || !lead.country) throw new ConflictException("Stale or incomplete lead");
    // Production: confirm consent evidence, deduplicate patient identity, and allocate coordinator before handoff.
    const [counter] = await tx.update(orgSettings).set({ nextCaseSequence: sql`${orgSettings.nextCaseSequence} + 1`, updatedAt: new Date() })
      .where(eq(orgSettings.organizationId, organizationId)).returning({ seq: orgSettings.nextCaseSequence });
    if (!counter) throw new ConflictException("Organization settings missing");
    const [patient] = await tx.insert(patients).values({ organizationId, patientNumber: "PT-" + counter.seq, leadId: lead.id, name: lead.name,
      email: lead.email, phone: lead.phone, country: lead.country, preferredLanguage: lead.preferredLanguage }).returning({ id: patients.id });
    const [careCase] = await tx.insert(cases).values({ organizationId, caseNumber: "CB-" + counter.seq, patientId: patient.id, leadId: lead.id,
      treatmentId: lead.requestedTreatmentId, status: "ENQUIRY" }).returning({ id: cases.id });
    await tx.update(leads).set({ status: "CONVERTED", version: lead.version + 1, updatedAt: new Date() }).where(and(eq(leads.organizationId, organizationId), eq(leads.id, lead.id)));
    await tx.insert(caseStatusHistory).values({ organizationId, caseId: careCase.id, toStatus: "ENQUIRY", actorId: ctx.principalId, reason });
    await tx.insert(approvalDecisions).values({ organizationId, approvalId, decidedById: ctx.principalId, decision: "APPROVE", reason });
    await tx.update(approvalRequests).set({ status: "APPROVED", resolvedAt: new Date(), updatedAt: new Date() }).where(and(eq(approvalRequests.organizationId, organizationId), eq(approvalRequests.id, approvalId)));
    await tx.insert(auditEvents).values({ organizationId, actorId: ctx.principalId, resource: "leads", resourceId: lead.id, action: "convert", outcome: "success" });
    await tx.insert(outboxEvents).values({ organizationId, eventType: "case.created", aggregateType: "case", aggregateId: careCase.id, payload: { caseId: careCase.id }, dedupeKey: "lead-convert:" + lead.id });
    return { patientId: patient.id, caseId: careCase.id };
  });
}
