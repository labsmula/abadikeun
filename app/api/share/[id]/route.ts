import { NextRequest, NextResponse } from 'next/server';
import { readFile } from 'fs/promises';
import * as path from 'path';

const SHARE_DIR = '/root/projects/photo-booth-mvp/.runtime-data/shares';
const SHARE_INDEX = path.join(SHARE_DIR, 'index.json');

export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await ctx.params;
    let filePath = path.join(SHARE_DIR, `${id}.png`);

    try {
      const index = JSON.parse(await readFile(SHARE_INDEX, 'utf8')) as Record<string, { filePath: string }>;
      if (index?.[id]?.filePath) filePath = index[id].filePath;
    } catch {}

    const buf = await readFile(filePath);
    return new NextResponse(buf, {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=300'
      }
    });
  } catch {
    return NextResponse.json({ error: 'not found' }, { status: 404 });
  }
}
