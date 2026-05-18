import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import * as path from 'path';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ name: string }> }) {
  try {
    const { name } = await params;
    const safe = String(name || '').replace(/[^a-zA-Z0-9._-]/g, '');
    if (!safe) return NextResponse.json({ error: 'bad name' }, { status: 400 });
    const filePath = path.join('/root/projects/photo-booth-mvp/.runtime-data/templates/assets', safe);
    const buf = await readFile(filePath);
    const ext = safe.split('.').pop()?.toLowerCase();
    const type = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : ext === 'webp' ? 'image/webp' : 'image/png';
    return new NextResponse(buf, { headers: { 'Content-Type': type, 'Cache-Control': 'public,max-age=31536000,immutable' } });
  } catch {
    return NextResponse.json({ error: 'not found' }, { status: 404 });
  }
}
