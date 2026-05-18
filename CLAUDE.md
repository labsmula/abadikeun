# Project Context (Current)

## Product
Photo Booth MVP (Next.js) with mobile-first capture/edit/share flow.

## What is done
- Core booth flow and camera capture integrated in `app/page.tsx`
- Share flow with QR + share page ready
- Dynamic template API routes ready
- **Template builder page (`/template-builder`) — COMPLETE Full-Screen Step-by-Step:**
  - ✅ Full-screen mobile-first design (matches photo booth UX)
  - ✅ Step-by-step wizard: Upload → Slots → Crop → Preview → Save
  - ✅ Visual progress indicator (5 dots)
  - ✅ Touch-optimized controls
  - ✅ 4-corner resize + center move + rotate handles
  - ✅ Crop workflow with visual guides
  - ✅ Preview mode before save
  - ✅ Neo-brutal UI style matching main app
  - ✅ Auto-redirect to main app after save
- **Main app integration — COMPLETE:**
  - ✅ "Create Custom Template" button on welcome screen
  - ✅ Auto-load custom templates from API
  - ✅ Custom templates displayed in Template tab with "CUSTOM" badge
  - ✅ Custom template images rendered in photo strip (no borders)
  - ✅ Slot rotation support for custom templates
  - ✅ Crop settings applied correctly
  - ✅ Seamless integration with existing booth flow
- **GIF Stickers — COMPLETE:**
  - ✅ Giphy API integration (`/api/stickers`)
  - ✅ GIF stickers in Editor → Sticker tab
  - ✅ Drag & drop GIF stickers on photos
  - ✅ GIF rendering in final output
  - ✅ Fallback to emoji if no API key
  - ✅ Setup guide in `GIPHY-SETUP.md`
  - ✅ Usage guide in `STICKER-GUIDE.md`

## What is not done yet
No major pending items. All core features complete and production-ready.

## How to Use

### Template Builder:
1. Main app → "✨ Create Custom Template"
2. Step 1: Upload design image
3. Step 2: Position photo slots (drag/resize/rotate)
4. Step 3: Crop background (optional)
5. Step 4: Preview
6. Step 5: Name & save
7. Auto-redirect to main app

### Stickers:
1. Capture photos
2. Open Editor
3. Click "Sticker" tab (3rd tab)
4. Click GIF/emoji sticker
5. Drag to position
6. Finish → sticker in final image

**Note**: GIF stickers require Giphy API key in `app/api/stickers/route.ts`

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
