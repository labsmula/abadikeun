import { NextRequest, NextResponse } from 'next/server';
import * as QRCode from 'qrcode';

export async function GET(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await ctx.params;
    const xfHost = req.headers.get('x-forwarded-host');
    const xfProto = req.headers.get('x-forwarded-proto') || 'https';
    const host = xfHost || req.nextUrl.host;
    const origin = `${xfProto}://${host}`;
    const url = `${origin}/share/${id}`;
    const pngBuffer = await QRCode.toBuffer(url, {
      type: 'png',
      width: 320,
      margin: 1,
      color: {
        dark: '#2f1f46',
        light: '#ffffffff'
      }
    });

    return new NextResponse(new Uint8Array(pngBuffer), {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=300'
      }
    });
  } catch {
    return NextResponse.json({ error: 'failed to generate qr' }, { status: 500 });
  }
}
