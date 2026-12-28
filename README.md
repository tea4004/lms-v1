# LMS v1

Unofficial student LMS for a European college that currently uses Microsoft SharePoint as a heavy HTML portal: course presentations, student-services news, and no grading system. School email is on Microsoft 365.

This repo starts as planning docs plus a Phase 1 UI prototype. Add visual inspiration, main flows, and defined domains in each phase file.

## Prototype

```bash
npm install
npm run dev
```

Visual direction: Apple Human Interface Guidelines — sidebar on desktop, tab bar on mobile, grouped lists, standalone web app.

Course material lists are generated from **OneDrive shortcuts** to SharePoint folders (see [materials import](docs/materials-import.md)).

**Pilot deploy:** [deploy-pilot.md](docs/deploy-pilot.md) — GitHub Pages workflow or Cloudflare Pages.

## Phases

1. [Phase 1 — Student prototype](docs/phase-1-student-prototype.md)  
   Build the site and design the LMS model. Materials stay as SharePoint links.

2. [Phase 2 — Classmate pilot](docs/phase-2-classmate-pilot.md)  
   Get students using it and collect evidence.

3. [Phase 3 — Faculty pitch](docs/phase-3-faculty-pitch.md)  
   Present the pilot and ask for official cooperation.

4. [Phase 4 — Official integration](docs/phase-4-official-integration.md)  
   After approval: Entra login, Graph sync, assignments, and grades.

## Current constraint

Live pull from the school SharePoint needs tenant admin consent. Until then, the site is a student companion: designed by you, filled in by students, linked to SharePoint.
