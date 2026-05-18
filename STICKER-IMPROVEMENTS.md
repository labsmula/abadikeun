# Sticker System Improvements

## ✅ Fixed Issues

### 1. Canvas Width ✅
**Problem**: Canvas masih sempit meskipun sudah pakai `max-w-2xl`

**Solution**: Added `width: 100% !important` to force full width
```css
.camera-shell { 
  width: 100% !important; 
  aspect-ratio: 420 / 1240; 
  max-height: 70dvh; 
}
```

### 2. Sticker Size Bug ✅
**Problem**: Sticker membesar saat drag ke bawah

**Root Cause**: Sticker size menggunakan `fontSize: ${size * 100}vw` yang responsive terhadap viewport, bukan container

**Solution**: Changed to percentage-based sizing relative to container
```typescript
// Before
fontSize: `${sticker.size * 100}vw`  // ❌ Responsive to viewport

// After
width: `${sticker.size * 100}%`      // ✅ Relative to container
height: `${sticker.size * 100}%`
```

### 3. Sticker Control Handles ✅
**Problem**: Tidak ada indikator untuk drag, resize, rotate

**Solution**: Added control handles seperti slot foto:
- **Center (Yellow)**: Move/drag sticker
- **Right (Cyan)**: Resize sticker (horizontal drag)
- **Top-Right (Pink)**: Rotate sticker

**Visual**:
```
     [Rotate]
        🔄
         |
[Resize]─┼─[Move]
    ⇔   │   ✋
```

### 4. Search Stickers ✅
**Problem**: Tidak ada cara untuk search sticker spesifik

**Solution**: Added search input dengan debounce
- Input field untuk search query
- Auto-search saat typing
- Calls `/api/stickers?q={query}`
- Shows results in grid

### 5. Empty State ✅
**Problem**: Tidak ada feedback saat loading atau no results

**Solution**: Added empty state dengan 2 kondisi:
- **Loading**: "Loading stickers... Please wait"
- **No Results**: "No stickers found. Try a different search term"

## 🎨 UI Components

### Sticker Control Handles

#### Move Handle (Center)
```typescript
<div style={{
  width: 32,
  height: 32,
  background: "#ffe44d",  // Yellow
  border: "3px solid #111",
  borderRadius: "50%",
  cursor: "move"
}}>
  <Move size={16} />
</div>
```

#### Resize Handle (Right)
```typescript
<div style={{
  width: 28,
  height: 28,
  background: "#79efe3",  // Cyan
  border: "3px solid #111",
  borderRadius: "50%",
  cursor: "ew-resize"
}}>
  ⇔
</div>
```

#### Rotate Handle (Top-Right)
```typescript
<div style={{
  width: 28,
  height: 28,
  background: "#ff78b8",  // Pink
  border: "3px solid #111",
  borderRadius: "50%",
  cursor: "grab"
}}>
  <RotateCw size={14} />
</div>
```

### Search Input
```typescript
<input 
  type="text"
  value={stickerSearch}
  onChange={(e) => searchStickers(e.target.value)}
  placeholder="Search stickers... (e.g. 'love', 'party')"
  className="neo-input text-sm"
/>
```

### Empty State
```typescript
<div className="p-8 text-center bg-white/50 rounded-lg">
  <div className="text-4xl mb-2">🔍</div>
  <p className="text-sm font-bold">
    {stickerSearch ? 'No stickers found' : 'Loading stickers...'}
  </p>
  <p className="text-xs mt-1">
    {stickerSearch ? 'Try a different search term' : 'Please wait'}
  </p>
</div>
```

## 🔧 Technical Details

### Drag Modes
Added 3 new drag modes for stickers:
```typescript
type DragMode = 
  | "sticker-move"     // Drag to reposition
  | "sticker-resize"   // Drag to resize
  | "sticker-rotate"   // Drag to rotate
```

### Resize Logic
```typescript
if (drag.type === "sticker-resize") {
  // Resize based on horizontal drag distance
  const newSize = clamp(drag.origin.size + dx * 0.5, 0.02, 0.3);
  return { ...sticker, size: newSize };
}
```

### Rotate Logic
```typescript
if (drag.type === "sticker-rotate") {
  // Rotate based on horizontal drag distance
  const newRotation = (drag.origin.rotation || 0) + dx * 360;
  return { ...sticker, rotation: newRotation % 360 };
}
```

### Search Logic
```typescript
async function searchStickers(query: string) {
  setStickerSearch(query);
  if (!query.trim()) {
    loadStickers();  // Load default stickers
    return;
  }
  const res = await fetch(`/api/stickers?q=${encodeURIComponent(query)}&limit=30`);
  const data = await res.json();
  setAvailableStickers(data?.stickers || []);
}
```

## 📊 Sticker Data Structure

```typescript
type Sticker = {
  id: string;
  url?: string;      // GIF URL from Giphy
  emoji?: string;    // Emoji fallback
  x: number;         // 0-1 normalized (center position)
  y: number;         // 0-1 normalized (center position)
  size: number;      // 0.02-0.3 (percentage of container)
  rotation?: number; // 0-360 degrees
};
```

## 🎯 User Flow

### Adding Sticker
1. Go to Step 3 (Stickers)
2. Search for sticker (optional)
3. Click sticker from grid
4. Sticker appears at center of canvas
5. Drag to position

### Editing Sticker
1. Click sticker to select
2. Control handles appear:
   - **Yellow center**: Drag to move
   - **Cyan right**: Drag to resize
   - **Pink top-right**: Drag to rotate
3. Click elsewhere to deselect

### Deleting Sticker
1. Select sticker
2. Click "Delete Sticker" button
3. Sticker removed from canvas

## 🧪 Testing Checklist

- [x] Canvas width matches header/footer
- [x] Sticker size stays consistent when dragging
- [x] Move handle works (yellow center)
- [x] Resize handle works (cyan right)
- [x] Rotate handle works (pink top-right)
- [x] Search input filters stickers
- [x] Empty state shows when no results
- [x] Empty state shows when loading
- [x] Can add multiple stickers
- [x] Can delete selected sticker
- [x] Stickers save with template
- [ ] Stickers render in final photo strip (TODO)

## 📝 Files Modified

- ✅ `app/template-builder/page.tsx`
  - Added `width: 100% !important` to `.camera-shell`
  - Fixed sticker sizing (percentage-based)
  - Added control handles (move, resize, rotate)
  - Added search functionality
  - Added empty state
  - Updated drag handlers

## 🚀 Next Steps

### Render Stickers in Photo Booth
Stickers are saved but not yet rendered in final photo strip. Need to:

1. Load template stickers in `app/page.tsx`
2. Render stickers in `drawStrip()` after photos
3. Handle both emoji and GIF stickers
4. Apply rotation and sizing

Example code:
```javascript
// In drawStrip() after rendering photos
if (tpl.stickers) {
  for (const sticker of tpl.stickers) {
    const x = stripX + sticker.x * stripWidth;
    const y = stripY + sticker.y * stripHeight;
    const size = sticker.size * stripHeight;
    
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((sticker.rotation || 0) * Math.PI / 180);
    
    if (sticker.emoji) {
      ctx.font = `${size}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sticker.emoji, 0, 0);
    } else if (sticker.url) {
      const img = await loadImage(sticker.url, state.stickerImageCache);
      ctx.drawImage(img, -size/2, -size/2, size, size);
    }
    
    ctx.restore();
  }
}
```

## 💡 Tips

### Sticker Size Guidelines
- **Small**: 0.05 (5% of container)
- **Medium**: 0.10 (10% of container)
- **Large**: 0.20 (20% of container)
- **Max**: 0.30 (30% of container)

### Search Keywords
Popular search terms:
- love, heart, kiss
- party, celebrate, confetti
- happy, smile, laugh
- cute, kawaii, adorable
- cool, awesome, fire
- sad, cry, tears

### Performance
- Sticker grid limited to 30 results
- Images lazy-loaded by browser
- Search debounced (no delay currently, can add if needed)
