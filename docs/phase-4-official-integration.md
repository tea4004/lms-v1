# Phase 4 — Official integration

Status: blocked until school approval  
Audience: IT, faculty, student services, data protection, then all students  
Goal: turn the proven student site into an official LMS connected to Microsoft 365

## Purpose

After the pitch is accepted, connect the school tenant legally and replace manual material/news upkeep with sync. Add a real assignment and grading process owned by the institution.

## Official connection

Use Microsoft Graph and Microsoft Entra ID.

Required school actions:

- App registration in the school tenant
- Admin consent
- Least-privilege access, preferably `Sites.Selected`
- Explicit grant on the course and student-services sites
- Confirmation of roster and grade sources

Student login:

- School Microsoft account only
- Tenant-restricted
- Minimal scopes: `openid`, `profile`, `email`, plus only the Graph permissions required

## Live SharePoint sync

SharePoint document libraries remain the source of truth for PPTs.

Sync pattern:

1. Initial crawl with Graph delta query  
   `GET /sites/{siteId}/drive/root/delta`
2. Store `@odata.deltaLink`
3. Subscribe to drive change notifications
4. On webhook, acknowledge quickly, then run delta
5. Renew subscriptions
6. Run a daily delta check in case a notification is missed

Cache metadata in the LMS: title, folder, modified date, thumbnail. Fetch preview or file access when a student opens an item.

Preview:

- Thumbnails: `GET /drives/{driveId}/items/{itemId}/thumbnails`
- Embeddable preview: `POST /drives/{driveId}/items/{itemId}/preview`
- Create preview URLs on the server, for the signed-in student
- Do not reuse one user’s preview URL for another user

News:

- SharePoint news pages via Graph site pages, or the Site Pages list if custom fields are needed

## What can be pulled vs what the LMS still owns

| Content | Official source | LMS role |
|---|---|---|
| Login | Entra ID | Session and roles |
| Course membership | SIS, School Data Sync, Teams classes, or a maintained list | Show “my courses” |
| Current semester | SIS / `educationTerm` if available, otherwise school-maintained data | Home heading |
| Learning materials | SharePoint libraries | List, preview, sync |
| News | SharePoint news | Home feed |
| Restaurant info | SharePoint list/page or canteen source | Home widget |
| Projects to-do | Planner, To Do, or LMS/list | Home widget |
| Assignments | LMS, SharePoint lists, or Teams Assignments if already used | Table, peek, submit |
| Submissions | LMS storage or controlled SharePoint write-back | Submission cell |
| Grades | Teacher workflow in LMS, or Teams education APIs if already used | Assignment row + grades page |

Microsoft education assignment APIs apply only if classes and grading already live in Teams for Education. If they do not, the LMS must provide assignments and grades. SharePoint does not already have that system.

## GDPR and institutional rules

- School is the data controller
- Grades, submissions, and enrollments are personal data
- Lawful basis, retention, and access rules come from the college
- Microsoft 365 use sits under the school’s existing processor terms; a new LMS host needs its own review
- EU hosting
- Students see only their courses and their own submissions/grades
- Teachers see the classes they teach
- Audit who changed grades
- No production use of real student data before approval

## Rollout order

1. Test tenant and one sandbox SharePoint site
2. Official login
3. Read one course library and show PPT list + preview
4. Delta sync
5. News pull
6. Official course membership
7. Teacher assignment and grading workflow
8. Wider semester rollout

## Success criteria

- Students sign in with school mail
- Home shows the correct semester and enrolled courses
- New PPTs appear without students pasting links
- Preview works for allowed files
- Assignments can be submitted
- Grades appear on the assignment row and the grades page
- News, projects, and restaurant info stay current
- Access matches school permissions
- IT and data protection have signed off

## Open sections to fill in

### Visual inspiration

-

### Main flows

-

### Defined domains

-

### Graph endpoints and permissions

-

### Hosting and environments

-

### Teacher and admin flows

-

### Out of scope

-
