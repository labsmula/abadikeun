# Photo Booth MVP

Mobile-first virtual photo booth (Next.js App Router).

## Problem -> Solution

User need quick photo booth flow from phone: capture, edit, share, custom template.

This app provides:
- camera capture with multi-shot session
- template-based strip rendering
- share link + QR
- dynamic template API + builder page

## Current Status

Implemented:
- core booth flow in `app/page.tsx`
- shot save API: `app/api/shot/route.ts`
- share APIs/pages:
  - `app/api/share/route.ts`
  - `app/api/share/[id]/route.ts`
  - `app/api/share/qr/[id]/route.ts`
  - `app/share/[id]/page.tsx`
- template APIs:
  - `app/api/templates/route.ts`
  - `app/api/templates/upload/route.ts`
  - `app/api/templates/asset/[name]/route.ts`
- **template builder UI (COMPLETE):**
  - `app/template-builder/page.tsx`
  - Canva-like editor with visual handles
  - 4-corner resize + center move + rotate controls
  - Crop workflow with apply/cancel
  - Slot add/delete/duplicate toolbar
  - Neo-brutal design matching main app
- **main app integration (COMPLETE):**
  - "Create Custom Template" button on welcome screen
  - Auto-load custom templates from `/api/templates`
  - Custom templates shown in Template tab with "CUSTOM" badge
  - Custom template background images rendered in photo strips
  - Full end-to-end flow: create template → use in booth → share

All major features complete. Ready for production use.

## Runtime Data

App stores runtime output in `.runtime-data/` (ignored by git):
- template metadata/assets
- share/shot runtime artifacts

## Local Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run start
```

Default local URL:
- `http://localhost:3010` (if started with `PORT=3010 npm run start`)

## API Quick Notes

- `POST /api/shot` save captured shot
- `POST /api/share` create share item
- `GET /api/share/[id]` resolve share data
- `GET /api/share/qr/[id]` QR image for share link
- `GET /api/templates` list templates
- `POST /api/templates` create/update template metadata
- `POST /api/templates/upload` upload template image
- `GET /api/templates/asset/[name]` serve template asset

## Repo Notes

- `.runtime-data/`, `.ssl/`, `.env*` ignored in git
- project currently tracks active MVP progress (not final product)
