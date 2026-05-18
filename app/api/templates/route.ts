import { NextRequest, NextResponse } from 'next/server';
import { clamp01, loadTemplates, saveTemplates, type DynamicTemplate } from './_lib';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  
  const items = await loadTemplates();
  
  // Get single template by ID
  if (id) {
    const template = items.find((t) => t.id === id);
    if (!template) return NextResponse.json({ error: 'not found' }, { status: 404 });
    return NextResponse.json({ template });
  }
  
  // Get all templates
  return NextResponse.json({ templates: items });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const id = String(body?.id || `tpl-${Date.now()}`).replace(/[^a-zA-Z0-9-_]/g, '-');
    const name = String(body?.name || 'Custom Template').slice(0, 60);
    const photoCount = Math.max(1, Math.min(8, Number(body?.photoCount || 3)));
    const slots = Array.isArray(body?.slots) ? body.slots.slice(0, 12).map((s: any, i: number) => ({
      id: String(s?.id || `slot-${i+1}`),
      x: clamp01(Number(s?.x ?? 0.1)), y: clamp01(Number(s?.y ?? 0.1)),
      w: clamp01(Number(s?.w ?? 0.7)), h: clamp01(Number(s?.h ?? 0.16)),
    })) : [];
    if (!slots.length) return NextResponse.json({ error: 'slots required' }, { status: 400 });

    const item: DynamicTemplate = {
      id, name, source: 'image-map', layout: 'single', photoCount,
      bg: String(body?.bg || '#f5dbe6'), accent: String(body?.accent || '#8a8fa6'),
      text: String(body?.text || '#2f3446'), stripBg: String(body?.stripBg || '#f9eaf1'), border: String(body?.border || '#8a8fa6'),
      slotStyle: 'clean', slots,
      textBlocks: Array.isArray(body?.textBlocks) ? body.textBlocks : [],
      decor: String(body?.decor || 'none'),
      templateImageUrl: body?.templateImageUrl ? String(body.templateImageUrl) : undefined,
      stickers: Array.isArray(body?.stickers) ? body.stickers.map((s: any) => ({
        id: String(s?.id || `sticker-${Date.now()}`),
        url: s?.url ? String(s.url) : undefined,
        emoji: s?.emoji ? String(s.emoji) : undefined,
        x: clamp01(Number(s?.x ?? 0.5)),
        y: clamp01(Number(s?.y ?? 0.5)),
        size: Math.max(0.02, Math.min(0.3, Number(s?.size ?? 0.15))),
        rotation: Number(s?.rotation ?? 0) % 360,
      })) : undefined,
    };

    const items = await loadTemplates();
    const idx = items.findIndex((t) => t.id === id);
    if (idx >= 0) items[idx] = item; else items.push(item);
    await saveTemplates(items);
    return NextResponse.json({ ok: true, template: item });
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });
    
    const items = await loadTemplates();
    const filtered = items.filter((t) => t.id !== id);
    
    if (filtered.length === items.length) {
      return NextResponse.json({ error: 'not found' }, { status: 404 });
    }
    
    await saveTemplates(filtered);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'delete failed' }, { status: 500 });
  }
}
