import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { PARTNER_ID, createDemoRequest, organisationName, referralsByMonth, ownRecords, partnerEnrolments, partnerReferrals, partnerTotals, requestSchema, scopeReport, type RequestInput } from "@/lib/partner-data";

const identity = { partnerId: PARTNER_ID, name: "Alex Morgan", email: "partner@demo.com" };
const base: RequestInput = { type: "Referral Link", program: "Not Sure", classification: "External Referral", participantName: "Jordan Lee", participantEmail: "jordan.lee@example.com", participantPhone: "", referralReason: "Needs support", subject: "", message: "" };

describe("Referral Partner rules", () => {
  it("serves the Reports page at /partner/reports", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/partner/reports").at(-1)?.routeId).toBe("/partner/reports");
  });

  it("gives unfiltered Reports the same figures as the dashboard", () => {
    const referrals = ownRecords(partnerReferrals, PARTNER_ID);
    const enrolments = ownRecords(partnerEnrolments, PARTNER_ID);
    const scoped = scopeReport(referrals, enrolments, {});
    expect(partnerTotals(scoped.referrals, scoped.enrolments)).toEqual(partnerTotals(referrals, enrolments));
  });

  it("narrows Reports figures by referral status", () => {
    const scoped = scopeReport(ownRecords(partnerReferrals, PARTNER_ID), ownRecords(partnerEnrolments, PARTNER_ID), { status: "Pending" });
    const totals = partnerTotals(scoped.referrals, scoped.enrolments);
    expect(totals.totalReferrals).toBe(1);
    expect(totals.pendingReferrals).toBe(1);
  });

  it("requires a valid participant email on a referral request", () => {
    expect(requestSchema.safeParse(base).success).toBe(true);
    for (const participantEmail of ["", "not-an-email"]) {
      expect(requestSchema.safeParse({ ...base, participantEmail }).error?.issues.map(i => i.path[0])).toEqual(["participantEmail"]);
    }
  });

  it("no longer keeps urgency or link-recipient details on a request", () => {
    const request = createDemoRequest(base, identity, "REQ-test", "2026-12-03T00:00:00.000Z");
    expect(request.participantEmail).toBe("jordan.lee@example.com");
    for (const key of ["urgency", "recipient", "recipientName", "recipientEmail"]) expect(request).not.toHaveProperty(key);
  });

  it("associates a request with the signed-in partner organisation and contact", () => {
    const request = createDemoRequest(base, identity, "REQ-test", "2026-12-03T00:00:00.000Z");
    expect(request.partnerId).toBe(PARTNER_ID);
    expect(request.contact).toBe("Alex Morgan");
    expect(organisationName(request.partnerId)).toBe("Community Pathways (Demo)");
  });

  it("requires the participant name and reason on a referral request", () => {
    const result = requestSchema.safeParse({ ...base, participantName: "", referralReason: "" });
    expect(result.error?.issues.map(i => i.path[0])).toEqual(["participantName", "referralReason"]);
  });

  it("groups referrals over time by month", () => {
    expect(referralsByMonth([{ date: "2026-03-30" }, { date: "2026-05-18" }, { date: "2026-05-02" }])).toEqual([
      { month: "Mar 2026", Referrals: 1 }, { month: "Apr 2026", Referrals: 0 }, { month: "May 2026", Referrals: 2 },
    ]);
  });

  it("no longer serves a Programs Completed page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/partner/completed").at(-1)?.routeId).not.toBe("/partner/completed");
  });

  it("requires Referral Classification to be Internal Referral or External Referral", () => {
    expect(requestSchema.safeParse({ ...base, classification: "" }).error?.issues.map(i => i.path[0])).toEqual(["classification"]);
    expect(requestSchema.safeParse({ ...base, classification: "Internal Referral" }).success).toBe(true);
    expect(requestSchema.safeParse({ ...base, classification: "External Referral" }).success).toBe(true);
  });

  it("requires a subject and message for a support request", () => {
    expect(requestSchema.safeParse({ ...base, type: "Support" }).success).toBe(false);
    expect(requestSchema.safeParse({ ...base, type: "Support", subject: "Help", message: "Question" }).success).toBe(true);
  });
});
