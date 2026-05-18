import { NextRequest, NextResponse } from 'next/server';
import { mkdir, writeFile } from 'fs/promises';
import * as path from 'path';

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get('file') as File | null;
    if (!file) return NextResponse.json({ error: 'file required' }, { status: 400 });
    const bytes = Buffer.from(await file.arrayBuffer());
    const ext = (file.name.split('.').pop() || 'png').toLowerCase().replace(/[^a-z0-9]/g, '') || 'png';
    const base = '/root/projects/photo-booth-mvp/.runtime-data/templates/assets';
    await mkdir(base, { recursive: true });
    const name = `tpl-${Date.now()}.${ext}`;
    const filePath = path.join(base, name);
    await writeFile(filePath, bytes);
    return NextResponse.json({ ok: true, path: filePath, url: `/api/templates/asset/${name}` });
  } catch {
    return NextResponse.json({ error: 'upload failed' }, { status: 500 });
  }
}
