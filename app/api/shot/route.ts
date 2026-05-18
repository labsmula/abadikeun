import { NextRequest, NextResponse } from 'next/server';
import { mkdir, writeFile } from 'fs/promises';
import * as path from 'path';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const imageDataUrl = String(body?.imageDataUrl || '');
    const sessionId = String(body?.sessionId || '').trim() || `session-${Date.now()}`;
    const safeSessionId = sessionId.replace(/[^a-zA-Z0-9-_]/g, '-');
    const index = Number(body?.index ?? -1);
    if (!imageDataUrl.startsWith('data:image/jpeg;base64,') && !imageDataUrl.startsWith('data:image/png;base64,')) {
      return NextResponse.json({ error: 'invalid image data' }, { status: 400 });
    }
    const isPng = imageDataUrl.startsWith('data:image/png;base64,');
    const base64 = imageDataUrl.replace(isPng ? 'data:image/png;base64,' : 'data:image/jpeg;base64,', '');
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const dir = path.join('/root/projects/photo-booth-mvp/.runtime-data/shots', safeSessionId);
    await mkdir(dir, { recursive: true });
    const ext = isPng ? 'png' : 'jpg';
    const filePath = path.join(dir, `${stamp}-shot-${index + 1}.${ext}`);
    await writeFile(filePath, Buffer.from(base64, 'base64'));
    return NextResponse.json({ ok: true, path: filePath, sessionId: safeSessionId });
  } catch {
    return NextResponse.json({ error: 'failed to save shot' }, { status: 500 });
  }
}
