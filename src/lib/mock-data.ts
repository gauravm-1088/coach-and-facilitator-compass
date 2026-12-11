export type Persona = "coach" | "facilitator" | "partner";

export const referrals = [
  { id: "REF-1042", name: "Aisha Khan", program: "Resilience 8-Week", cohort: "C-24A", status: "Active", date: "2026-05-18", source: "Community Partner" },
  { id: "REF-1041", name: "Marcus Johnson", program: "Career Foundations", cohort: "C-24B", status: "Pending", date: "2026-05-17", source: "Self Referral" },
  { id: "REF-1040", name: "Priya Sharma", program: "Resilience 8-Week", cohort: "C-24A", status: "Active", date: "2026-05-15", source: "School District" },
  { id: "REF-1039", name: "Daniel O'Connor", program: "Wellness Track", cohort: "C-23F", status: "Completed", date: "2026-05-12", source: "Healthcare" },
  { id: "REF-1038", name: "Sofia Reyes", program: "Career Foundations", cohort: "C-24B", status: "Active", date: "2026-05-10", source: "Community Partner" },
  { id: "REF-1037", name: "James Liu", program: "Resilience 8-Week", cohort: "C-24A", status: "Withdrawn", date: "2026-05-08", source: "Self Referral" },
  { id: "REF-1036", name: "Emma Wright", program: "Wellness Track", cohort: "C-23F", status: "Active", date: "2026-05-05", source: "School District" },
  { id: "REF-1035", name: "Tariq Hassan", program: "Career Foundations", cohort: "C-24B", status: "Active", date: "2026-05-03", source: "Healthcare" },
];

export const participants = [
  { id: "P-001", name: "Aisha Khan", email: "aisha.k@example.com", program: "Resilience 8-Week", progress: 75, status: "On Track", lastContact: "2 days ago" },
  { id: "P-002", name: "Marcus Johnson", email: "marcus.j@example.com", program: "Career Foundations", progress: 40, status: "Needs Follow-up", lastContact: "9 days ago" },
  { id: "P-003", name: "Priya Sharma", email: "priya.s@example.com", program: "Resilience 8-Week", progress: 88, status: "On Track", lastContact: "1 day ago" },
  { id: "P-004", name: "Sofia Reyes", email: "sofia.r@example.com", program: "Career Foundations", progress: 62, status: "On Track", lastContact: "3 days ago" },
  { id: "P-005", name: "Emma Wright", email: "emma.w@example.com", program: "Wellness Track", progress: 55, status: "At Risk", lastContact: "12 days ago" },
  { id: "P-006", name: "Tariq Hassan", email: "tariq.h@example.com", program: "Career Foundations", progress: 30, status: "Needs Follow-up", lastContact: "7 days ago" },
];

export const programs = [
  { id: "PRG-01", name: "Resilience 8-Week", cohort: "C-24A", enrolled: 24, completed: 18, completion: 75, start: "2026-04-01", end: "2026-05-26" },
  { id: "PRG-02", name: "Career Foundations", cohort: "C-24B", enrolled: 32, completed: 14, completion: 44, start: "2026-04-15", end: "2026-06-10" },
  { id: "PRG-03", name: "Wellness Track", cohort: "C-23F", enrolled: 18, completed: 17, completion: 94, start: "2026-02-10", end: "2026-05-30" },
];

export const outcomes = [
  { id: "OUT-201", participant: "Aisha Khan", milestone: "Module 6 Complete", metric: "Self-efficacy", score: 8.2, recorded: "2026-06-18" },
  { id: "OUT-200", participant: "Priya Sharma", milestone: "Capstone Submitted", metric: "Goal Attainment", score: 9.1, recorded: "2026-06-17" },
  { id: "OUT-199", participant: "Sofia Reyes", milestone: "Module 4 Complete", metric: "Confidence", score: 7.4, recorded: "2026-06-16" },
  { id: "OUT-198", participant: "Marcus Johnson", milestone: "Module 2 Complete", metric: "Engagement", score: 5.8, recorded: "2026-06-14" },
  { id: "OUT-197", participant: "Emma Wright", milestone: "Mid-Program Check", metric: "Wellbeing", score: 6.3, recorded: "2026-06-12" },
];

export const sessions = [
  { id: "SES-301", title: "Resilience Module 7: Stress Mapping", cohort: "C-24A", facilitatorEmail: "facilitator@demo.com", date: "2026-06-25", time: "10:00", duration: 90, attendees: 22, capacity: 25, status: "Upcoming" },
  { id: "SES-302", title: "Career Foundations: Interview Prep", cohort: "C-24B", facilitatorEmail: "facilitator@demo.com", date: "2026-06-26", time: "14:00", duration: 60, attendees: 18, capacity: 30, status: "Upcoming" },
  { id: "SES-300", title: "Wellness Track: Closing Circle", cohort: "C-23F", facilitatorEmail: "facilitator@demo.com", date: "2026-06-23", time: "16:00", duration: 75, attendees: 17, capacity: 18, status: "Completed" },
  { id: "SES-299", title: "Resilience Module 6: Boundaries", cohort: "C-24A", facilitatorEmail: "facilitator@demo.com", date: "2026-06-20", time: "10:00", duration: 90, attendees: 21, capacity: 25, status: "Completed" },
  { id: "SES-298", title: "Career Foundations: Resume Lab", cohort: "C-24B", facilitatorEmail: "facilitator@demo.com", date: "2026-06-19", time: "14:00", duration: 60, attendees: 24, capacity: 30, status: "Completed" },
  { id: "SES-297", title: "Resilience Module 5: Reframing", cohort: "C-24A", facilitatorEmail: "facilitator@demo.com", date: "2026-06-17", time: "10:00", duration: 90, attendees: 23, capacity: 25, status: "Completed" },
  { id: "SES-OTHER", title: "Leadership Lab: Peer Coaching", cohort: "C-23E", facilitatorEmail: "other.facilitator@demo.com", date: "2026-06-24", time: "11:00", duration: 60, attendees: 15, capacity: 20, status: "Completed" },
];

export const attendance = [
  { id: "ATT-501", session: "Resilience Module 6: Boundaries", participant: "Aisha Khan", status: "Present", checkIn: "10:02", duration: "1h 28m" },
  { id: "ATT-502", session: "Resilience Module 6: Boundaries", participant: "Priya Sharma", status: "Present", checkIn: "9:58", duration: "1h 30m" },
  { id: "ATT-503", session: "Resilience Module 6: Boundaries", participant: "Marcus Johnson", status: "Late", checkIn: "10:18", duration: "1h 12m" },
  { id: "ATT-504", session: "Resilience Module 6: Boundaries", participant: "Sofia Reyes", status: "Present", checkIn: "10:00", duration: "1h 30m" },
  { id: "ATT-505", session: "Resilience Module 6: Boundaries", participant: "Emma Wright", status: "Absent", checkIn: "—", duration: "—" },
  { id: "ATT-506", session: "Career Foundations: Resume Lab", participant: "Tariq Hassan", status: "Present", checkIn: "14:01", duration: "1h 00m" },
  { id: "ATT-507", session: "Career Foundations: Resume Lab", participant: "Marcus Johnson", status: "Present", checkIn: "14:05", duration: "55m" },
  { id: "ATT-508", session: "Wellness Track: Closing Circle", participant: "Emma Wright", status: "Present", checkIn: "15:59", duration: "1h 15m" },
  { id: "ATT-509", session: "Resilience Module 5: Reframing", participant: "Sofia Reyes", status: "Present", checkIn: "10:01", duration: "1h 29m" },
  { id: "ATT-OTHER", session: "Leadership Lab: Peer Coaching", participant: "Other Participant", status: "Present", checkIn: "11:00", duration: "1h 00m" },
];

export const feedback = [
  { id: "FB-701", session: "Closing Circle", participant: "Emma Wright", rating: 5, comment: "Transformative experience. The facilitator made everyone feel safe to share.", date: "2026-06-23" },
  { id: "FB-702", session: "Module 6: Boundaries", participant: "Aisha Khan", rating: 5, comment: "Practical frameworks I'm already using at work.", date: "2026-06-20" },
  { id: "FB-703", session: "Module 6: Boundaries", participant: "Priya Sharma", rating: 4, comment: "Great content, would love more time for breakout discussion.", date: "2026-06-20" },
  { id: "FB-704", session: "Resume Lab", participant: "Tariq Hassan", rating: 5, comment: "Got concrete feedback on my resume — landed an interview the next week.", date: "2026-06-19" },
  { id: "FB-705", session: "Module 5: Reframing", participant: "Sofia Reyes", rating: 4, comment: "Helpful examples, pacing was a bit fast in the second half.", date: "2026-06-17" },
  { id: "FB-706", session: "Resume Lab", participant: "Marcus Johnson", rating: 3, comment: "Useful but I expected more 1:1 review.", date: "2026-06-19" },
  { id: "FB-OTHER", session: "Peer Coaching", participant: "Other Participant", rating: 5, comment: "Other facilitator feedback entry.", date: "2026-06-24" },
];

export const progressOverTime = [
  { week: "W1", avgScore: 4.2, milestones: 3 },
  { week: "W2", avgScore: 5.1, milestones: 8 },
  { week: "W3", avgScore: 5.8, milestones: 14 },
  { week: "W4", avgScore: 6.4, milestones: 19 },
  { week: "W5", avgScore: 7.0, milestones: 26 },
  { week: "W6", avgScore: 7.5, milestones: 34 },
  { week: "W7", avgScore: 8.1, milestones: 41 },
  { week: "W8", avgScore: 8.6, milestones: 48 },
];

export const attendanceTrends = [
  { week: "W1", rate: 92 },
  { week: "W2", rate: 88 },
  { week: "W3", rate: 90 },
  { week: "W4", rate: 85 },
  { week: "W5", rate: 89 },
  { week: "W6", rate: 91 },
  { week: "W7", rate: 87 },
  { week: "W8", rate: 93 },
];

export const feedbackDistribution = [
  { rating: "5★", count: 42 },
  { rating: "4★", count: 28 },
  { rating: "3★", count: 9 },
  { rating: "2★", count: 2 },
  { rating: "1★", count: 1 },
];

export const coachKpis = {
  activeParticipants: 74,
  referralsCreated: 142,
  completionRate: 71,
  outcomesRecorded: 318,
};

export const facilitatorKpis = {
  sessionsConducted: 48,
  attendanceRate: 89,
  avgRating: 4.6,
  upcomingSessions: 7,
};
