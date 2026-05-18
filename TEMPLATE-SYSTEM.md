# Template Management System

## 🎨 Overview

Sistem template yang lengkap dengan fitur:
- **Template Gallery** - Browse semua template (built-in + custom)
- **Edit Template** - Edit template built-in dan custom
- **Create from Image** - Buat template dari gambar background
- **Create from Scratch** - Buat template dengan background warna solid
- **Delete Custom Templates** - Hapus template custom (built-in tidak bisa dihapus)

## 📁 File Structure

```
app/
├── templates/
│   └── page.tsx              # Template gallery page
├── template-builder/
│   └── page.tsx              # Template editor (create/edit)
├── api/
│   └── templates/
│       ├── route.ts          # CRUD API (GET, POST, DELETE)
│       ├── upload/route.ts   # Upload background image
│       └── _lib.ts           # Helper functions
└── page.tsx                  # Main photo booth (updated link)
```

## 🚀 User Flow

### 1. Access Template Gallery
- Main page → Click "🎨 Manage Templates"
- URL: `/templates`

### 2. Create New Template

#### Option A: From Image
1. Click "Create from Image"
2. Upload background image (6:7 ratio recommended)
3. Position photo slots on the image
4. Adjust crop area (optional)
5. Preview and save

#### Option B: From Scratch
1. Click "Create from Scratch"
2. Choose background color
3. Position photo slots
4. Preview and save

### 3. Edit Existing Template
1. In gallery, click "Edit" on any template
2. Modify slots, colors, or background
3. Save changes

### 4. Delete Custom Template
1. In gallery, click "Del" on custom template
2. Confirm deletion
3. Template removed from system

## 🔧 Technical Details

### Canvas Aspect Ratio Fix
**Problem**: Template builder canvas had different aspect ratio than final render
**Solution**: Updated canvas to use `aspect-ratio: 420 / 1240` (same as final render strip)

```css
.camera-shell { 
  aspect-ratio: 420 / 1240; 
  max-height: 70dvh; 
}
```

### Photo Rendering Fix
**Problem**: Photos not appearing in correct slot positions
**Solution**: 
1. Render background first
2. Render border
3. Render photos LAST with independent clipping regions

```javascript
// Each photo gets its own save/restore context
ctx.save();
ctx.beginPath();
ctx.rect(x, y, w, h);  // Clip to slot
ctx.clip();
drawImageCover(ctx, img, x, y, w, h);
ctx.restore();
```

### Template Types

#### Built-in Templates
- Source: `"built-in"`
- Cannot be deleted
- Can be edited (creates new version)
- No background image
- Uses decorative patterns (sparkle, hearts, etc.)

#### Custom Templates (Image-based)
- Source: `"image-map"`
- Can be deleted
- Has `templateImageUrl`
- Supports crop settings via `canvasMeta`

#### Custom Templates (Color-based)
- Source: `"built-in"` (but custom created)
- Can be deleted
- No background image
- Uses solid color background

## 📡 API Endpoints

### GET /api/templates
Get all templates
```javascript
const res = await fetch('/api/templates');
const { templates } = await res.json();
```

### GET /api/templates?id={id}
Get single template
```javascript
const res = await fetch('/api/templates?id=tpl-my-template');
const { template } = await res.json();
```

### POST /api/templates
Create or update template
```javascript
const res = await fetch('/api/templates', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    id: 'tpl-my-template',
    name: 'My Template',
    photoCount: 3,
    source: 'image-map',
    bg: '#f5dbe6',
    slots: [
      { id: 'slot-1', x: 0.1, y: 0.1, w: 0.8, h: 0.2, rotation: 0 }
    ],
    templateImageUrl: '/api/templates/asset/bg.jpg',
    canvasMeta: { bg: { url: '...', crop: {...} } }
  })
});
```

### DELETE /api/templates?id={id}
Delete template
```javascript
const res = await fetch('/api/templates?id=tpl-my-template', {
  method: 'DELETE'
});
```

## 🎯 URL Parameters

### /template-builder
- `?mode=create` - Create from scratch
- `?mode=upload` - Create from image
- `?edit={templateId}` - Edit existing template

Examples:
- `/template-builder?mode=create`
- `/template-builder?mode=upload`
- `/template-builder?edit=tpl-goodnight-blue`

## 🎨 UI Components

### Template Gallery Card
```
┌─────────────────────────────┐
│ [Preview] │ Template Name   │
│  Image    │ [BUILT-IN] [3]  │
│           │ [Edit] [Del]    │
└─────────────────────────────┘
```

### Template Builder Steps

#### Mode: Create from Image
1. **Upload** - Choose background image
2. **Slots** - Position photo slots
3. **Crop** - Adjust crop area
4. **Preview** - See final result
5. **Save** - Name and save

#### Mode: Create from Scratch
1. **Slots** - Position slots + choose color
2. **Preview** - See final result
3. **Save** - Name and save

## 🐛 Fixes Applied

### 1. Canvas Size Mismatch
- **Before**: `min-height: 52dvh` (arbitrary height)
- **After**: `aspect-ratio: 420 / 1240` (matches final render)

### 2. Photo Positioning
- **Before**: Photos rendered with wrong clipping region
- **After**: Each photo has independent clip region

### 3. Template Management
- **Before**: Only "Create Custom Template" button
- **After**: Full gallery with edit/delete capabilities

### 4. Built-in Template Editing
- **Before**: Built-in templates hardcoded, cannot edit
- **After**: All templates editable, creates new version

## 📝 Data Structure

### Template Object
```typescript
{
  id: string;                    // Unique identifier
  name: string;                  // Display name
  source: 'built-in' | 'image-map';
  layout: 'single' | 'double';
  photoCount: number;            // Number of photo slots
  bg: string;                    // Background color
  accent: string;                // Accent color
  text: string;                  // Text color
  stripBg: string;               // Strip background color
  border: string;                // Border color
  slotStyle: string;             // Slot style
  slots: Slot[];                 // Photo slot positions
  textBlocks: TextBlock[];       // Text overlays
  decor: string;                 // Decoration style
  templateImageUrl?: string;     // Background image URL
  canvasMeta?: {                 // Editor metadata
    bg?: {
      url: string;
      crop: { x, y, w, h };
    }
  };
}
```

### Slot Object
```typescript
{
  id: string;
  x: number;      // 0-1 normalized
  y: number;      // 0-1 normalized
  w: number;      // 0-1 normalized
  h: number;      // 0-1 normalized
  rotation?: number;  // degrees
}
```

## ✅ Testing Checklist

- [ ] Create template from image
- [ ] Create template from scratch
- [ ] Edit built-in template
- [ ] Edit custom template
- [ ] Delete custom template
- [ ] Photos render in correct positions
- [ ] Canvas aspect ratio matches final render
- [ ] Background color picker works
- [ ] Crop tool works
- [ ] Rotation works
- [ ] Gallery shows all templates
- [ ] Navigation works (back buttons, etc.)
