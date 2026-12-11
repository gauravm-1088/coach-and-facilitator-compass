import { describe, expect, it } from "vitest";
import { feedbackFields, ownFeedback, type FacilitatorFeedback } from "@/lib/facilitator-data";

const entry = (id: string, facilitatorEmail: string, sessionDate: string): FacilitatorFeedback => ({
  id, facilitatorEmail, sessionDate, sessionName: "Session", facilitatorName: "A", coFacilitatorName: "B", engagementSummary: "", moduleContentFeedback: "", sessionTone: "", participationLevel: "", successHighlights: "", concerns: "", followUpSupport: "", finalComment: "",
});
const rows = [entry("1", "facilitator@demo.com", "2026-06-01"), entry("2", "other@demo.com", "2026-06-05"), entry("3", "facilitator@demo.com", "2026-06-10")];

describe("Facilitator feedback rules", () => {
  it("shows a facilitator only their own feedback, newest first", () => {
    expect(ownFeedback(rows, "Facilitator@demo.com").map(r => r.id)).toEqual(["3", "1"]);
    expect(ownFeedback(rows, "other@demo.com").map(r => r.id)).toEqual(["2"]);
  });

  it("shows nothing without a signed-in facilitator", () => {
    expect(ownFeedback(rows, undefined)).toEqual([]);
    expect(ownFeedback(rows, "coach@demo.com")).toEqual([]);
  });

  it("lists exactly the twelve requested feedback fields", () => {
    expect(feedbackFields.map(([label]) => label)).toEqual(["Session Name", "Session Date", "Facilitator Name", "Co-Facilitator Name", "Participant Engagement Summary", "Module Content Feedback", "Overall Session Tone", "Group Participation Level", "Session Success Highlights", "Concerns or Needs Surfaced", "Follow-Up Support Needed", "Final Comment"]);
  });
});

describe("Facilitator sample feedback", () => {
  it("keeps another facilitator's entry out of Riley Chen's feedback", async () => {
    const { facilitatorFeedback } = await import("@/lib/facilitator-data");
    const own = ownFeedback(facilitatorFeedback, "facilitator@demo.com");
    expect(own.map(r => r.id)).toEqual(["FF-001", "FF-002"]);
    expect(facilitatorFeedback.length).toBeGreaterThan(own.length);
  });
});

describe("Facilitator portal scoping and calculated reports", () => {
  it("scopes sessions, completion, participant feedback, and requests to the signed-in facilitator", async () => {
    const {
      FACILITATOR_EMAIL,
      facilitatorDemoRequests,
      ownFacilitatorRequests,
      ownSessionCompletion,
      ownSessions,
      participantFeedbackReport,
    } = await import("@/lib/facilitator-portal-data");

    const sessions = ownSessions(FACILITATOR_EMAIL);
    expect(sessions.some(s => s.id === "SES-OTHER")).toBe(false);

    const completion = ownSessionCompletion(FACILITATOR_EMAIL);
    expect(completion.some(c => c.sessionId === "SES-OTHER")).toBe(false);

    const participantFb = participantFeedbackReport(FACILITATOR_EMAIL);
    expect(participantFb.some(p => p.sessionName.includes("Peer Coaching"))).toBe(false);

    const requests = ownFacilitatorRequests(facilitatorDemoRequests, FACILITATOR_EMAIL);
    expect(requests.some(r => r.id === "REQ-FAC-OTHER-001")).toBe(false);
    expect(requests.every(r => r.facilitatorEmail === FACILITATOR_EMAIL)).toBe(true);
  });

  it("calculates KPIs and cohort completion trends from sample records", async () => {
    const {
      FACILITATOR_EMAIL,
      cohortCompletionTrends,
      eligibleParticipantCount,
      facilitatorKpisFor,
    } = await import("@/lib/facilitator-portal-data");

    expect(eligibleParticipantCount({ attendees: 21 })).toBe(21);

    const kpis = facilitatorKpisFor(FACILITATOR_EMAIL);
    expect(kpis.sessionsConducted).toBe(4);
    expect(kpis.upcomingSessions).toBe(2);
    expect(kpis.attendanceRate).toBeGreaterThan(0);

    const trends = cohortCompletionTrends(FACILITATOR_EMAIL);
    expect(trends.cohorts).toEqual(["C-23F", "C-24A", "C-24B"]);
    expect(trends.points.length).toBeGreaterThan(0);
  });
});
