# Template Builder Guide

## Overview
Template Builder adalah Canva-like editor untuk membuat custom photo booth templates dengan visual interface yang intuitif.

## Features

### 1. Welcome Screen
- Upload design image untuk memulai
- Auto-enter canvas editing setelah upload berhasil

### 2. Canvas Editor
Visual editor dengan Neo-brutal design style:

#### Transform Controls per Slot:
- **4 Corner Handles** (hijau): Resize dari corner manapun
- **Center Handle** (kuning): Move/drag slot position
- **Right Handle** (pink): Rotate slot

#### Toolbar Actions:
- **Add Slot**: Tambah photo slot baru (max 8)
- **Duplicate**: Duplicate selected slot
- **Delete**: Hapus selected slot (min 1 slot required)
- **Crop**: Enter crop mode untuk background image
  - Drag crop area untuk reposition
  - Resize handle di corner kanan bawah
  - Apply/Cancel buttons

#### Settings Panel:
- Template name input
- Photo count slider (1-8 slots)
- Background image upload/replace

### 3. Selection System
- Click slot untuk select
- Selected slot ditandai dengan:
  - Border biru solid (vs dashed cyan untuk unselected)
  - Background highlight biru muda
  - Label "Slot N" dengan background biru

### 4. Save Template
- Save button di bottom
- Template tersimpan ke `.runtime-data/templates/`
- Langsung available di main app Template tab

## Usage Flow

1. **Start**: Buka `/template-builder`
2. **Upload**: Click "Upload Design" dan pilih image
3. **Edit Slots**:
   - Click slot untuk select
   - Drag center handle untuk move
   - Drag corner handles untuk resize
   - Drag right handle untuk rotate
   - Use toolbar untuk add/duplicate/delete
4. **Crop (optional)**:
   - Click "Crop" button
   - Adjust crop area
   - Click "Apply Crop" atau "Cancel"
5. **Configure**:
   - Set template name
   - Adjust photo count jika perlu
6. **Save**: Click "Save Template"
7. **Use**: Buka main app → Template tab → pilih template baru

## Technical Details

### Coordinate System
- Normalized coordinates (0-1 range)
- x, y: top-left position
- w, h: width/height
- rotation: degrees (0-360)

### Data Structure
```typescript
type Slot = {
  id: string;
  x: number;      // 0-1
  y: number;      // 0-1
  w: number;      // 0-1
  h: number;      // 0-1
  rotation?: number; // degrees
};

type Template = {
  id: string;
  name: string;
  photoCount: number;
  slots: Slot[];
  templateImageUrl?: string;
  // ... other fields
};
```

### Storage
- Templates: `.runtime-data/templates/index.json`
- Assets: `.runtime-data/templates/assets/`

## Design Philosophy

### Neo-Brutal Style
- Bold 4px borders (#111)
- Strong shadows (8-10px offset)
- Bright accent colors
- High contrast
- Playful but functional

### UX Principles
- Visual feedback immediate
- No hidden controls
- Clear selection state
- Undo-friendly (crop cancel)
- Mobile-friendly touch targets

## Tips

1. **Slot Positioning**: Start dengan default layout, adjust per kebutuhan
2. **Crop First**: Crop background dulu sebelum arrange slots
3. **Test on Main App**: Save dan test di main booth flow
4. **Photo Count**: Match dengan expected use case (3 slots = classic strip)
5. **Rotation**: Use sparingly, dapat affect photo orientation

## Troubleshooting

**Upload gagal?**
- Check file size (max ~10MB recommended)
- Supported: jpg, png, webp
- Check `.runtime-data/templates/assets/` permissions

**Slot hilang?**
- Check photo count slider
- Slots beyond photoCount hidden (not deleted)

**Save error?**
- Check `.runtime-data/templates/` writable
- Validate template name (alphanumeric + dash)

**Template tidak muncul di main app?**
- Reload main app page
- Check `/api/templates` response
- Verify `index.json` updated

## Future Enhancements (Optional)

Possible additions:
- Text layer support
- Sticker/decoration placement
- Color scheme picker
- Template preview with sample photos
- Undo/redo stack
- Keyboard shortcuts
- Grid/snap guides
- Multi-select slots
- Layer ordering (z-index)

Current implementation covers core MVP requirements.
