# Phase 1 — Student prototype

Status: planned  
Audience: you, then a few classmates who help fill content  
Goal: a working unofficial LMS that is useful even with no SharePoint API access

## Purpose

Build your own site first. The current school SharePoint is a heavy HTML portal with course presentations and student-services news, and it has no grading system. Emails are on Microsoft 365.

This phase proves the product shape:

- Login
- Home with semester heading and course cards
- Course pages with learning materials, assignments, and grades
- News, ongoing projects to-do, and student restaurant info

SharePoint stays the place where files already live. The prototype is the map and the workflow.

## What this phase is allowed to do

- Design and host an independent website
- Use dummy data, then real course names and public or student-known information
- Link out to SharePoint files and pages students can already open
- Collect manual input from a small student group
- Test Microsoft login only against a personal or developer Microsoft 365 tenant

## What this phase does not do

- Register an app in the school tenant
- Request admin consent
- Scrape the school SharePoint with logged-in sessions
- Copy the college PPT archive onto your server
- Store classmates’ official grades
- Present the site as an official school system

On most school tenants, a student-made app that asks for SharePoint access stops at “Need admin approval.” Live sync waits for Phase 4.

## Product surfaces to design

### Login

- School-looking sign-in screen
- For the prototype: local accounts, invite links, or Microsoft login on a test tenant
- Later official login: school Microsoft account only, restricted to the school tenant

### Home

- Heading: which semester the student is on
- Course cards for that semester
- News from student services
- Ongoing projects to-do list
- Student restaurant info

### Course page

Three sections:

1. Learning materials — list of PPTs, preview or “open in SharePoint”, download/open action
2. Assignments — table with title, description peek/modal, submission cell, grade cell
3. Grades — same grades as the assignment rows, in a dedicated view

## Data you must design yourself

SharePoint today does not provide this LMS model. Define at least:

- Student
- Semester
- Course
- Enrollment / “my courses”
- Material item (title, week, SharePoint URL, optional thumbnail)
- Assignment (title, description, due date, course)
- Submission (student, assignment, file or link, timestamp, status)
- Grade (student, assignment, value, feedback, visibility)
- News item
- Project task
- Restaurant entry (hours, menu, date, source link)

## Content sources in this phase

| Content | Source in Phase 1 | Notes |
|---|---|---|
| UI, navigation, layouts | You design | Full product work |
| Course list and semester | You / classmates type in | SharePoint usually does not know “semester 4” |
| PPT titles and links | SharePoint folder links + catalog from **OneDrive shortcuts** (`npm run import:materials`) | Do not re-upload the archive |
| PPT preview inside the LMS | Usually unavailable | Open in SharePoint |
| Assignment titles, descriptions, deadlines | Manual | Often currently in email, chat, or PDFs |
| Submissions | Prototype upload, or “submit via existing channel” | Keep it simple |
| Grades | Optional personal notebook only | No class gradebook run by students |
| News | Manual blurbs or links | Later: SharePoint news |
| Projects to-do | Manual | Student team maintains |
| Restaurant info | Manual or public link | Later: list/page pull if allowed |

Rough split for version 1:

- 70–80% designed by you: UI, structure, assignment workflow, home widgets
- 20–30% gathered by students: links, deadlines, news, restaurant
- 0% live-synced from school SharePoint

## Legal and trust rules for the prototype

- Link to SharePoint; keep access control on Microsoft’s side
- Do not ask for school passwords
- Do not scrape intranet HTML
- Do not copy copyrighted lecture files into a public host
- Label the site unofficial
- Keep personal data minimal
- Use EU-friendly hosting if any real student data is stored

## Success criteria

- A classmate can sign in, see the current semester, and open a course
- Each demo course has materials, assignments, and a grades view
- Home shows news, projects, and restaurant info
- Materials open the real SharePoint file in one click
- The site is usable on a laptop and a phone
- You can add a course without editing code

## Open sections to fill in

### Visual inspiration

- Apple Human Interface Guidelines: system type, grouped lists, large titles, tint actions
- Sidebar navigation on desktop; tab bar on mobile with safe-area insets
- Segmented controls for course sections; sheet-style detail on small screens
- Standalone web app manifest for add-to-home-screen

### Main flows

-

### Defined domains

-

### Pages and components

- Login
- App shell with left navigation
- Home: semester heading, course cards, news, projects, restaurant
- Course: materials list with preview, assignments table with description peek and submit, grades view

### Tech stack

- Vite, React, TypeScript
- Client-side prototype data; no school SharePoint API in this phase

### Out of scope

-
