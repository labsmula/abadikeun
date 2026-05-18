"use client";

export const dynamic = "force-dynamic";

import { useMemo, useRef, useState, useEffect } from "react";
import { Plus, Trash2, Copy, Move, RotateCw, ArrowLeft, ArrowRight, Palette } from "lucide-react";
import { useRouter } from "next/navigation";

type Slot = { id: string; x: number; y: number; w: number; h: number; rotation?: number };
type Sticker = { id: string; url: string; emoji?: string; x: number; y: number; size: number; rotation?: number };
type Bg = { url: string; x: number; y: number; scale: number; rotation: number; crop?: { x: number; y: number; w: number; h: number } };
type DragMode = null | {
  type: "move" | "resize-nw" | "resize-ne" | "resize-sw" | "resize-se" | "rotate" | "crop-move" | "crop-resize" | "sticker-move" | "sticker-resize" | "sticker-rotate";
  slotIndex?: number;
  stickerIndex?: number;
  startX: number;
  startY: number;
  origin: any;
};
type Step = "mode" | "upload" | "slots" | "stickers" | "crop" | "preview" | "save";

const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));

function mkSlots(count: number): Slot[] {
  const n = Math.max(1, Math.min(8, count));
  const gap = 0.03;
  const top = 0.12;
  const h = (1 - top * 2 - gap * (n - 1)) / n;
  return Array.from({ length: n }, (_, i) => ({ id: `slot-${i + 1}`, x: 0.12, y: top + i * (h + gap), w: 0.76, h, rotation: 0 }));
}

export default function TemplateBuilderPage() {
  const router = useRouter();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  
  const [step, setStep] = useState<Step>("mode");
  const [mode, setMode] = useState<"create" | "upload" | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState("My Custom Template");
  const [photoCount, setPhotoCount] = useState(3);
  const [slots, setSlots] = useState<Slot[]>(mkSlots(3));
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [availableStickers, setAvailableStickers] = useState<any[]>([]);
  const [bg, setBg] = useState<Bg | null>(null);
  const [bgColor, setBgColor] = useState("#f5dbe6");
  const [msg, setMsg] = useState("");
  const [drag, setDrag] = useState<DragMode>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [selectedSticker, setSelectedSticker] = useState<number | null>(null);
  const [stickerSearch, setStickerSearch] = useState("");
  const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(null);

  const visibleSlots = useMemo(() => slots.slice(0, photoCount), [slots, photoCount]);

  // Load template for editing
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const editParam = params.get('edit');
    const modeParam = params.get('mode');

    if (editParam) {
      setEditId(editParam);
      loadTemplate(editParam);
    } else if (modeParam === 'create') {
      setMode('create');
      setStep('slots');
    } else if (modeParam === 'upload') {
      setMode('upload');
      setStep('upload');
    }

    // Load available stickers
    loadStickers();
  }, []);

  async function loadStickers() {
    try {
      const res = await fetch('/api/stickers?limit=30');
      if (!res.ok) return;
      const data = await res.json();
      setAvailableStickers(data?.stickers || []);
    } catch (err) {
      console.error('Failed to load stickers:', err);
    }
  }

  async function searchStickers(query: string) {
    setStickerSearch(query);
    
    // Clear previous timeout
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }
    
    // If empty, load default immediately
    if (!query.trim()) {
      loadStickers();
      return;
    }
    
    // Debounce: wait 500ms before searching
    const timeout = setTimeout(async () => {
      try {
        const res = await fetch(`/api/stickers?q=${encodeURIComponent(query)}&limit=30`);
        if (!res.ok) return;
        const data = await res.json();
        setAvailableStickers(data?.stickers || []);
      } catch (err) {
        console.error('Failed to search stickers:', err);
      }
    }, 500);
    
    setSearchTimeout(timeout);
  }

  async function loadTemplate(id: string) {
    setLoading(true);
    try {
      const res = await fetch(`/api/templates?id=${id}`);
      if (!res.ok) throw new Error('Failed to load');
      const data = await res.json();
      const tpl = data.template;
      
      setName(tpl.name || 'Template');
      setPhotoCount(tpl.slots?.length || 3);
      setSlots(tpl.slots || mkSlots(3));
      setStickers(tpl.stickers || []);
      setBgColor(tpl.bg || '#f5dbe6');
      
      if (tpl.templateImageUrl) {
        setBg({
          url: tpl.templateImageUrl,
          x: 0.5,
          y: 0.5,
          scale: 1,
          rotation: 0,
          crop: tpl.canvasMeta?.bg?.crop || { x: 0, y: 0, w: 1, h: 1 }
        });
        setMode('upload');
        setStep('slots');
      } else {
        setMode('create');
        setStep('slots');
      }
      
      setMsg('Template loaded for editing');
    } catch (err) {
      setMsg('Failed to load template');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function pointNorm(e: React.PointerEvent) {
    const rect = stageRef.current!.getBoundingClientRect();
    return { x: clamp((e.clientX - rect.left) / rect.width), y: clamp((e.clientY - rect.top) / rect.height) };
  }

  function onSlotPointerDown(e: React.PointerEvent, idx: number, type: "move" | "resize-nw" | "resize-ne" | "resize-sw" | "resize-se" | "rotate") {
    e.preventDefault();
    e.stopPropagation();
    const p = pointNorm(e);
    setSelectedSlot(idx);
    setDrag({ type, slotIndex: idx, startX: p.x, startY: p.y, origin: { ...visibleSlots[idx] } });
  }

  function onCropPointerDown(e: React.PointerEvent, type: "crop-move" | "crop-resize") {
    if (!bg) return;
    e.preventDefault();
    e.stopPropagation();
    const p = pointNorm(e);
    setDrag({ type, startX: p.x, startY: p.y, origin: bg.crop || { x: 0, y: 0, w: 1, h: 1 } });
  }

  function onStickerPointerDown(e: React.PointerEvent, idx: number, type: "sticker-move" | "sticker-resize" | "sticker-rotate" = "sticker-move") {
    e.preventDefault();
    e.stopPropagation();
    const p = pointNorm(e);
    setSelectedSticker(idx);
    setDrag({ type, stickerIndex: idx, startX: p.x, startY: p.y, origin: { ...stickers[idx] } });
  }

  function addStickerToCanvas(sticker: any) {
    const newSticker: Sticker = {
      id: `sticker-${Date.now()}`,
      url: sticker.url || '',
      emoji: sticker.emoji,
      x: 0.5,
      y: 0.3,
      size: 0.15,  // Increased from 0.08 to 0.15 (15% of container)
      rotation: 0
    };
    setStickers([...stickers, newSticker]);
    setMsg('Sticker added! Drag to position');
  }

  function deleteSticker(idx: number) {
    setStickers(stickers.filter((_, i) => i !== idx));
    setSelectedSticker(null);
    setMsg('Sticker deleted');
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!drag) return;
    const p = pointNorm(e);
    const dx = p.x - drag.startX;
    const dy = p.y - drag.startY;

    if (drag.type === "crop-move" && bg) {
      const c = drag.origin;
      setBg({ ...bg, crop: { x: clamp(c.x + dx), y: clamp(c.y + dy), w: c.w, h: c.h } });
      return;
    }

    if (drag.type === "crop-resize" && bg) {
      const c = drag.origin;
      setBg({ ...bg, crop: { x: c.x, y: c.y, w: clamp(c.w + dx, 0.1, 1), h: clamp(c.h + dy, 0.1, 1) } });
      return;
    }

    if (drag.type === "sticker-move" && drag.stickerIndex != null) {
      const i = drag.stickerIndex;
      setStickers((prev) => prev.map((s, idx) => {
        if (idx !== i) return s;
        return { ...s, x: clamp(drag.origin.x + dx), y: clamp(drag.origin.y + dy) };
      }));
      return;
    }

    if (drag.type === "sticker-resize" && drag.stickerIndex != null) {
      const i = drag.stickerIndex;
      setStickers((prev) => prev.map((s, idx) => {
        if (idx !== i) return s;
        // Resize based on horizontal drag distance
        const newSize = clamp(drag.origin.size + dx * 0.5, 0.02, 0.3);
        return { ...s, size: newSize };
      }));
      return;
    }

    if (drag.type === "sticker-rotate" && drag.stickerIndex != null) {
      const i = drag.stickerIndex;
      setStickers((prev) => prev.map((s, idx) => {
        if (idx !== i) return s;
        return { ...s, rotation: ((drag.origin.rotation || 0) + dx * 360) % 360 };
      }));
      return;
    }

    if (drag.slotIndex == null) return;
    const i = drag.slotIndex;
    setSlots((prev) => prev.map((s, idx) => {
      if (idx !== i) return s;
      if (drag.type === "move") return { ...s, x: clamp(drag.origin.x + dx), y: clamp(drag.origin.y + dy) };
      if (drag.type === "resize-nw") return { ...s, x: clamp(drag.origin.x + dx), y: clamp(drag.origin.y + dy), w: clamp(drag.origin.w - dx, 0.05, 1), h: clamp(drag.origin.h - dy, 0.05, 1) };
      if (drag.type === "resize-ne") return { ...s, y: clamp(drag.origin.y + dy), w: clamp(drag.origin.w + dx, 0.05, 1), h: clamp(drag.origin.h - dy, 0.05, 1) };
      if (drag.type === "resize-sw") return { ...s, x: clamp(drag.origin.x + dx), w: clamp(drag.origin.w - dx, 0.05, 1), h: clamp(drag.origin.h + dy, 0.05, 1) };
      if (drag.type === "resize-se") return { ...s, w: clamp(drag.origin.w + dx, 0.05, 1), h: clamp(drag.origin.h + dy, 0.05, 1) };
      if (drag.type === "rotate") return { ...s, rotation: ((drag.origin.rotation || 0) + dx * 360) % 360 };
      return s;
    }));
  }

  function onPointerUp() { setDrag(null); }

  async function uploadBackground(file: File) {
    setUploading(true);
    setMsg("Uploading...");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/templates/upload", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "upload failed");
      setBg({ url: data.url, x: 0.5, y: 0.5, scale: 1, rotation: 0, crop: { x: 0, y: 0, w: 1, h: 1 } });
      setMsg("Upload success!");
      setStep("slots");
    } catch (err: any) {
      setMsg(`Upload failed: ${err?.message || "unknown"}`);
    } finally { setUploading(false); }
  }

  function addSlot() {
    if (photoCount >= 8) return;
    const newSlot: Slot = { id: `slot-${Date.now()}`, x: 0.25, y: 0.25, w: 0.5, h: 0.2, rotation: 0 };
    setSlots([...slots, newSlot]);
    setPhotoCount(Math.min(8, photoCount + 1));
    setMsg("Slot added");
  }

  function duplicateSlot(idx: number) {
    if (photoCount >= 8) return;
    const s = visibleSlots[idx];
    const newSlot: Slot = { ...s, id: `slot-${Date.now()}`, x: clamp(s.x + 0.05), y: clamp(s.y + 0.05) };
    setSlots([...slots, newSlot]);
    setPhotoCount(Math.min(8, photoCount + 1));
    setMsg("Slot duplicated");
  }

  function deleteSlot(idx: number) {
    if (visibleSlots.length <= 1) { setMsg("Need at least 1 slot"); return; }
    setSlots(slots.filter((_, i) => i !== idx));
    setPhotoCount(Math.max(1, photoCount - 1));
    setSelectedSlot(null);
    setMsg("Slot deleted");
  }

  async function saveTemplate() {
    setSaving(true);
    setMsg("Saving...");
    try {
      const normalizedSlots = visibleSlots.map(s => ({
        id: s.id,
        x: clamp(s.x, 0, 1),
        y: clamp(s.y, 0, 1),
        w: clamp(s.w, 0.05, 1),
        h: clamp(s.h, 0.05, 1),
        rotation: s.rotation || 0
      }));

      const templateId = editId || `tpl-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;

      const body = {
        id: templateId,
        name,
        photoCount,
        source: mode === 'upload' ? "image-map" : "built-in",
        layout: "single",
        bg: mode === 'create' ? bgColor : "#f5dbe6",
        accent: "#8a8fa6",
        text: "#2f3446",
        stripBg: mode === 'create' ? bgColor : "#f9eaf1",
        border: "#8a8fa6",
        slotStyle: "clean",
        decor: "none",
        slots: normalizedSlots,
        templateImageUrl: bg?.url,
        textBlocks: [],
        stickers: stickers.map(s => ({
          id: s.id,
          url: s.url,
          emoji: s.emoji,
          x: clamp(s.x, 0, 1),
          y: clamp(s.y, 0, 1),
          size: clamp(s.size, 0.02, 0.3),
          rotation: s.rotation || 0
        })),
        canvasMeta: bg ? { bg } : undefined
      };
      const res = await fetch("/api/templates", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "save failed");
      setMsg("Template saved! ✅");
      setTimeout(() => {
        router.push("/templates");
      }, 1500);
    } catch (err: any) {
      setMsg(`Save failed: ${err?.message || "unknown"}`);
    } finally { setSaving(false); }
  }

  const canGoNext = () => {
    if (step === "upload") return !!bg;
    if (step === "slots") return visibleSlots.length > 0;
    return true;
  };

  const nextStep = () => {
    if (step === "upload") setStep("slots");
    else if (step === "slots") setStep("stickers");
    else if (step === "stickers") setStep("crop");
    else if (step === "crop") setStep("preview");
    else if (step === "preview") setStep("save");
  };

  const prevStep = () => {
    if (step === "save") setStep("preview");
    else if (step === "preview") setStep("crop");
    else if (step === "crop") setStep("stickers");
    else if (step === "stickers") setStep("slots");
    else if (step === "slots") {
      // If editing or came from gallery, go back to gallery
      if (editId || mode) {
        router.push("/templates");
      } else {
        setStep("upload");
      }
    }
  };

  return (
    <main id="app-shell" className="min-h-screen bg-gradient-to-br from-[#ffeef7] to-[#e8d5ff] p-4">
      <div className="mx-auto max-w-2xl grid gap-3">
        {/* Header */}
        <header className="neo-panel">
          <div className="mb-2 flex items-center justify-between">
            <h1 className="text-xl font-black uppercase tracking-tight" style={{ color: "#2f1f46" }}>Template Builder</h1>
            <div className="neo-chip">
              {step === "mode" && "0/6"}
              {step === "upload" && "1/6"}
              {step === "slots" && "2/6"}
              {step === "stickers" && "3/6"}
              {step === "crop" && "4/6"}
              {step === "preview" && "5/6"}
              {step === "save" && "6/6"}
            </div>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "#6d55ad" }}>
            {step === "mode" && "Choose Mode"}
            {step === "upload" && "Upload Design"}
            {step === "slots" && "Position Slots"}
            {step === "stickers" && "Add Stickers"}
            {step === "crop" && "Crop Background"}
            {step === "preview" && "Preview Template"}
            {step === "save" && "Name & Save"}
          </p>
          {msg && <p className="mt-2 text-xs font-black" style={{ color: "#ff78b8" }}>{msg}</p>}
        </header>

        {/* Loading State */}
        {loading && (
          <div className="neo-panel text-center" style={{ color: "#6d55ad" }}>
            Loading template...
          </div>
        )}

        {/* Step 0: Mode Selection */}
        {step === "mode" && !loading && (
          <>
            <div className="hero-panel">
              <div className="hero-sticker hero-sticker--main">NEW</div>
              <div className="hero-sticker hero-sticker--sub">CUTE</div>
              <div className="hero-float hero-float--heart">💖</div>
              <div className="hero-float hero-float--spark">✨</div>
              <p className="hero-kicker">choose your path</p>
              <h2 className="hero-title">Create Template</h2>
              <p className="hero-copy">Start from scratch or upload a design image</p>
            </div>
            <div className="neo-panel grid gap-3">
              <button 
                onClick={() => { setMode('upload'); setStep('upload'); }}
                className="neo-btn neo-btn--pink"
              >
                📸 Upload Design Image
              </button>
              <button 
                onClick={() => { setMode('create'); setStep('slots'); }}
                className="neo-btn neo-btn--cyan"
              >
                🎨 Create from Scratch
              </button>
              <a href="/templates" className="neo-btn neo-btn--white text-center no-underline">
                ← Back to Gallery
              </a>
            </div>
          </>
        )}

        {/* Step 1: Upload */}
        {step === "upload" && (
          <>
            <div className="hero-panel">
              <div className="hero-sticker hero-sticker--main">NEW</div>
              <div className="hero-sticker hero-sticker--sub">CUTE</div>
              <div className="hero-float hero-float--heart">💖</div>
              <div className="hero-float hero-float--spark">✨</div>
              <p className="hero-kicker">step 1 of 5</p>
              <h2 className="hero-title">Upload Design</h2>
              <p className="hero-copy">Choose your template background image (6:7 ratio recommended)</p>
            </div>
            <div className="neo-panel grid gap-3">
              <input ref={fileInputRef} type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && uploadBackground(e.target.files[0])} style={{ display: "none" }} />
              <button disabled={uploading} onClick={() => fileInputRef.current?.click()} className="neo-btn neo-btn--pink">
                {uploading ? "Uploading..." : "Choose Image"}
              </button>
              <a href="/" className="neo-btn neo-btn--white text-center no-underline">Cancel</a>
            </div>
          </>
        )}

        {/* Step 2: Slots */}
        {step === "slots" && (
          <>
            <div
              ref={stageRef}
              className="camera-shell"
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerLeave={onPointerUp}
              style={{ background: mode === 'create' ? bgColor : undefined }}
            >
              {bg?.url && <img src={bg.url} alt="bg" className="absolute inset-0 h-full w-full object-cover" />}
              
              {visibleSlots.map((s, i) => {
                const isSelected = selectedSlot === i;
                return (
                  <div 
                    key={s.id} 
                    onClick={() => setSelectedSlot(i)}
                    style={{ 
                      position: "absolute", 
                      left: `${s.x * 100}%`, 
                      top: `${s.y * 100}%`, 
                      width: `${s.w * 100}%`, 
                      height: `${s.h * 100}%`, 
                      transform: `rotate(${s.rotation || 0}deg)`, 
                      transformOrigin: "center", 
                      border: isSelected ? "3px solid #79efe3" : "3px dashed #fff", 
                      background: isSelected ? "rgba(121,239,227,.25)" : "rgba(255,255,255,.15)",
                      cursor: "move",
                      touchAction: "none"
                    }}
                  >
                    <div style={{ position: "absolute", top: -22, left: 0, background: isSelected ? "#79efe3" : "#fff", color: "#3e2a64", padding: "2px 8px", fontSize: 10, fontWeight: 900, borderRadius: 999, border: "2px solid #5d428f" }}>
                      {i + 1}
                    </div>
                    
                    <div onPointerDown={(e) => onSlotPointerDown(e, i, "move")} style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: 36, height: 36, background: "#ffe44d", border: "3px solid #111", borderRadius: "50%", display: "grid", placeItems: "center", cursor: "move", boxShadow: "3px 3px 0 #111" }}>
                      <Move size={18} />
                    </div>

                    <div onPointerDown={(e) => onSlotPointerDown(e, i, "resize-nw")} style={{ position: "absolute", left: -8, top: -8, width: 18, height: 18, background: "#79efe3", border: "3px solid #111", borderRadius: "50%", cursor: "nwse-resize", boxShadow: "2px 2px 0 #111" }} />
                    <div onPointerDown={(e) => onSlotPointerDown(e, i, "resize-ne")} style={{ position: "absolute", right: -8, top: -8, width: 18, height: 18, background: "#79efe3", border: "3px solid #111", borderRadius: "50%", cursor: "nesw-resize", boxShadow: "2px 2px 0 #111" }} />
                    <div onPointerDown={(e) => onSlotPointerDown(e, i, "resize-sw")} style={{ position: "absolute", left: -8, bottom: -8, width: 18, height: 18, background: "#79efe3", border: "3px solid #111", borderRadius: "50%", cursor: "nesw-resize", boxShadow: "2px 2px 0 #111" }} />
                    <div onPointerDown={(e) => onSlotPointerDown(e, i, "resize-se")} style={{ position: "absolute", right: -8, bottom: -8, width: 18, height: 18, background: "#79efe3", border: "3px solid #111", borderRadius: "50%", cursor: "nwse-resize", boxShadow: "2px 2px 0 #111" }} />

                    <div onPointerDown={(e) => onSlotPointerDown(e, i, "rotate")} style={{ position: "absolute", right: -10, top: "50%", transform: "translateY(-50%)", width: 32, height: 32, background: "#ff78b8", border: "3px solid #111", borderRadius: "50%", display: "grid", placeItems: "center", cursor: "grab", boxShadow: "3px 3px 0 #111" }}>
                      <RotateCw size={16} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="neo-panel grid gap-2">
              {mode === 'create' && (
                <div>
                  <label className="mb-2 block text-xs font-black uppercase tracking-wider" style={{ color: "#6d55ad" }}>
                    <Palette size={14} className="inline mr-1" />
                    Background Color
                  </label>
                  <input 
                    type="color" 
                    value={bgColor} 
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-full h-12 rounded-lg border-2 border-[#8f73c7] cursor-pointer"
                  />
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                <button onClick={addSlot} disabled={photoCount >= 8} className="neo-btn neo-btn--cyan flex items-center gap-2 text-xs">
                  <Plus size={16} /> Add
                </button>
                {selectedSlot !== null && (
                  <>
                    <button onClick={() => duplicateSlot(selectedSlot)} className="neo-btn neo-btn--white flex items-center gap-2 text-xs">
                      <Copy size={16} /> Copy
                    </button>
                    <button onClick={() => deleteSlot(selectedSlot)} className="neo-btn neo-btn--pink flex items-center gap-2 text-xs">
                      <Trash2 size={16} /> Del
                    </button>
                  </>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={prevStep} className="neo-btn neo-btn--white">
                  <ArrowLeft size={18} className="mr-2 inline" />Back
                </button>
                <button onClick={nextStep} disabled={!canGoNext()} className="neo-btn neo-btn--black">
                  Next<ArrowRight size={18} className="ml-2 inline" />
                </button>
              </div>
            </div>
          </>
        )}

        {/* Step 3: Stickers */}
        {step === "stickers" && (
          <>
            <div
              ref={stageRef}
              className="camera-shell"
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerLeave={onPointerUp}
              style={{ background: mode === 'create' ? bgColor : undefined }}
            >
              {bg?.url && <img src={bg.url} alt="bg" className="absolute inset-0 h-full w-full object-cover" />}
              
              {/* Show slots as reference */}
              {visibleSlots.map((s, i) => (
                <div 
                  key={s.id}
                  style={{ 
                    position: "absolute", 
                    left: `${s.x * 100}%`, 
                    top: `${s.y * 100}%`, 
                    width: `${s.w * 100}%`, 
                    height: `${s.h * 100}%`, 
                    transform: `rotate(${s.rotation || 0}deg)`, 
                    transformOrigin: "center", 
                    border: "2px dashed rgba(255,255,255,0.3)",
                    pointerEvents: "none"
                  }}
                />
              ))}

              {/* Stickers */}
              {stickers.map((sticker, i) => {
                const isSelected = selectedSticker === i;
                const sizeInPx = sticker.size * 100; // Convert to percentage for sizing
                return (
                  <div
                    key={sticker.id}
                    onClick={() => setSelectedSticker(i)}
                    style={{
                      position: "absolute",
                      left: `${sticker.x * 100}%`,
                      top: `${sticker.y * 100}%`,
                      width: `${sizeInPx}%`,
                      height: `${sizeInPx}%`,
                      transform: `translate(-50%, -50%) rotate(${sticker.rotation || 0}deg)`,
                      transformOrigin: "center",
                      border: isSelected ? "3px solid #ffe44d" : "3px dashed transparent",
                      cursor: "pointer",
                      touchAction: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    {/* Sticker Content */}
                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {sticker.emoji ? (
                        <span style={{ fontSize: "80%", lineHeight: 1 }}>{sticker.emoji}</span>
                      ) : (
                        <img src={sticker.url} alt="sticker" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                      )}
                    </div>

                    {/* Control Handles (only when selected) */}
                    {isSelected && (
                      <>
                        {/* Move Handle (center) */}
                        <div 
                          onPointerDown={(e) => onStickerPointerDown(e, i, "sticker-move")}
                          style={{ 
                            position: "absolute", 
                            left: "50%", 
                            top: "50%", 
                            transform: "translate(-50%, -50%)", 
                            width: 32, 
                            height: 32, 
                            background: "#ffe44d", 
                            border: "3px solid #111", 
                            borderRadius: "50%", 
                            display: "grid", 
                            placeItems: "center", 
                            cursor: "move", 
                            boxShadow: "3px 3px 0 #111",
                            zIndex: 10
                          }}
                        >
                          <Move size={16} />
                        </div>

                        {/* Resize Handle (right) */}
                        <div 
                          onPointerDown={(e) => onStickerPointerDown(e, i, "sticker-resize")}
                          style={{ 
                            position: "absolute", 
                            right: -10, 
                            top: "50%", 
                            transform: "translateY(-50%)", 
                            width: 28, 
                            height: 28, 
                            background: "#79efe3", 
                            border: "3px solid #111", 
                            borderRadius: "50%", 
                            cursor: "ew-resize", 
                            boxShadow: "3px 3px 0 #111",
                            zIndex: 10,
                            display: "grid",
                            placeItems: "center",
                            fontSize: 16
                          }}
                        >
                          ⇔
                        </div>

                        {/* Rotate Handle (top right) */}
                        <div 
                          onPointerDown={(e) => onStickerPointerDown(e, i, "sticker-rotate")}
                          style={{ 
                            position: "absolute", 
                            right: -10, 
                            top: -10, 
                            width: 28, 
                            height: 28, 
                            background: "#ff78b8", 
                            border: "3px solid #111", 
                            borderRadius: "50%", 
                            display: "grid", 
                            placeItems: "center", 
                            cursor: "grab", 
                            boxShadow: "3px 3px 0 #111",
                            zIndex: 10
                          }}
                        >
                          <RotateCw size={14} />
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="neo-panel grid gap-2">
              <p className="text-xs font-bold" style={{ color: "#6d55ad" }}>
                ✨ Add stickers from Giphy or skip this step
              </p>
              
              {/* Search Input */}
              <div>
                <input 
                  type="text"
                  value={stickerSearch}
                  onChange={(e) => searchStickers(e.target.value)}
                  placeholder="Search stickers... (e.g. 'love', 'party')"
                  className="neo-input text-sm"
                />
              </div>
              
              {/* Sticker Grid */}
              {availableStickers.length > 0 ? (
                <div className="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto p-2 bg-white/50 rounded-lg">
                  {availableStickers.map((sticker) => (
                    <button
                      key={sticker.id}
                      onClick={() => addStickerToCanvas(sticker)}
                      className="aspect-square rounded-lg border-2 border-[#8f73c7] bg-white hover:bg-[#ffe8f5] transition-colors p-1"
                    >
                      {sticker.emoji ? (
                        <span className="text-2xl">{sticker.emoji}</span>
                      ) : (
                        <img src={sticker.url} alt="sticker" className="w-full h-full object-contain" />
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center bg-white/50 rounded-lg">
                  <div className="text-4xl mb-2">🔍</div>
                  <p className="text-sm font-bold" style={{ color: "#6d55ad" }}>
                    {stickerSearch ? 'No stickers found' : 'Loading stickers...'}
                  </p>
                  <p className="text-xs mt-1" style={{ color: "#8f73c7" }}>
                    {stickerSearch ? 'Try a different search term' : 'Please wait'}
                  </p>
                </div>
              )}

              {selectedSticker !== null && (
                <button 
                  onClick={() => deleteSticker(selectedSticker)}
                  className="neo-btn neo-btn--pink flex items-center justify-center gap-2 text-xs"
                >
                  <Trash2 size={16} /> Delete Sticker
                </button>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button onClick={prevStep} className="neo-btn neo-btn--white">
                  <ArrowLeft size={18} className="mr-2 inline" />Back
                </button>
                <button onClick={nextStep} className="neo-btn neo-btn--black">
                  Next<ArrowRight size={18} className="ml-2 inline" />
                </button>
              </div>
            </div>
          </>
        )}

        {/* Step 4: Crop */}
        {step === "crop" && (
          <>
            <div
              ref={stageRef}
              className="camera-shell"
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerLeave={onPointerUp}
              style={{ minHeight: "52dvh" }}
            >
              {bg?.url && <img src={bg.url} alt="bg" className="absolute inset-0 h-full w-full object-cover" />}
              
              {/* Show stickers (non-interactive) */}
              {stickers.map((sticker) => {
                const sizeInPx = sticker.size * 100;
                return (
                  <div
                    key={sticker.id}
                    style={{
                      position: "absolute",
                      left: `${sticker.x * 100}%`,
                      top: `${sticker.y * 100}%`,
                      width: `${sizeInPx}%`,
                      height: `${sizeInPx}%`,
                      transform: `translate(-50%, -50%) rotate(${sticker.rotation || 0}deg)`,
                      transformOrigin: "center",
                      pointerEvents: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    {sticker.emoji ? (
                      <span style={{ fontSize: "80%", lineHeight: 1 }}>{sticker.emoji}</span>
                    ) : (
                      <img src={sticker.url} alt="sticker" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                    )}
                  </div>
                );
              })}
              
              {bg?.crop && (
                <div 
                  onPointerDown={(e) => onCropPointerDown(e, "crop-move")}
                  style={{ position: "absolute", left: `${bg.crop.x * 100}%`, top: `${bg.crop.y * 100}%`, width: `${bg.crop.w * 100}%`, height: `${bg.crop.h * 100}%`, border: "3px dashed #ffe44d", background: "rgba(255,228,77,.15)", cursor: "move", touchAction: "none" }}
                >
                  <div style={{ position: "absolute", top: 8, left: 8, background: "#ffe44d", color: "#111", padding: "4px 10px", fontSize: 11, fontWeight: 900, borderRadius: 999, border: "2px solid #111", boxShadow: "2px 2px 0 #111" }}>
                    Drag to move
                  </div>
                  <div 
                    onPointerDown={(e) => onCropPointerDown(e, "crop-resize")}
                    style={{ position: "absolute", right: -10, bottom: -10, width: 28, height: 28, background: "#ffe44d", border: "3px solid #111", borderRadius: "50%", cursor: "nwse-resize", boxShadow: "3px 3px 0 #111" }} 
                  />
                </div>
              )}
            </div>
            <div className="neo-panel grid gap-2">
              <p className="text-xs font-bold" style={{ color: "#6d55ad" }}>💡 Adjust crop area or skip this step</p>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={prevStep} className="neo-btn neo-btn--white">
                  <ArrowLeft size={18} className="mr-2 inline" />Back
                </button>
                <button onClick={nextStep} className="neo-btn neo-btn--black">
                  Next<ArrowRight size={18} className="ml-2 inline" />
                </button>
              </div>
            </div>
          </>
        )}

        {/* Step 5: Preview */}
        {step === "preview" && (
          <>
            <div className="camera-shell" style={{ minHeight: "52dvh", background: mode === 'create' ? bgColor : undefined }}>
              {bg?.url && <img src={bg.url} alt="bg" className="absolute inset-0 h-full w-full object-cover" />}
              
              {/* Show stickers */}
              {stickers.map((sticker) => {
                const sizeInPx = sticker.size * 100;
                return (
                  <div
                    key={sticker.id}
                    style={{
                      position: "absolute",
                      left: `${sticker.x * 100}%`,
                      top: `${sticker.y * 100}%`,
                      width: `${sizeInPx}%`,
                      height: `${sizeInPx}%`,
                      transform: `translate(-50%, -50%) rotate(${sticker.rotation || 0}deg)`,
                      transformOrigin: "center",
                      pointerEvents: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    {sticker.emoji ? (
                      <span style={{ fontSize: "80%", lineHeight: 1 }}>{sticker.emoji}</span>
                    ) : (
                      <img src={sticker.url} alt="sticker" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                    )}
                  </div>
                );
              })}
              
              {visibleSlots.map((s, i) => (
                <div 
                  key={s.id}
                  style={{ 
                    position: "absolute", 
                    left: `${s.x * 100}%`, 
                    top: `${s.y * 100}%`, 
                    width: `${s.w * 100}%`, 
                    height: `${s.h * 100}%`, 
                    transform: `rotate(${s.rotation || 0}deg)`, 
                    transformOrigin: "center", 
                    background: "rgba(200,200,200,0.5)",
                    border: "2px solid #fff",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 14,
                    fontWeight: 900,
                    color: "#fff",
                    textShadow: "0 2px 4px rgba(0,0,0,0.5)"
                  }}
                >
                  Photo {i + 1}
                </div>
              ))}
            </div>
            <div className="neo-panel grid gap-2">
              <p className="text-xs font-bold" style={{ color: "#6d55ad" }}>✨ Preview how your template will look</p>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={prevStep} className="neo-btn neo-btn--white">
                  <ArrowLeft size={18} className="mr-2 inline" />Back
                </button>
                <button onClick={nextStep} className="neo-btn neo-btn--black">
                  Next<ArrowRight size={18} className="ml-2 inline" />
                </button>
              </div>
            </div>
          </>
        )}

        {/* Step 5: Save */}
        {step === "save" && (
          <>
            <div className="hero-panel">
              <div className="hero-sticker hero-sticker--main">✅</div>
              <div className="hero-float hero-float--heart">💖</div>
              <div className="hero-float hero-float--spark">✨</div>
              <p className="hero-kicker">final step</p>
              <h2 className="hero-title">Almost Done!</h2>
              <p className="hero-copy">Give your template a name and save it</p>
            </div>
            <div className="neo-panel grid gap-3">
              <div>
                <label className="mb-2 block text-xs font-black uppercase tracking-wider" style={{ color: "#6d55ad" }}>Template Name</label>
                <input 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  className="neo-input"
                  placeholder="My Custom Template"
                />
              </div>
              <div className="text-xs font-bold" style={{ color: "#6d55ad" }}>
                <div>📸 Photo slots: {photoCount}</div>
                <div>🎨 Background: {bg?.url ? "Uploaded ✅" : "None"}</div>
              </div>
              <button onClick={saveTemplate} disabled={saving || !name.trim()} className="neo-btn neo-btn--pink">
                {saving ? "Saving..." : "Save Template"}
              </button>
              <button onClick={prevStep} className="neo-btn neo-btn--white">
                <ArrowLeft size={18} className="mr-2 inline" />Back
              </button>
            </div>
          </>
        )}
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&family=DM+Serif+Display:ital@0;1&family=Caveat:wght@700&family=Pacifico&display=swap');
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        html { -webkit-text-size-adjust: 100%; }
        body { margin: 0; overscroll-behavior: none; }
        #app-shell { overflow-x: hidden; -webkit-overflow-scrolling: touch; font-family: 'Nunito', 'Avenir Next', 'Trebuchet MS', sans-serif; }
        .neo-panel { border: 3px solid #4f3b74; border-radius: 18px; background: #fff6fc; padding: 12px; box-shadow: 5px 5px 0 #8f73c7; }
        .neo-chip { border: 2px solid #8f73c7; border-radius: 999px; background: #ffffff; color: #4f3b74; padding: 6px 10px; font-size: 10px; font-weight: 900; text-transform: uppercase; letter-spacing: .06em; }
        .neo-btn, .neo-tab { border: 2px solid #5d428f; border-radius: 16px; min-height: 48px; padding: 10px 12px; font-size: 13px; line-height: 1.1; font-weight: 900; text-transform: uppercase; box-shadow: 4px 4px 0 #8f73c7; transition: transform .08s ease, box-shadow .08s ease; background: #fff; color: #3e2a64; }
        .neo-btn:active, .neo-tab:active { transform: translate(2px,2px); box-shadow: 2px 2px 0 #8f73c7; }
        .neo-btn--black { background: #6d55ad; color: #fff; }
        .neo-btn--pink { background: #ff78b8; color: #2f1f46; }
        .neo-btn--cyan { background: #79efe3; color: #2f1f46; }
        .neo-btn--white { background: #fff; color: #3e2a64; }
        .neo-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .neo-input { width: 100%; border: 2px solid #8f73c7; border-radius: 14px; background: #fff; min-height: 44px; padding: 8px 10px; font-size: 14px; font-weight: 700; color: #3e2a64; }
        .hero-panel { position: relative; border: 3px solid #7a62b8; border-radius: 22px; background: linear-gradient(155deg,#ffc5e8 0%,#d7f9ff 42%,#fff1b8 100%); min-height: 38dvh; padding: 18px; box-shadow: 8px 8px 0 #b89fe7; display: grid; align-content: end; overflow: hidden; }
        .hero-sticker { position: absolute; border: 2px solid #5d428f; border-radius: 999px; padding: 8px 10px; font-size: 12px; font-weight: 900; color: #3e2a64; box-shadow: 3px 3px 0 #8f73c7; }
        .hero-sticker--main { right: 12px; top: 12px; background: #79efe3; transform: rotate(10deg); animation: float-badge-a 3.2s ease-in-out infinite; }
        .hero-sticker--sub { left: 14px; top: 14px; background: #ffe8f5; transform: rotate(-9deg); animation: float-badge-b 3.8s ease-in-out infinite; }
        .hero-float { position: absolute; font-size: 24px; filter: drop-shadow(0 4px 0 rgba(79,59,116,.25)); }
        .hero-float--heart { right: 18px; bottom: 20px; }
        .hero-float--spark { left: 22px; bottom: 34px; }
        .hero-kicker { font-size: 10px; font-weight: 900; text-transform: uppercase; letter-spacing: .2em; color: #3e2a64; }
        .hero-title { margin-top: 8px; font-size: 34px; line-height: .9; font-weight: 900; text-transform: uppercase; max-width: 9ch; text-shadow: 2px 2px 0 #fff; color: #2f1f46; }
        .hero-copy { margin-top: 10px; font-size: 13px; font-weight: 700; max-width: 30ch; line-height: 1.45; color: #3e2a64; }
        .camera-shell { position: relative; aspect-ratio: 420 / 1240; max-height: 70dvh; max-width: 448px; margin: 0 auto; border: 3px solid #7a62b8; border-radius: 20px; overflow: hidden; background: #3c2d63; box-shadow: 5px 5px 0 #b89fe7; }
        @keyframes float-badge-a { 0%,100% { transform: translateY(0) rotate(10deg); } 50% { transform: translateY(-6px) rotate(8deg); } }
        @keyframes float-badge-b { 0%,100% { transform: translateY(0) rotate(-9deg); } 50% { transform: translateY(-8px) rotate(-6deg); } }
        @media (max-width: 374px) {
          .hero-title { font-size: 26px; }
          .hero-panel { min-height: 30dvh; padding: 12px; }
          .neo-btn, .neo-tab { min-height: 42px; font-size: 12px; padding: 8px 10px; }
          .neo-panel { padding: 10px; }
        }
        @media (min-width: 768px) {
          .hero-title { font-size: 48px; }
          .hero-panel { min-height: 42dvh; }
          .camera-shell { min-height: 60dvh; }
          .neo-btn, .neo-tab { min-height: 54px; font-size: 14px; }
          .neo-panel { border-width: 4px; padding: 14px; }
        }
      `}</style>
    </main>
  );
}
