# Phase 3 — Faculty pitch

Status: planned  
Audience: faculty, student services, IT, and the data protection officer  
Goal: show that the student pilot worked, and ask for official cooperation

## Purpose

After the site is proven useful, present it as a proposal. The ask is approval to connect the school Microsoft tenant, keep SharePoint as a source of truth, and add a real assignment and grading workflow.

This phase produces the presentation and the decision packet. It does not yet turn on production sync.

## Story to tell

1. The current SharePoint site holds presentations and student-services news, but it is heavy to use and has no grading system.
2. Students already have school Microsoft accounts.
3. A student prototype made courses, materials, deadlines, news, projects, and restaurant info easier to reach.
4. The pilot showed demand, and also showed the limit: without official access, materials and news must be maintained by hand.
5. Microsoft Graph can legally sync SharePoint after tenant admin consent.
6. Grades and enrollment need school ownership, GDPR care, and a teacher workflow.

## What to show

- Live or recorded walkthrough of login, home, course cards, materials, assignments, grades
- Side-by-side: current SharePoint path vs prototype path
- Pilot evidence from Phase 2
- Clear split of systems:
  - SharePoint: slides, news, possibly restaurant posts
  - LMS: course navigation, assignments, submissions, grades display
- What you need from the school, not a demand to replace every existing tool on day one

## The ask

Request a decision on:

- Permission to register an Entra app, or IT registering it
- Admin consent for login plus least-privilege SharePoint access (`Sites.Selected`)
- Which sites and libraries are in scope
- Where official course membership and semester data live
- Where official grades live today
- Whether Teams for Education / School Data Sync is in use
- Whether a student-built system may process real student data
- Hosting, retention, and EU data location
- Who owns teacher workflows after launch

## What faculty should hear about legality

- Official connection uses Microsoft Graph and Entra ID
- Access is granted by school admins, per site
- Students keep using school Microsoft accounts
- Files can stay in SharePoint
- Grades are personal data under GDPR
- The school remains the data controller
- Scraping, shared passwords, and unofficial gradebooks are out

## Presentation outline

1. Problem: current student journey on SharePoint
2. Pilot product: home, course, materials, assignments, grades
3. Evidence: usage and student feedback
4. What stayed manual
5. Proposed official architecture
6. Privacy, access, and hosting
7. Phased rollout
8. Decision and next meeting with IT

## Success criteria

- Faculty understand the student problem and the pilot result
- IT understands the consent and permission request
- Data protection understands what personal data would appear
- There is a named next step: sandbox tenant, site access, or a formal no
- The pitch does not claim the prototype is already an official LMS

## Open sections to fill in

### Visual inspiration

-

### Main flows

-

### Defined domains

-

### Slide list

-

### Speaker notes

-

### Decision log

-

### Out of scope

-
