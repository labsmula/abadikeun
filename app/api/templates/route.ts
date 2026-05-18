import { NextRequest, NextResponse } from 'next/server';
import { clamp01, loadTemplates, saveTemplates, type DynamicTemplate } from './_lib';

export async function GET() {
  const items = await loadTemplates();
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
