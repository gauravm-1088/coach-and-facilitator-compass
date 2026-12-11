/** Feedback a facilitator writes about a session they ran; owned by the facilitator's sign-in email. */
export type FacilitatorFeedback = {
  id: string;
  facilitatorEmail: string;
  sessionName: string;
  sessionDate: string;
  facilitatorName: string;
  coFacilitatorName: string;
  engagementSummary: string;
  moduleContentFeedback: string;
  sessionTone: string;
  participationLevel: string;
  successHighlights: string;
  concerns: string;
  followUpSupport: string;
  finalComment: string;
};

// Fictional sample entries tied to completed sessions in mock-data; the last belongs to another facilitator.
export const facilitatorFeedback: FacilitatorFeedback[] = [
  { id: "FF-001", facilitatorEmail: "facilitator@demo.com", sessionName: "Wellness Track: Closing Circle", sessionDate: "2026-06-23", facilitatorName: "Riley Chen", coFacilitatorName: "Morgan Patel", engagementSummary: "Nearly everyone shared a personal reflection; two quieter participants spoke for the first time.", moduleContentFeedback: "The closing ritual worked well. The recap slides were longer than needed.", sessionTone: "Warm and reflective", participationLevel: "High", successHighlights: "Participants named concrete habits they plan to keep after the program.", concerns: "One participant is anxious about losing the weekly group contact.", followUpSupport: "Share the alumni check-in schedule with the group.", finalComment: "A strong finish to the cohort." },
  { id: "FF-002", facilitatorEmail: "facilitator@demo.com", sessionName: "Resilience Module 6: Boundaries", sessionDate: "2026-06-20", facilitatorName: "Riley Chen", coFacilitatorName: "Morgan Patel", engagementSummary: "Good energy in the role-play pairs; the large-group discussion was slower to start.", moduleContentFeedback: "The workplace examples landed well. More time is needed for breakout discussion.", sessionTone: "Focused and open", participationLevel: "Medium", successHighlights: "Several participants practised saying no in a realistic scenario.", concerns: "One absence without notice; a participant raised a difficult family situation.", followUpSupport: "Coach follow-up for the absent participant.", finalComment: "Consider splitting this module across two sessions." },
  { id: "FF-OTHER", facilitatorEmail: "other.facilitator@demo.com", sessionName: "Other facilitator session", sessionDate: "2026-06-24", facilitatorName: "Other Facilitator", coFacilitatorName: "Not assigned", engagementSummary: "Other facilitator entry.", moduleContentFeedback: "", sessionTone: "", participationLevel: "", successHighlights: "", concerns: "", followUpSupport: "", finalComment: "Other facilitator entry." },
];

/** The only fields shown for a feedback entry, in display order. */
export const feedbackFields: [string, keyof FacilitatorFeedback][] = [
  ["Session Name", "sessionName"],
  ["Session Date", "sessionDate"],
  ["Facilitator Name", "facilitatorName"],
  ["Co-Facilitator Name", "coFacilitatorName"],
  ["Participant Engagement Summary", "engagementSummary"],
  ["Module Content Feedback", "moduleContentFeedback"],
  ["Overall Session Tone", "sessionTone"],
  ["Group Participation Level", "participationLevel"],
  ["Session Success Highlights", "successHighlights"],
  ["Concerns or Needs Surfaced", "concerns"],
  ["Follow-Up Support Needed", "followUpSupport"],
  ["Final Comment", "finalComment"],
];

/** Feedback owned by the signed-in facilitator, newest session first. */
export function ownFeedback(rows: readonly FacilitatorFeedback[], email: string | undefined): FacilitatorFeedback[] {
  const key = email?.trim().toLowerCase();
  if (!key) return [];
  return rows.filter(r => r.facilitatorEmail.trim().toLowerCase() === key).sort((a, b) => b.sessionDate.localeCompare(a.sessionDate));
}
