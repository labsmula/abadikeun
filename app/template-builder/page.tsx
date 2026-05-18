"use client";

import { useMemo, useRef, useState } from "react";

type Slot = { id: string; x: number; y: number; w: number; h: number; rotation?: number };
type Bg = { url: string; x: number; y: number; scale: number; rotation: number; crop?: { x: number; y: number; w: number; h: number } };

type DragMode = null | {
  type: "move" | "resize" | "rotate" | "crop";
  slotIndex?: number;
  startX: number;
  startY: number;
  origin: any;
};

const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));

function mkSlots(count: number): Slot[] {
  const n = Math.max(1, Math.min(8, count));
  const gap = 0.03;
  const top = 0.12;
  const h = (1 - top * 2 - gap * (n - 1)) / n;
  return Array.from({ length: n }, (_, i) => ({ id: `slot-${i + 1}`, x: 0.12, y: top + i * (h + gap), w: 0.76, h, rotation: 0 }));
}

export default function TemplateBuilderPage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [name, setName] = useState("Neo Brutal Template");
  const [photoCount, setPhotoCount] = useState(3);
  const [slots, setSlots] = useState<Slot[]>(mkSlots(3));
  const [bg, setBg] = useState<Bg | null>(null);
  const [msg, setMsg] = useState("Ready");
  const [drag, setDrag] = useState<DragMode>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [cropMode, setCropMode] = useState(false);

  const visibleSlots = useMemo(() => slots.slice(0, photoCount), [slots, photoCount]);

  function pointNorm(e: React.PointerEvent) {
    const rect = stageRef.current!.getBoundingClientRect();
    return { x: clamp((e.clientX - rect.left) / rect.width), y: clamp((e.clientY - rect.top) / rect.height) };
  }

  function onSlotPointerDown(e: React.PointerEvent, idx: number, type: "move" | "resize" | "rotate") {
    e.preventDefault();
    const p = pointNorm(e);
    setDrag({ type, slotIndex: idx, startX: p.x, startY: p.y, origin: { ...visibleSlots[idx] } });
  }

  function onCropPointerDown(e: React.PointerEvent) {
    if (!cropMode || !bg) return;
    const p = pointNorm(e);
    setDrag({ type: "crop", startX: p.x, startY: p.y, origin: bg.crop || { x: 0.05, y: 0.05, w: 0.9, h: 0.9 } });
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!drag) return;
    const p = pointNorm(e);
    const dx = p.x - drag.startX;
    const dy = p.y - drag.startY;

    if (drag.type === "crop" && bg) {
      const c = drag.origin;
      setBg({ ...bg, crop: { x: clamp(c.x + dx), y: clamp(c.y + dy), w: c.w, h: c.h } });
      return;
    }

    if (drag.slotIndex == null) return;
    const i = drag.slotIndex;
    setSlots((prev) => prev.map((s, idx) => {
      if (idx !== i) return s;
      if (drag.type === "move") return { ...s, x: clamp(drag.origin.x + dx), y: clamp(drag.origin.y + dy) };
      if (drag.type === "resize") return { ...s, w: clamp(drag.origin.w + dx, 0.05, 1), h: clamp(drag.origin.h + dy, 0.05, 1) };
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
      setBg({ url: data.url, x: 0.5, y: 0.5, scale: 1, rotation: 0, crop: { x: 0.05, y: 0.05, w: 0.9, h: 0.9 } });
      setMsg("Background uploaded");
    } catch (err: any) {
      setMsg(`Upload failed: ${err?.message || "unknown"}`);
    } finally { setUploading(false); }
  }

  async function saveTemplate() {
    setSaving(true);
    setMsg("Saving...");
    try {
      const body = {
        id: `tpl-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        name,
        photoCount,
        source: "image-map",
        decor: "none",
        slots: visibleSlots,
        templateImageUrl: bg?.url,
        textBlocks: [],
        canvasMeta: { bg }
      };
      const res = await fetch("/api/templates", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "save failed");
      setMsg("Saved ✅ open main app -> Template tab");
    } catch (err: any) {
      setMsg(`Save failed: ${err?.message || "unknown"}`);
    } finally { setSaving(false); }
  }

  return (
    <main style={{ minHeight: "100vh", background: "#ffeef7", padding: 16, fontFamily: "system-ui" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", display: "grid", gap: 12 }}>
        <div style={{ border: "4px solid #111", boxShadow: "8px 8px 0 #111", background: "#fff", padding: 12 }}>
          <h1 style={{ margin: 0 }}>Template Builder — Neo Brutal</h1>
          <p style={{ margin: "6px 0 0" }}>{msg}</p>
        </div>

        <div style={{ border: "4px solid #111", boxShadow: "8px 8px 0 #111", background: "#fff", padding: 12, display: "grid", gap: 8 }}>
          <input value={name} onChange={(e) => setName(e.target.value)} style={{ padding: 10, border: "3px solid #111" }} />
          <div>Photo count: {photoCount}</div>
          <input type="range" min={1} max={8} value={photoCount} onChange={(e) => { const n = Number(e.target.value); setPhotoCount(n); setSlots(mkSlots(n)); }} />
          <label style={{ fontWeight: 700 }}>Upload design</label>
          <input type="file" accept="image/*" onChange={(e) => e.target.files?.[0] && uploadBackground(e.target.files[0])} />
          <button onClick={() => setCropMode((v) => !v)} style={{ padding: 10, border: "3px solid #111", background: cropMode ? "#6c63ff" : "#ff5c8a", color: "#fff" }}>{cropMode ? "Crop ON" : "Crop OFF"}</button>
        </div>

        <div
          ref={stageRef}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          onPointerDown={onCropPointerDown}
          style={{ position: "relative", width: "min(94vw,460px)", aspectRatio: "6/7", margin: "0 auto", border: "4px solid #111", boxShadow: "10px 10px 0 #111", background: "#f9d9ea", overflow: "hidden", touchAction: "none" }}
        >
          {bg?.url ? <img src={bg.url} alt="bg" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} /> : null}
          {cropMode && bg?.crop ? <div style={{ position: "absolute", left: `${bg.crop.x * 100}%`, top: `${bg.crop.y * 100}%`, width: `${bg.crop.w * 100}%`, height: `${bg.crop.h * 100}%`, border: "3px dashed #111", background: "rgba(255,255,255,.2)" }} /> : null}

          {visibleSlots.map((s, i) => (
            <div key={s.id} style={{ position: "absolute", left: `${s.x * 100}%`, top: `${s.y * 100}%`, width: `${s.w * 100}%`, height: `${s.h * 100}%`, transform: `rotate(${s.rotation || 0}deg)`, transformOrigin: "center", border: "3px dashed #00bcd4", background: "rgba(255,255,255,.22)" }}>
              <div style={{ position: "absolute", top: -2, left: -2, background: "#00bcd4", color: "#fff", padding: "2px 6px", fontWeight: 700 }}>slot {i + 1}</div>
              <button onPointerDown={(e) => onSlotPointerDown(e, i, "move")} style={{ position: "absolute", left: 4, bottom: 4, border: "2px solid #111", background: "#ffde59" }}>move</button>
              <button onPointerDown={(e) => onSlotPointerDown(e, i, "resize")} style={{ position: "absolute", right: 4, bottom: 4, border: "2px solid #111", background: "#7ee787" }}>size</button>
              <button onPointerDown={(e) => onSlotPointerDown(e, i, "rotate")} style={{ position: "absolute", right: 4, top: 4, border: "2px solid #111", background: "#ff8fab" }}>rot</button>
            </div>
          ))}
        </div>

        <button disabled={saving || uploading} onClick={saveTemplate} style={{ padding: 14, border: "4px solid #111", boxShadow: "6px 6px 0 #111", background: "#6c63ff", color: "#fff", fontWeight: 800 }}>
          {saving ? "Saving..." : "Save Template"}
        </button>
      </div>
    </main>
  );
}
