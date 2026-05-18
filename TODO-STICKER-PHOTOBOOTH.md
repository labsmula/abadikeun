# TODO: Photo Booth Sticker System Upgrade

## 🎯 Remaining Tasks

### 1. Render Template Stickers in Final Photo Strip ⚠️ CRITICAL
**File**: `app/page.tsx`
**Location**: `drawStrip()` function, after rendering photos

**Current State**: Template stickers are saved but NOT rendered in final output

**Implementation**:
```javascript
// In drawStrip() function, after rendering all photos and text blocks
// Around line 980-1000

// Render template stickers (if template has stickers)
if (tpl.stickers && Array.isArray(tpl.stickers)) {
  for (const sticker of tpl.stickers) {
    const x = stripX + sticker.x * stripWidth;
    const y = stripY + sticker.y * stripHeight;
    const size = sticker.size * stripHeight;
    
    ctx.save();
    ctx.translate(x, y);
    if (sticker.rotation) {
      ctx.rotate((sticker.rotation * Math.PI) / 180);
    }
    
    if (sticker.emoji) {
      // Render emoji sticker
      ctx.font = `${size}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(sticker.emoji, 0, 0);
    } else if (sticker.url) {
      // Render GIF sticker
      try {
        const img = await loadImage(sticker.url, state.templateImageCache);
        if (img) {
          ctx.drawImage(img, -size/2, -size/2, size, size);
        }
      } catch (err) {
        console.warn('Failed to load template sticker:', err);
      }
    }
    
    ctx.restore();
  }
}
```

### 2. Photo Booth Sticker System Upgrade ⚠️ HIGH PRIORITY
**File**: `app/page.tsx`
**Sections to Update**:

#### A. Add Search Input with Debounce
**Location**: Around line 1275 in `renderStickerPalette()`

**Add State**:
```javascript
let stickerSearchQuery = '';
let stickerSearchTimeout = null;
```

**Add Search Function**:
```javascript
function searchStickers(query) {
  stickerSearchQuery = query;
  
  if (stickerSearchTimeout) {
    clearTimeout(stickerSearchTimeout);
  }
  
  if (!query.trim()) {
    loadDynamicStickers();
    return;
  }
  
  stickerSearchTimeout = setTimeout(async () => {
    try {
      const res = await fetch(`/api/stickers?q=${encodeURIComponent(query)}&limit=30`);
      if (!res.ok) return;
      const data = await res.json();
      DYNAMIC_STICKERS = data?.stickers || [];
      renderStickerPalette();
    } catch (err) {
      console.error('Search stickers error:', err);
    }
  }, 500);
}
```

**Update HTML**:
```javascript
function renderStickerPalette() {
  const palette = $('sticker-palette');
  if (!palette) return;
  
  // Add search input
  palette.innerHTML = `
    <input 
      type="text" 
      id="sticker-search" 
      placeholder="Search stickers..."
      style="width: 100%; padding: 8px; margin-bottom: 8px; border: 2px solid #8f73c7; border-radius: 8px;"
    />
    <div id="sticker-grid"></div>
  `;
  
  const searchInput = $('sticker-search');
  if (searchInput) {
    searchInput.value = stickerSearchQuery;
    searchInput.addEventListener('input', (e) => searchStickers(e.target.value));
  }
  
  const grid = $('sticker-grid');
  // ... render stickers in grid
}
```

#### B. Add Control Handles for Stickers
**Location**: `renderOverlay()` function

**Current**: Only shows drag indicator
**Target**: Show move (yellow), resize (cyan), rotate (pink) handles

**Implementation**:
```javascript
function renderOverlay() {
  const overlay = $('editor-overlay');
  if (!overlay) return;
  overlay.innerHTML = '';
  
  // ... existing text rendering ...
  
  // Render stickers with control handles
  state.stickers.forEach((sticker) => {
    const isSelected = state.selectedLayerId === sticker.id;
    const size = sticker.size * 100; // percentage
    
    const div = document.createElement('div');
    div.className = 'layer-item';
    div.setAttribute('data-layer-type', 'sticker');
    div.setAttribute('data-layer-id', sticker.id);
    div.style.position = 'absolute';
    div.style.left = `${sticker.x * 100}%`;
    div.style.top = `${sticker.y * 100}%`;
    div.style.width = `${size}%`;
    div.style.height = `${size}%`;
    div.style.transform = `translate(-50%, -50%) rotate(${sticker.rotation || 0}deg)`;
    div.style.border = isSelected ? '3px solid #ffe44d' : '3px dashed transparent';
    div.style.cursor = 'move';
    
    // Sticker content
    if (sticker.emoji) {
      div.innerHTML = `<span style="font-size: 80%; line-height: 1;">${sticker.emoji}</span>`;
    } else if (sticker.gifUrl) {
      div.innerHTML = `<img src="${sticker.gifUrl}" style="width: 100%; height: 100%; object-fit: contain;">`;
    }
    
    // Control handles (only when selected)
    if (isSelected) {
      // Move handle (center, yellow)
      const moveHandle = document.createElement('div');
      moveHandle.className = 'sticker-handle sticker-handle-move';
      moveHandle.innerHTML = '✋';
      moveHandle.style.cssText = 'position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 32px; height: 32px; background: #ffe44d; border: 3px solid #111; border-radius: 50%; display: grid; place-items: center; cursor: move; box-shadow: 3px 3px 0 #111; z-index: 10;';
      div.appendChild(moveHandle);
      
      // Resize handle (right, cyan)
      const resizeHandle = document.createElement('div');
      resizeHandle.className = 'sticker-handle sticker-handle-resize';
      resizeHandle.innerHTML = '⇔';
      resizeHandle.style.cssText = 'position: absolute; right: -10px; top: 50%; transform: translateY(-50%); width: 28px; height: 28px; background: #79efe3; border: 3px solid #111; border-radius: 50%; cursor: ew-resize; box-shadow: 3px 3px 0 #111; z-index: 10; display: grid; place-items: center; font-size: 16px;';
      resizeHandle.setAttribute('data-handle-type', 'resize');
      div.appendChild(resizeHandle);
      
      // Rotate handle (top-right, pink)
      const rotateHandle = document.createElement('div');
      rotateHandle.className = 'sticker-handle sticker-handle-rotate';
      rotateHandle.innerHTML = '🔄';
      rotateHandle.style.cssText = 'position: absolute; right: -10px; top: -10px; width: 28px; height: 28px; background: #ff78b8; border: 3px solid #111; border-radius: 50%; cursor: grab; box-shadow: 3px 3px 0 #111; z-index: 10; display: grid; place-items: center;';
      rotateHandle.setAttribute('data-handle-type', 'rotate');
      div.appendChild(rotateHandle);
    }
    
    overlay.appendChild(div);
  });
}
```

#### C. Add Resize & Rotate Functionality
**Location**: Add new functions

```javascript
function resizeSticker(stickerId, delta) {
  const sticker = state.stickers.find(s => s.id === stickerId);
  if (!sticker) return;
  
  const newSize = Math.max(0.05, Math.min(0.3, sticker.size + delta * 0.001));
  sticker.size = newSize;
  renderOverlay();
  drawStrip();
}

function rotateSticker(stickerId, delta) {
  const sticker = state.stickers.find(s => s.id === stickerId);
  if (!sticker) return;
  
  sticker.rotation = ((sticker.rotation || 0) + delta) % 360;
  renderOverlay();
  drawStrip();
}
```

**Update Event Handlers**:
```javascript
// In event delegation section
document.addEventListener('pointerdown', (e) => {
  const handle = e.target.closest('.sticker-handle');
  if (handle) {
    const handleType = handle.getAttribute('data-handle-type');
    const layerItem = handle.closest('.layer-item');
    const stickerId = layerItem.getAttribute('data-layer-id');
    
    if (handleType === 'resize') {
      // Start resize drag
      state.resizing = { stickerId, startX: e.clientX };
    } else if (handleType === 'rotate') {
      // Start rotate drag
      state.rotating = { stickerId, startX: e.clientX };
    }
    return;
  }
  
  // ... existing drag logic ...
});

document.addEventListener('pointermove', (e) => {
  if (state.resizing) {
    const delta = e.clientX - state.resizing.startX;
    resizeSticker(state.resizing.stickerId, delta);
    state.resizing.startX = e.clientX;
    return;
  }
  
  if (state.rotating) {
    const delta = (e.clientX - state.rotating.startX) * 0.5;
    rotateSticker(state.rotating.stickerId, delta);
    state.rotating.startX = e.clientX;
    return;
  }
  
  // ... existing move logic ...
});

document.addEventListener('pointerup', () => {
  state.resizing = null;
  state.rotating = null;
  // ... existing logic ...
});
```

#### D. Add Empty State
**Location**: `renderStickerPalette()`

```javascript
function renderStickerPalette() {
  // ... search input ...
  
  const grid = $('sticker-grid');
  const stickersToShow = DYNAMIC_STICKERS.length > 0 ? DYNAMIC_STICKERS : STICKERS.map(...);
  
  if (stickersToShow.length === 0) {
    grid.innerHTML = `
      <div style="padding: 32px; text-align: center;">
        <div style="font-size: 48px; margin-bottom: 8px;">🔍</div>
        <p style="font-weight: bold; color: #6d55ad; margin-bottom: 4px;">
          ${stickerSearchQuery ? 'No stickers found' : 'Loading stickers...'}
        </p>
        <p style="font-size: 12px; color: #8f73c7;">
          ${stickerSearchQuery ? 'Try a different search term' : 'Please wait'}
        </p>
      </div>
    `;
    return;
  }
  
  // ... render stickers ...
}
```

#### E. Increase Initial Sticker Size
**Location**: `addSticker()` and `addStickerGif()` functions

```javascript
function addSticker(emoji) {
  const id = 'sticker-' + Date.now();
  state.stickers.push({ 
    id, 
    emoji, 
    x: 0.5, 
    y: 0.5, 
    size: 0.15,  // Changed from 0.05 to 0.15
    rotation: 0
  });
  state.selectedLayerId = id;
  renderEditor();
  drawStrip();
}

function addStickerGif(url) {
  const id = 'sticker-' + Date.now();
  state.stickers.push({ 
    id, 
    gifUrl: url, 
    x: 0.5, 
    y: 0.5, 
    size: 0.15,  // Changed from 0.08 to 0.15
    rotation: 0
  });
  state.selectedLayerId = id;
  renderEditor();
  drawStrip();
}
```

### 3. Template Preview Images 📸 MEDIUM PRIORITY
**File**: `app/page.tsx`
**Location**: `renderTemplateLibrary()` function

**Current**: Shows template initial/name
**Target**: Show template background image if available

**Implementation**:
```javascript
function renderTemplateLibrary() {
  const lib = $('template-library');
  if (!lib) return;
  lib.innerHTML = '';
  
  state.templates.forEach((tpl) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'template-card';
    btn.setAttribute('data-apply-template', tpl.id);
    
    // Show template image if available
    if (tpl.templateImageUrl) {
      btn.innerHTML = `
        <div class="template-preview" style="width: 100%; height: 80px; overflow: hidden; border-radius: 8px; margin-bottom: 4px;">
          <img src="${tpl.templateImageUrl}" alt="${tpl.name}" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
        <div class="template-name">${tpl.name}</div>
        ${tpl.source === 'image-map' ? '<span class="template-badge">CUSTOM</span>' : ''}
      `;
    } else {
      // Fallback to initial
      const initial = tpl.name.slice(0, 2).toUpperCase();
      btn.innerHTML = `
        <div class="template-initial">${initial}</div>
        <div class="template-name">${tpl.name}</div>
      `;
    }
    
    if (tpl.id === state.templateId) {
      btn.classList.add('is-active');
    }
    
    lib.appendChild(btn);
  });
}
```

## 📊 Implementation Priority

1. **CRITICAL**: Render template stickers in final photo strip
2. **HIGH**: Photo booth sticker search + debounce
3. **HIGH**: Photo booth sticker control handles
4. **MEDIUM**: Template preview images
5. **LOW**: Empty state polish

## 🧪 Testing Checklist

- [ ] Template stickers appear in final photo strip
- [ ] Template stickers respect position, size, rotation
- [ ] Photo booth search works with debounce
- [ ] Photo booth sticker control handles work
- [ ] Photo booth sticker resize works
- [ ] Photo booth sticker rotate works
- [ ] Empty state shows correctly
- [ ] Template preview shows image (not initial)
- [ ] Multiple stickers supported
- [ ] Initial sticker size is 0.15 (15%)

## 📝 Notes

- All changes are in `app/page.tsx` (photo booth)
- Template builder already complete ✅
- Focus on photo booth sticker system first
- Template preview is nice-to-have

## 🚀 Quick Start

1. Start with rendering template stickers in `drawStrip()`
2. Add search + debounce to `renderStickerPalette()`
3. Add control handles to `renderOverlay()`
4. Add resize/rotate handlers
5. Update initial sizes
6. Add template preview images
