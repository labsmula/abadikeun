# Project Context (Current)

## Product
Photo Booth MVP (Next.js) with mobile-first capture/edit/share flow.

## What is done
- Core booth flow and camera capture integrated in `app/page.tsx`
- Share flow with QR + share page ready
- Dynamic template API routes ready
- Template builder page exists (`/template-builder`) with basic upload + slot mapping interaction

## What is not done yet
Main pending item from latest request:
- Builder must become Canva-like editor UX:
  - upload image -> auto enter canvas editing experience
  - proper transform handles (drag/resize/rotate) with better UX
  - stronger crop workflow (apply/cancel)
  - slot add/delete/duplicate controls
  - UI style must match main app visual language

## Data policy
- Runtime/generated data stored in `.runtime-data/`
- `.runtime-data/` must stay gitignored

## Important files
- `app/page.tsx`
- `app/template-builder/page.tsx`
- `app/api/templates/_lib.ts`
- `app/api/templates/route.ts`
- `app/api/templates/upload/route.ts`
- `app/api/templates/asset/[name]/route.ts`

## Commands
- Dev: `npm run dev`
- Build: `npm run build`
- Start: `PORT=3010 npm run start`
