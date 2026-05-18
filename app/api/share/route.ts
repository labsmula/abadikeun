import { NextRequest, NextResponse } from 'next/server';
import { mkdir, readFile, writeFile } from 'fs/promises';
import * as path from 'path';

const SHARE_DIR = '/root/projects/photo-booth-mvp/.runtime-data/shares';
const SHARE_INDEX = path.join(SHARE_DIR, 'index.json');

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const imageDataUrl = String(body?.imageDataUrl || '');
    if (!imageDataUrl.startsWith('data:image/png;base64,')) {
      return NextResponse.json({ error: 'invalid image data' }, { status: 400 });
    }

    const base64 = imageDataUrl.replace('data:image/png;base64,', '');
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    await mkdir(SHARE_DIR, { recursive: true });
    const filePath = path.join(SHARE_DIR, `${id}.png`);
    await writeFile(filePath, Buffer.from(base64, 'base64'));

    let index: Record<string, { id: string; filePath: string; createdAt: string }> = {};
    try {
      index = JSON.parse(await readFile(SHARE_INDEX, 'utf8'));
    } catch {}
    index[id] = { id, filePath, createdAt: new Date().toISOString() };
    await writeFile(SHARE_INDEX, JSON.stringify(index, null, 2), 'utf8');

    const xfHost = req.headers.get('x-forwarded-host');
    const xfProto = req.headers.get('x-forwarded-proto') || 'https';
    const host = xfHost || req.nextUrl.host;
    const origin = `${xfProto}://${host}`;
    const url = `${origin}/share/${id}`;
    return NextResponse.json({ id, url, filePath });
  } catch {
    return NextResponse.json({ error: 'failed to save share' }, { status: 500 });
  }
}
