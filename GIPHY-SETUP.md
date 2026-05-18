# Giphy Stickers Setup

## Overview
Photo Booth mendukung GIF stickers dari Giphy API. Tanpa API key, app akan fallback ke emoji stickers.

## Get Giphy API Key

### 1. Create Giphy Account
- Buka https://developers.giphy.com/
- Click "Create an Account" atau "Sign In"
- Daftar dengan email/GitHub/Facebook

### 2. Create App
- Setelah login, buka https://developers.giphy.com/dashboard/
- Click "Create an App"
- Pilih "API" (bukan SDK)
- Isi form:
  - **App Name**: Photo Booth MVP
  - **App Description**: Mobile photo booth with sticker support
  - **Category**: Entertainment
- Accept terms & click "Create App"

### 3. Get API Key
- Setelah app dibuat, copy **API Key**
- Format: `abc123xyz456...` (32 characters)

## Configure App

### Update API Route
Edit file: `app/api/stickers/route.ts`

```typescript
// Replace this line:
const GIPHY_API_KEY = 'YOUR_GIPHY_API_KEY_HERE';

// With your actual key:
const GIPHY_API_KEY = 'abc123xyz456...';
```

### Alternative: Environment Variable (Recommended)
Create `.env.local` file:

```env
GIPHY_API_KEY=abc123xyz456...
```

Update `app/api/stickers/route.ts`:

```typescript
const GIPHY_API_KEY = process.env.GIPHY_API_KEY || 'YOUR_GIPHY_API_KEY_HERE';
```

## Test Integration

### 1. Restart Dev Server
```bash
npm run dev
```

### 2. Open Photo Booth
- Buka `http://localhost:3000`
- Start session → capture photos → open editor
- Click "Sticker" tab
- Seharusnya muncul GIF stickers (bukan emoji)

### 3. Verify API Calls
- Open browser DevTools (F12)
- Network tab
- Filter: `stickers`
- Should see: `GET /api/stickers?limit=20` → Status 200

## Giphy API Limits

### Free Tier
- **Rate limit**: 42 requests/hour per IP
- **Daily limit**: 1,000 requests/day
- **Monthly limit**: 1,000,000 requests/month

### Upgrade Options
- **Paid plans**: Higher limits available
- **Production key**: Apply for production access

## Fallback Behavior

### Without API Key
- App uses emoji stickers (⭐🔥❤️😎🎉✨💥💫🌈🦋👑🎯)
- No external API calls
- Works offline

### API Failure
- Network error → fallback to emoji
- Rate limit exceeded → fallback to emoji
- Invalid key → fallback to emoji

## Customization

### Change Sticker Source
Edit `app/api/stickers/route.ts`:

```typescript
// Trending stickers (default)
const GIPHY_ENDPOINT = 'https://api.giphy.com/v1/stickers/trending';

// Search stickers
const GIPHY_ENDPOINT = 'https://api.giphy.com/v1/stickers/search';

// Random stickers
const GIPHY_ENDPOINT = 'https://api.giphy.com/v1/stickers/random';
```

### Adjust Limit
```typescript
// In route.ts
const limit = Math.min(Number(searchParams.get('limit') || 20), 50);

// Change default from 20 to 30:
const limit = Math.min(Number(searchParams.get('limit') || 30), 50);
```

### Filter Content
```typescript
// Add rating parameter (g, pg, pg-13, r)
const endpoint = `${GIPHY_ENDPOINT}?api_key=${GIPHY_API_KEY}&limit=${limit}&rating=pg`;
```

## Alternative: Tenor API

### Switch to Tenor (Google)
Tenor is Google's GIF platform, alternative to Giphy.

1. Get Tenor API key: https://developers.google.com/tenor/guides/quickstart
2. Update endpoint:

```typescript
const TENOR_API_KEY = 'YOUR_TENOR_KEY';
const TENOR_ENDPOINT = 'https://tenor.googleapis.com/v2/featured';

const res = await fetch(`${TENOR_ENDPOINT}?key=${TENOR_API_KEY}&limit=${limit}`);
const data = await res.json();
const stickers = data.results.map((item: any) => ({
  id: item.id,
  url: item.media_formats.tinygif.url,
  type: 'gif'
}));
```

## Troubleshooting

**Stickers not loading?**
- Check API key valid
- Verify network connection
- Check browser console for errors
- Verify rate limits not exceeded

**Only emoji showing?**
- API key not configured
- API request failed
- Check `GIPHY_API_KEY` value

**Rate limit exceeded?**
- Wait 1 hour (free tier resets hourly)
- Upgrade to paid plan
- Implement caching

**CORS errors?**
- API calls go through Next.js API route (no CORS)
- If seeing CORS, check route configuration

## Production Deployment

### Environment Variables
Set in hosting platform:
- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Build & Deploy → Environment
- Railway: Project → Variables

### Security
- Never commit API keys to git
- Use `.env.local` for local dev
- Use platform env vars for production
- Rotate keys if exposed

### Caching (Optional)
Implement Redis/memory cache to reduce API calls:

```typescript
const cache = new Map();
const CACHE_TTL = 3600000; // 1 hour

export async function GET(req: NextRequest) {
  const cacheKey = 'stickers-trending';
  const cached = cache.get(cacheKey);
  
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return NextResponse.json(cached.data);
  }
  
  // Fetch from API...
  const data = { stickers };
  cache.set(cacheKey, { data, timestamp: Date.now() });
  
  return NextResponse.json(data);
}
```

## Resources
- Giphy Developers: https://developers.giphy.com/
- Giphy API Docs: https://developers.giphy.com/docs/api/
- Tenor API: https://developers.google.com/tenor
- Rate Limits: https://developers.giphy.com/docs/api/#rate-limiting
