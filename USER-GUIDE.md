# Photo Booth User Guide

## Overview
Photo Booth MVP adalah aplikasi web mobile-first untuk capture, edit, dan share foto dengan template custom.

## Main Features

### 1. Photo Booth Session
**Flow:**
1. Buka halaman utama (`/`)
2. Pilih jumlah foto (3 atau 6 photos)
3. Tap "Start Session"
4. Izinkan akses kamera
5. Tap "Start Capture"
6. Pose untuk setiap foto (countdown 3-2-1)
7. Review hasil, retake jika perlu
8. Tap "Open Editor"

### 2. Editor
**Tabs:**
- **Template**: Pilih template (built-in atau custom)
- **Text**: Tambah/edit text overlay
- **Sticker**: Tambah emoji stickers
- **Style**: Ubah warna dan filter

**Actions:**
- Drag text/sticker untuk reposition
- Edit text content, color, size, font
- Apply filter (Normal, B&W, Warm, Cool, Fade, Pop)
- Customize template colors

### 3. Finish & Share
**Options:**
- **Download**: Save image ke device
- **Share**: Generate link + QR code
- **Print**: Print-ready output
- **New Session**: Start over

### 4. Create Custom Template
**Access:**
- Dari welcome screen, tap "✨ Create Custom Template"
- Atau langsung ke `/template-builder`

**Steps:**
1. Upload design image
2. Adjust photo slots:
   - Drag center handle untuk move
   - Drag corner handles untuk resize
   - Drag right handle untuk rotate
3. Add/duplicate/delete slots via toolbar
4. Crop background (optional)
5. Set template name
6. Save template
7. Template langsung available di main app

## Custom Template Creation

### Design Guidelines
**Recommended specs:**
- Aspect ratio: 6:7 (portrait)
- Resolution: 1200x1400px atau lebih
- Format: JPG, PNG, WebP
- File size: < 10MB

**Design tips:**
- Leave space untuk photo slots
- High contrast untuk readability
- Consider slot borders (akan ada border hitam)
- Test dengan sample photos

### Slot Configuration
**Best practices:**
- 3 slots: Classic photo strip
- 4-6 slots: Grid layout
- 1-2 slots: Feature photos
- Max 8 slots supported

**Positioning:**
- Normalized coordinates (0-1)
- x, y: top-left corner
- w, h: width/height
- rotation: degrees (0-360)

### Template Workflow
```
Upload Image
    ↓
Enter Canvas Editor
    ↓
Position Slots (drag/resize/rotate)
    ↓
Add/Remove Slots (toolbar)
    ↓
Crop Background (optional)
    ↓
Set Name & Save
    ↓
Use in Main App
```

## Share Flow

### Generate Share Link
1. Finish booth session
2. Tap "Share" button
3. QR code + link generated
4. Options:
   - Copy link
   - Native share (WhatsApp, etc)
   - Show QR for scanning

### View Shared Photo
- Open share link: `/share/[id]`
- View photo strip
- Download option available
- No login required

## Technical Notes

### Browser Support
**Recommended:**
- Chrome/Safari (mobile & desktop)
- Edge (desktop)

**Not supported:**
- Telegram in-app browser (camera blocked)
- Old browsers without getUserMedia API

### Camera Permissions
**If camera blocked:**
1. Tap 🔒 icon di address bar
2. Camera → Allow
3. Reload page

**Common issues:**
- Camera busy: Close other apps using camera
- No camera found: Check device has camera
- Permission denied: Grant permission in browser settings

### Storage
**Runtime data:**
- Templates: `.runtime-data/templates/`
- Shots: `.runtime-data/shots/`
- Shares: `.runtime-data/shares/`

**Note:** Runtime data not tracked in git

## Tips & Tricks

### Photo Quality
- Good lighting essential
- Use mirror toggle untuk preview
- Light toggle untuk extra brightness
- Retake unlimited times

### Template Selection
- Built-in templates: 8 preset designs
- Custom templates: Marked with "CUSTOM" badge
- Switch templates anytime in editor
- Changes apply immediately

### Text & Stickers
- Drag to reposition
- Multiple text layers supported
- Emoji stickers dari palette
- Custom text dengan font options

### Sharing
- Share link valid permanently
- QR code untuk easy scanning
- Native share untuk social media
- Download untuk offline use

## Troubleshooting

**Camera not working?**
- Check browser permissions
- Close other camera apps
- Try different browser
- Reload page

**Upload failed?**
- Check file size (< 10MB)
- Verify format (JPG/PNG/WebP)
- Check internet connection
- Try smaller image

**Template not showing?**
- Reload main app page
- Check `/api/templates` response
- Verify template saved successfully
- Check browser console for errors

**Share link broken?**
- Check share ID valid
- Verify share data exists
- Try regenerating share link

## Pricing (Example)
- 3 Photos: Rp25k
- 6 Photos: Rp40k

*Note: Pricing display only, no payment integration in MVP*

## Support
For issues or questions, check:
- Browser console for errors
- Network tab for API failures
- `.runtime-data/` folder permissions
- Server logs for backend issues

## Future Enhancements (Roadmap)
Possible additions:
- Video booth mode
- GIF export
- Boomerang effects
- Face filters
- Background removal
- Multi-user sessions
- Payment integration
- Analytics dashboard
- Template marketplace
- Batch printing
- Event management

Current version: MVP (all core features complete)
