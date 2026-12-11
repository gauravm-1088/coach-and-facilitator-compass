import { z } from "zod";
import { attendance, feedback, sessions } from "./mock-data";
import { requestSchema, type PartnerRequest, type RequestInput } from "./partner-data";

export const FACILITATOR_EMAIL = "facilitator@demo.com";

export type FormLinkStatus = "Sent" | "Not Sent" | "Requested";

export type SessionCompletion = {
  sessionId: string;
  facilitatorEmail: string;
  sessionName: string;
  sessionDate: string;
  cohort: string;
  program: string;
  eligibleParticipants: number;
  feedbackSubmissions: number;
  reflectionSubmissions: number;
};

/**
 * Provisional "eligible participant" denominator rule.
 * Keep this rule in one place so it can be updated easily once FI confirms the final business definition.
 */
export function eligibleParticipantCount(session: { attendees: number }) {
  return session.attendees;
}

function sessionAttending(sessionId: string, fallback: number) {
  const found = sessions.find((s) => s.id === sessionId);
  return eligibleParticipantCount(found ?? { attendees: fallback });
}

// Fictional completion records tied to completed sessions; the last belongs to another facilitator.
export const sessionCompletion: SessionCompletion[] = [
  {
    sessionId: "SES-300",
    facilitatorEmail: FACILITATOR_EMAIL,
    sessionName: "Wellness Track: Closing Circle",
    sessionDate: "2026-06-23",
    cohort: "C-23F",
    program: "Wellness Track",
    eligibleParticipants: sessionAttending("SES-300", 17),
    feedbackSubmissions: 17,
    reflectionSubmissions: 15,
  },
  {
    sessionId: "SES-299",
    facilitatorEmail: FACILITATOR_EMAIL,
    sessionName: "Resilience Module 6: Boundaries",
    sessionDate: "2026-06-20",
    cohort: "C-24A",
    program: "Resilience 8-Week",
    eligibleParticipants: sessionAttending("SES-299", 21),
    feedbackSubmissions: 18,
    reflectionSubmissions: 17,
  },
  {
    sessionId: "SES-298",
    facilitatorEmail: FACILITATOR_EMAIL,
    sessionName: "Career Foundations: Resume Lab",
    sessionDate: "2026-06-19",
    cohort: "C-24B",
    program: "Career Foundations",
    eligibleParticipants: sessionAttending("SES-298", 24),
    feedbackSubmissions: 16,
    reflectionSubmissions: 18,
  },
  {
    sessionId: "SES-297",
    facilitatorEmail: FACILITATOR_EMAIL,
    sessionName: "Resilience Module 5: Reframing",
    sessionDate: "2026-06-17",
    cohort: "C-24A",
    program: "Resilience 8-Week",
    eligibleParticipants: sessionAttending("SES-297", 23),
    feedbackSubmissions: 23,
    reflectionSubmissions: 20,
  },
  {
    sessionId: "SES-OTHER",
    facilitatorEmail: "other.facilitator@demo.com",
    sessionName: "Leadership Lab: Peer Coaching",
    sessionDate: "2026-06-24",
    cohort: "C-23E",
    program: "Leadership Lab",
    eligibleParticipants: sessionAttending("SES-OTHER", 15),
    feedbackSubmissions: 12,
    reflectionSubmissions: 10,
  },
];

// Initial display-only feedback form link status per session (Sent / Not Sent).
export const initialFormLinkStatus: Record<string, FormLinkStatus> = {
  "SES-301": "Sent",
  "SES-302": "Not Sent",
  "SES-300": "Sent",
  "SES-299": "Sent",
  "SES-298": "Not Sent",
  "SES-297": "Sent",
  "SES-OTHER": "Sent",
};

export function ownSessions(email: string | undefined) {
  const key = email?.trim().toLowerCase();
  if (!key) return [];
  return sessions.filter((s) => s.facilitatorEmail.trim().toLowerCase() === key);
}

export function ownSessionCompletion(email: string | undefined) {
  const key = email?.trim().toLowerCase();
  if (!key) return [];
  return sessionCompletion.filter((row) => row.facilitatorEmail.trim().toLowerCase() === key);
}

export function ownAttendance(email: string | undefined) {
  const titles = new Set(ownSessions(email).map((s) => s.title));
  return attendance.filter((a) => titles.has(a.session));
}

export function completionStats(rows: readonly SessionCompletion[]) {
  const eligibleParticipants = rows.reduce((sum, row) => sum + row.eligibleParticipants, 0);
  const feedbackSubmissions = rows.reduce((sum, row) => sum + row.feedbackSubmissions, 0);
  const reflectionSubmissions = rows.reduce((sum, row) => sum + row.reflectionSubmissions, 0);
  const expectedForms = eligibleParticipants * 2;
  return {
    eligibleParticipants,
    feedbackSubmissions,
    reflectionSubmissions,
    expectedForms,
    percentComplete: expectedForms
      ? Math.round(((feedbackSubmissions + reflectionSubmissions) / expectedForms) * 100)
      : 0,
  };
}

export function sessionProgress(email?: string) {
  const scoped = email ? ownSessions(email) : ownSessions(FACILITATOR_EMAIL);
  return {
    completed: scoped.filter((session) => session.status === "Completed").length,
    remaining: scoped.filter((session) => session.status === "Upcoming").length,
  };
}

export function cohortCompletion(rows: readonly SessionCompletion[]) {
  const cohorts = [...new Set(rows.map((row) => row.cohort))].sort();
  return cohorts.map((cohort) => {
    const scoped = rows.filter((row) => row.cohort === cohort);
    const stats = completionStats(scoped);
    return {
      cohort,
      program: scoped[0]?.program ?? "",
      sessions: scoped.length,
      ...stats,
      feedbackPercent: stats.eligibleParticipants
        ? Math.round((stats.feedbackSubmissions / stats.eligibleParticipants) * 100)
        : 0,
      reflectionPercent: stats.eligibleParticipants
        ? Math.round((stats.reflectionSubmissions / stats.eligibleParticipants) * 100)
        : 0,
    };
  });
}

/**
 * Calculates session-level attendance rates from the signed-in facilitator's sample sessions.
 */
export function sessionAttendanceReport(email: string | undefined) {
  return ownSessions(email)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((session) => ({
      sessionId: session.id,
      label: session.date.slice(5),
      sessionName: session.title,
      cohort: session.cohort,
      rate: session.capacity ? Math.round((session.attendees / session.capacity) * 100) : 0,
      attendees: session.attendees,
      capacity: session.capacity,
    }));
}

/**
 * Calculates participant rating distribution from sample feedback for this facilitator's sessions.
 */
export function sessionFeedbackDistribution(email: string | undefined) {
  const own = ownSessions(email);
  const scopedFeedback = feedback.filter((row) =>
    own.some((session) => session.title.endsWith(row.session) || session.title === row.session),
  );
  return [5, 4, 3, 2, 1].map((stars) => ({
    rating: `${stars}★`,
    count: scopedFeedback.filter((row) => row.rating === stars).length,
  }));
}

/**
 * Calculates KPI summary numbers from the signed-in facilitator's sample data.
 */
export function facilitatorKpisFor(email: string | undefined) {
  const own = ownSessions(email);
  const completed = own.filter((s) => s.status === "Completed");
  const upcoming = own.filter((s) => s.status === "Upcoming");
  const totalCapacity = own.reduce((sum, s) => sum + s.capacity, 0);
  const totalAttendees = own.reduce((sum, s) => sum + s.attendees, 0);
  const scopedFeedback = feedback.filter((row) =>
    own.some((session) => session.title.endsWith(row.session) || session.title === row.session),
  );
  const avgRating = scopedFeedback.length
    ? Math.round((scopedFeedback.reduce((sum, f) => sum + f.rating, 0) / scopedFeedback.length) * 10) / 10
    : 0;
  return {
    sessionsConducted: completed.length,
    attendanceRate: totalCapacity ? Math.round((totalAttendees / totalCapacity) * 100) : 0,
    avgRating,
    upcomingSessions: upcoming.length,
  };
}

/**
 * Builds completion trends across cohorts by chronological session date from sample completion data.
 */
export function cohortCompletionTrends(email: string | undefined) {
  const rows = ownSessionCompletion(email)
    .slice()
    .sort((a, b) => a.sessionDate.localeCompare(b.sessionDate));
  const cohorts = [...new Set(rows.map((r) => r.cohort))].sort();
  const dates = [...new Set(rows.map((r) => r.sessionDate))].sort();

  const points = dates.map((date) => {
    const point: Record<string, string | number> = { date: date.slice(5) };
    cohorts.forEach((cohort) => {
      const upToDate = rows.filter((r) => r.cohort === cohort && r.sessionDate <= date);
      if (upToDate.length > 0) {
        point[cohort] = completionStats(upToDate).percentComplete;
      }
    });
    return point;
  });

  return { cohorts, points };
}

export function facilitatorFeedbackSubmitted(sessionId: string, email: string | undefined) {
  const key = email?.trim().toLowerCase();
  if (!key) return false;
  const session = sessions.find((item) => item.id === sessionId);
  return session
    ? facilitatorFeedbackOwners.some(
        (row) => row.sessionName === session.title && row.facilitatorEmail === key,
      )
    : false;
}

// Kept as data rather than importing the feedback page; values mirror the approved facilitator feedback samples.
const facilitatorFeedbackOwners = [
  { facilitatorEmail: FACILITATOR_EMAIL, sessionName: "Wellness Track: Closing Circle" },
  { facilitatorEmail: FACILITATOR_EMAIL, sessionName: "Resilience Module 6: Boundaries" },
];

export type FacilitatorReflection = {
  id: string;
  facilitatorEmail: string;
  sessionId: string;
  sessionName: string;
  sessionDate: string;
  cohort: string;
  facilitationReflection: string;
  nextSessionFocus: string;
};

// Facilitator-written reflections are deliberately separate from participant module reflections.
export const facilitatorReflections: FacilitatorReflection[] = [
  {
    id: "FR-001",
    facilitatorEmail: FACILITATOR_EMAIL,
    sessionId: "SES-300",
    sessionName: "Wellness Track: Closing Circle",
    sessionDate: "2026-06-23",
    cohort: "C-23F",
    facilitationReflection:
      "The closing circle gave the group enough time to recognise progress and name the support they want next.",
    nextSessionFocus: "Share the alumni check-in options and keep the opening check-in brief.",
  },
  {
    id: "FR-002",
    facilitatorEmail: FACILITATOR_EMAIL,
    sessionId: "SES-299",
    sessionName: "Resilience Module 6: Boundaries",
    sessionDate: "2026-06-20",
    cohort: "C-24A",
    facilitationReflection:
      "Pair practice created useful discussion, but the whole-group debrief needed more time.",
    nextSessionFocus: "Use a shorter demonstration and reserve fifteen minutes for debriefing.",
  },
  {
    id: "FR-003",
    facilitatorEmail: FACILITATOR_EMAIL,
    sessionId: "SES-298",
    sessionName: "Career Foundations: Resume Lab",
    sessionDate: "2026-06-19",
    cohort: "C-24B",
    facilitationReflection:
      "Participants stayed on task and benefited from practical examples and individual review.",
    nextSessionFocus: "Offer printed templates and two short review rotations.",
  },
  {
    id: "FR-OTHER",
    facilitatorEmail: "other.facilitator@demo.com",
    sessionId: "SES-OTHER",
    sessionName: "Other facilitator reflection",
    sessionDate: "2026-06-24",
    cohort: "C-23E",
    facilitationReflection: "This sample belongs to another facilitator.",
    nextSessionFocus: "Not visible to Riley Chen.",
  },
];

export function ownFacilitatorReflections(
  rows: readonly FacilitatorReflection[],
  email: string | undefined,
) {
  const key = email?.trim().toLowerCase();
  if (!key) return [];
  return rows
    .filter((row) => row.facilitatorEmail.trim().toLowerCase() === key)
    .sort((a, b) => b.sessionDate.localeCompare(a.sessionDate));
}

const reflectionThemes: Record<string, string[]> = {
  "SES-300": ["Recognising personal progress", "Planning ongoing peer support"],
  "SES-299": ["Practising realistic boundaries", "More breakout discussion time"],
  "SES-298": ["Practical resume examples", "More individual review"],
  "SES-297": ["Useful reframing examples", "A slower pace for practice"],
};

// Only aggregated module themes and counts are exposed; no participant journal text is stored here.
export const participantModuleReflections = sessionCompletion.map((session) => ({
  id: `PMR-${session.sessionId}`,
  sessionId: session.sessionId,
  sessionName: session.sessionName,
  sessionDate: session.sessionDate,
  cohort: session.cohort,
  submissions: session.reflectionSubmissions,
  eligibleParticipants: session.eligibleParticipants,
  themes: reflectionThemes[session.sessionId] ?? [],
}));

export function cohortReflectionReport(email: string | undefined) {
  const own = ownFacilitatorReflections(facilitatorReflections, email);
  return [...new Set(ownSessionCompletion(email).map((row) => row.cohort))]
    .sort()
    .map((cohort) => {
      const reflections = participantModuleReflections.filter((row) => row.cohort === cohort);
      return {
        cohort,
        facilitatorReflections: own.filter((row) => row.cohort === cohort).length,
        participantSubmissions: reflections.reduce((sum, row) => sum + row.submissions, 0),
        eligibleParticipants: reflections.reduce((sum, row) => sum + row.eligibleParticipants, 0),
        sessions: reflections.length,
      };
    });
}

const safeFeedbackThemes: Record<string, string[]> = {
  "Closing Circle": ["A welcoming space to share", "A clear sense of closure"],
  "Module 6: Boundaries": ["Practical frameworks", "Request for more breakout time"],
  "Resume Lab": ["Actionable resume feedback", "Request for more individual review"],
  "Module 5: Reframing": ["Helpful examples", "Request for a steadier pace"],
};

/**
 * Aggregated, allowlisted participant feedback scoped to the signed-in facilitator's sessions.
 * Identities, full contact details, raw comments, journal content, and safety/legal/sensitive personal records never leave this projection.
 */
export function participantFeedbackReport(email?: string) {
  const scopedSessions = email ? ownSessions(email) : ownSessions(FACILITATOR_EMAIL);
  const names = [...new Set(feedback.map((row) => row.session))];
  return names
    .flatMap((name) => {
      const session = scopedSessions.find((item) => item.title.endsWith(name) || item.title === name);
      if (!session) return [];
      const rows = feedback.filter((row) => row.session === name);
      const completion = sessionCompletion.find((item) => item.sessionId === session.id);
      return [
        {
          id: `PF-${session.id}`,
          sessionName: session.title,
          sessionDate: session.date,
          cohort: completion?.cohort ?? session.cohort ?? "Not assigned",
          responses: rows.length,
          averageRating:
            Math.round((rows.reduce((sum, row) => sum + row.rating, 0) / rows.length) * 10) / 10,
          themes: safeFeedbackThemes[name] ?? [],
        },
      ];
    })
    .sort((a, b) => b.sessionDate.localeCompare(a.sessionDate));
}

export const facilitatorResources = [
  {
    id: "RES-001",
    title: "Resilience Curriculum Overview (Sample)",
    category: "Curriculum",
    description:
      "Session sequence, learning goals and facilitation notes for the sample resilience module.",
    url: "/resources/resilience-curriculum-overview.md",
    format: "Markdown",
  },
  {
    id: "RES-002",
    title: "Career Foundations Curriculum Overview (Sample)",
    category: "Curriculum",
    description:
      "Workshop sequence and preparation checklist for the sample career foundations cohort.",
    url: "/resources/career-foundations-curriculum.md",
    format: "Markdown",
  },
  {
    id: "RES-003",
    title: "Boundaries Workshop Facilitator Guide (Sample)",
    category: "Workshop file",
    description: "A printable run-of-show, pair-practice prompts and debrief guide.",
    url: "/resources/boundaries-workshop-guide.md",
    format: "Markdown",
  },
  {
    id: "RES-004",
    title: "Closing Circle Workshop Plan (Sample)",
    category: "Workshop file",
    description: "A sample closing-circle agenda with reflection prompts and follow-up actions.",
    url: "/resources/closing-circle-workshop-plan.md",
    format: "Markdown",
  },
] as const;

export type FacilitatorRequest = Omit<PartnerRequest, "partnerId" | "contact"> & {
  facilitatorEmail: string;
  facilitatorName: string;
};

export const facilitatorDemoRequests: FacilitatorRequest[] = [
  {
    id: "REQ-FAC-DEMO-001",
    facilitatorEmail: FACILITATOR_EMAIL,
    facilitatorName: "Riley Chen",
    type: "Referral Link",
    date: "2026-06-21T10:00:00.000Z",
    program: "Resilience 8-Week",
    classification: "Internal Referral",
    status: "Under Review",
    participantName: "Casey Jordan",
    participantEmail: "casey.jordan@example.com",
    participantPhone: "",
    referralReason: "The participant asked for resilience programme information after a workshop.",
    subject: "",
    message: "Sample facilitator referral request.",
  },
  {
    id: "REQ-FAC-DEMO-002",
    facilitatorEmail: FACILITATOR_EMAIL,
    facilitatorName: "Riley Chen",
    type: "Support",
    date: "2026-06-20T15:30:00.000Z",
    program: "",
    classification: "",
    status: "Link Sent",
    participantName: "",
    participantEmail: "",
    participantPhone: "",
    referralReason: "",
    subject: "Jotform feedback link not received for Career Foundations: Resume Lab",
    message: "Please resend the Jotform feedback form link for session SES-298.",
  },
  {
    id: "REQ-FAC-OTHER-001",
    facilitatorEmail: "other.facilitator@demo.com",
    facilitatorName: "Other Facilitator",
    type: "Referral Link",
    date: "2026-06-22T09:00:00.000Z",
    program: "Career Foundations",
    classification: "External Referral",
    status: "Submitted",
    participantName: "Hidden Participant",
    participantEmail: "hidden@example.com",
    participantPhone: "",
    referralReason: "Should never appear for Riley Chen.",
    subject: "",
    message: "Other facilitator request.",
  },
];

export function ownFacilitatorRequests(
  rows: readonly FacilitatorRequest[],
  email: string | undefined,
) {
  const key = email?.trim().toLowerCase();
  if (!key) return [];
  return rows
    .filter((row) => row.facilitatorEmail.trim().toLowerCase() === key)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function createFacilitatorRequest(
  input: RequestInput,
  identity: { email: string; name: string },
  id: string,
  date: string,
): FacilitatorRequest {
  const data = requestSchema.parse(input);
  return {
    ...data,
    id,
    facilitatorEmail: identity.email.trim().toLowerCase(),
    facilitatorName: identity.name,
    date,
    status: "Submitted",
    program: data.type === "Support" ? "" : data.program,
    classification: data.type === "Support" ? "" : data.classification,
    participantName: data.type === "Support" ? "" : data.participantName.trim(),
    participantEmail: data.type === "Support" ? "" : data.participantEmail.trim(),
    participantPhone: data.type === "Support" ? "" : data.participantPhone.trim(),
    referralReason: data.type === "Support" ? "" : data.referralReason.trim(),
  };
}

const storedFacilitatorRequestSchema = z.object({
  id: z.string().startsWith("REQ-"),
  facilitatorEmail: z.string().email(),
  facilitatorName: z.string(),
  type: z.enum(["Referral Link", "Support"]),
  date: z.string().datetime(),
  program: z.string(),
  classification: z.enum(["Internal Referral", "External Referral"]).or(z.literal("")).default(""),
  status: z.literal("Submitted"),
  participantName: z.string().default(""),
  participantEmail: z.string().default(""),
  participantPhone: z.string().default(""),
  referralReason: z.string().default(""),
  subject: z.string(),
  message: z.string(),
});

export function readFacilitatorRequests(raw: string | null, email: string) {
  const parsed = z.array(storedFacilitatorRequestSchema).safeParse(raw ? JSON.parse(raw) : []);
  if (!parsed.success) throw new Error("Saved facilitator requests could not be read.");
  const key = email.trim().toLowerCase();
  return parsed.data.filter((row) => row.facilitatorEmail === key);
}

export type ChatMessage = {
  id: string;
  threadId: string;
  senderEmail: string;
  senderName: string;
  body: string;
  sentAt: string;
};

export const chatContacts = [
  { id: "morgan-patel", name: "Morgan Patel", role: "Co-facilitator", email: "morgan.patel@demo.com" },
  { id: "taylor-brooks", name: "Taylor Brooks", role: "Facilitator", email: "taylor.brooks@demo.com" },
] as const;

export const seedChatMessages: ChatMessage[] = [
  {
    id: "CHAT-001",
    threadId: "morgan-patel",
    senderEmail: "morgan.patel@demo.com",
    senderName: "Morgan Patel",
    body: "Hi Riley, I have prepared the pair-practice handout for Friday.",
    sentAt: "2026-06-24T09:15:00.000Z",
  },
  {
    id: "CHAT-002",
    threadId: "morgan-patel",
    senderEmail: FACILITATOR_EMAIL,
    senderName: "Riley Chen",
    body: "Thanks, Morgan. Could we leave fifteen minutes for the group debrief?",
    sentAt: "2026-06-24T09:22:00.000Z",
  },
  {
    id: "CHAT-003",
    threadId: "morgan-patel",
    senderEmail: "morgan.patel@demo.com",
    senderName: "Morgan Patel",
    body: "Yes, that timing works. I will update the run-of-show.",
    sentAt: "2026-06-24T09:25:00.000Z",
  },
  {
    id: "CHAT-004",
    threadId: "taylor-brooks",
    senderEmail: "taylor.brooks@demo.com",
    senderName: "Taylor Brooks",
    body: "The sample resume templates worked well for our cohort. Happy to compare notes.",
    sentAt: "2026-06-23T14:10:00.000Z",
  },
];

const chatMessageSchema = z.object({
  id: z.string(),
  threadId: z.string(),
  senderEmail: z.string().email(),
  senderName: z.string(),
  body: z.string().max(1000),
  sentAt: z.string().datetime(),
});

export function readChatMessages(raw: string | null, ownerEmail: string) {
  try {
    const parsed = z.array(chatMessageSchema).safeParse(raw ? JSON.parse(raw) : []);
    if (!parsed.success) return [];
    const owner = ownerEmail.trim().toLowerCase();
    return parsed.data.filter((message) => message.senderEmail === owner);
  } catch {
    return [];
  }
}

export function createChatMessage(
  threadId: string,
  body: string,
  identity: { email: string; name: string },
  id: string,
  sentAt: string,
): ChatMessage {
  const text = body.trim();
  if (!text) throw new Error("Enter a message.");
  if (text.length > 1000) throw new Error("Keep the message under 1,000 characters.");
  if (!chatContacts.some((contact) => contact.id === threadId)) throw new Error("Choose a facilitator.");
  return {
    id,
    threadId,
    senderEmail: identity.email.trim().toLowerCase(),
    senderName: identity.name,
    body: text,
    sentAt,
  };
}

export function facilitatorHead(title: string, description: string) {
  const fullTitle = `${title} · Facilitator · Partner Portal`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
