# PartnerHub Workspace

Here’s a detailed prompt you can give to Lovable to create the Partner Portal:

Prompt for Lovable

Build a modern, responsive Salesforce Experience Cloud Partner Portal for two partner personas: Life Coaches and Facilitators. The portal should have role-based access, dashboards, reporting, and record management capabilities.

Overall Flow

User logs into the Salesforce Experience Cloud Partner Portal.

Authentication and audience rules determine the user's persona.

Based on the persona, users are directed to either:

Life Coach Workspace

Facilitator Workspace

User Personas

1. Life Coach

Life Coaches manage referrals, participants, programs, outcomes, and coaching progress.

Navigation

Dashboard

Referrals

Participants

Programs

Outcomes

Coaching Progress

Reports

Components

Referral Management

Controller: PartnerPortalReferralController

Objects:

Referral

Account / Person Account

Program / Cohort

Features:

View referrals

Search and filter referrals

View participant details

View assigned programs/cohorts

Create and edit referrals (if permissions allow)

Progress Tracking

Controller: PartnerPortalProgressController

Objects:

Life Coach Progress Outcomes

Life Coach

Features:

Record participant progress

Update outcome metrics

View coaching history

Track milestones and completion status

Filter by participant and cohort

Reports & Dashboard

Provide:

Number of referrals

Active participants

Program completion rates

Outcome progress metrics

Recent activity

Export capability

Facilitator Workspace

Facilitators manage live sessions, attendance, and feedback.

Navigation

Dashboard

Sessions

Attendance

Feedback

Reports

Session Management

Controller: PartnerPortalSessionController

Objects:

LearnUpon Live Sessions

Session Attendance

Features:

View assigned sessions

Session details

Upcoming sessions calendar

Attendance tracking

Search and filters

Feedback Management

Controller: PartnerPortalFeedbackController

Object:

Session Feedback

Features:

View feedback records

Participant ratings

Comments and notes

Feedback analytics

Filters by session and date

Internal Reports and Dashboards

Both personas should have access to role-specific dashboards.

Include:

KPI Cards

Active Participants

Referrals Created

Sessions Conducted

Attendance Rate

Program Completion Rate

Average Feedback Rating

Charts

Progress over time

Session attendance trends

Outcome completion trends

Feedback score distribution

Tables

Recent activities

Upcoming sessions

Participants requiring follow-up

Role-Based Access

Life Coach

Can access:

Referrals

Participants

Programs

Progress Outcomes

Reports

Cannot access facilitator-specific data.

Facilitator

Can access:

Live Sessions

Attendance

Feedback

Reports

Cannot access life coach-specific data.

UI Requirements

Design a professional Experience Cloud portal with:

Clean, modern Salesforce Lightning design

Responsive layout for desktop and tablet

Left sidebar navigation

Top header with profile menu and notifications

Dashboard home page

Search and filters throughout

Pagination and sorting for tables

Card-based widgets

Data tables with inline actions

Charts and analytics

Dark and light mode support

Technical Requirements

Salesforce Experience Cloud

Audience-based navigation

Authentication and role-based permissions

Apex Controllers:

PartnerPortalReferralController

PartnerPortalProgressController

PartnerPortalSessionController

PartnerPortalFeedbackController

Lightning Web Components (LWC)

Dynamic dashboards

Secure record sharing and field-level security

Mobile responsive

The portal should feel like a unified partner workspace where Life Coaches focus on participant progress and referrals, while Facilitators focus on session management and feedback, with both personas having access to dashboards and reporting tailored to their responsibilities.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4e16427b-d8bc-40fb-8f64-19fda66764ac).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
