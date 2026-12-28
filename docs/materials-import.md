# Materials import (OneDrive shortcuts)

SharePoint stays the source of truth. The LMS only keeps a **catalog** (titles + folder links). To refresh that catalog without a private mirror repo:

1. In SharePoint, open the course document library and choose **Dodaj prečac servisu OneDrive**.
2. Wait for the OneDrive desktop app to sync the shortcut locally.
3. Point the import script at that sync root and re-run when folders change.

## Setup (once)

1. Install **Microsoft OneDrive** (Mac App Store or [microsoft.com/onedrive](https://www.microsoft.com/microsoft-365/onedrive/download)) and sign in with `@arhitekt.hr`.
2. In SharePoint, for each course library: **Dodaj prečac servisu OneDrive**.
3. Wait until shortcuts appear under **Moj OneDrive** in the web UI ([arhitektzg-my.sharepoint.com](https://arhitektzg-my.sharepoint.com/my)).
4. Copy config and set your sync path:

```bash
cp materials-import.config.example.json materials-import.config.json
```

Edit `materials-import.config.json`:

| Field | Meaning |
|--------|---------|
| `onedriveRoot` | macOS path where shortcuts sync (under `~/Library/CloudStorage/…`) |
| `onedriveRootCandidates` | Fallback paths the script tries if `onedriveRoot` is empty |
| `usePresets` | When `true`, uses `materials-import-presets.json` for all I. sem courses |
| Per-course overrides | Optional `courses[]` entries to patch SharePoint URLs or paths |

Course folder names are matched automatically to presets (`materials-import-presets.json`) — aliases include e.g. “Nosive konstrukcije I”.

List what OneDrive actually synced:

```bash
npm run import:materials:discover
```

`materials-import.config.json` is gitignored — local paths only; presets and generated `src/data/materials/*.ts` are committed.

## Regenerate course materials

```bash
npm run import:materials
```

This writes `src/data/materials/<courseId>.ts`. Commit those generated files so classmates get the catalog without running the import themselves.

## Add another course

Duplicate a block under `courses` in the config: set `courseId` to match `src/data.ts`, add collection entries, then run the import and wire the course in `data.ts`:

```ts
import { materialFolders, materials } from "./data/materials/your-course-id";

// in courses array:
materialFolders: [...materialFolders],
materials: materials as Material[],
```

## Optional filters

If a collection sets `excludePathPattern` (string), PDF paths containing that substring are skipped — useful for large archived subfolders you do not want in the student list.

## Later (Phase 4)

After faculty approval, the same folder layout can be crawled with Microsoft Graph instead of a local sync. OneDrive shortcuts are a **Phase 1 publisher workflow**, not something the browser can read without sign-in.