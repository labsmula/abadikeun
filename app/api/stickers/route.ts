import { NextRequest, NextResponse } from 'next/server';

// Giphy API key - set in .env.local as GIPHY_API_KEY=your_key_here
const GIPHY_API_KEY = process.env.GIPHY_API_KEY || '';
const GIPHY_ENDPOINT = 'https://api.giphy.com/v1/stickers/trending';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q') || '';
    const limit = Math.min(Number(searchParams.get('limit') || 20), 50);
    
    // If no API key, return emoji fallback
    if (!GIPHY_API_KEY || GIPHY_API_KEY === '') {
      return NextResponse.json({
        stickers: [
          { id: 'emoji-1', url: '', emoji: '⭐', type: 'emoji' },
          { id: 'emoji-2', url: '', emoji: '🔥', type: 'emoji' },
          { id: 'emoji-3', url: '', emoji: '❤️', type: 'emoji' },
          { id: 'emoji-4', url: '', emoji: '😎', type: 'emoji' },
          { id: 'emoji-5', url: '', emoji: '🎉', type: 'emoji' },
          { id: 'emoji-6', url: '', emoji: '✨', type: 'emoji' },
          { id: 'emoji-7', url: '', emoji: '💥', type: 'emoji' },
          { id: 'emoji-8', url: '', emoji: '💫', type: 'emoji' },
          { id: 'emoji-9', url: '', emoji: '🌈', type: 'emoji' },
          { id: 'emoji-10', url: '', emoji: '🦋', type: 'emoji' },
          { id: 'emoji-11', url: '', emoji: '👑', type: 'emoji' },
          { id: 'emoji-12', url: '', emoji: '🎯', type: 'emoji' },
        ]
      });
    }

    const endpoint = query 
      ? `https://api.giphy.com/v1/stickers/search?api_key=${GIPHY_API_KEY}&q=${encodeURIComponent(query)}&limit=${limit}`
      : `${GIPHY_ENDPOINT}?api_key=${GIPHY_API_KEY}&limit=${limit}`;

    const res = await fetch(endpoint);
    if (!res.ok) throw new Error('Giphy API failed');
    
    const data = await res.json();
    const stickers = (data?.data || []).map((item: any) => ({
      id: item.id,
      url: item.images?.fixed_height_small?.url || item.images?.fixed_height?.url,
      width: item.images?.fixed_height_small?.width,
      height: item.images?.fixed_height_small?.height,
      type: 'gif'
    }));

    return NextResponse.json({ stickers });
  } catch (err) {
    console.error('Sticker API error:', err);
    // Fallback to emoji
    return NextResponse.json({
      stickers: [
        { id: 'emoji-1', url: '', emoji: '⭐', type: 'emoji' },
        { id: 'emoji-2', url: '', emoji: '🔥', type: 'emoji' },
        { id: 'emoji-3', url: '', emoji: '❤️', type: 'emoji' },
        { id: 'emoji-4', url: '', emoji: '😎', type: 'emoji' },
        { id: 'emoji-5', url: '', emoji: '🎉', type: 'emoji' },
        { id: 'emoji-6', url: '', emoji: '✨', type: 'emoji' },
      ]
    });
  }
}
