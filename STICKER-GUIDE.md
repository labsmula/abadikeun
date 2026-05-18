# Sticker GIF Guide

## Cara Menggunakan Sticker di Photo Booth

### Lokasi Sticker
Sticker GIF tersedia di **Editor** setelah capture foto:

```
Flow:
1. Start Session → Capture Photos
2. Open Editor
3. Click tab "Sticker" (tab ke-3)
4. Pilih sticker GIF atau emoji
5. Drag sticker ke posisi yang diinginkan
6. Finish → Download/Share
```

### Step-by-Step

#### 1. Capture Photos
- Buka halaman utama (`/`)
- Pilih jumlah foto (3 atau 6)
- Start Session → Start Capture
- Pose untuk setiap foto

#### 2. Open Editor
- Setelah capture selesai
- Click "Open Editor"
- Akan masuk ke editor screen

#### 3. Access Sticker Tab
- Di editor, ada 4 tabs:
  - **Template** (pilih template)
  - **Text** (tambah text)
  - **Sticker** ← Click ini!
  - **Style** (filter & warna)

#### 4. Pilih Sticker
- Tab Sticker menampilkan grid sticker
- **Dengan Giphy API**: Muncul GIF stickers animasi
- **Tanpa API**: Muncul emoji stickers (⭐🔥❤️😎🎉✨)

#### 5. Add Sticker
- Click sticker yang diinginkan
- Sticker muncul di tengah canvas
- Drag untuk reposition
- Bisa tambah multiple stickers

#### 6. Finish
- Click "Finish Booth"
- Sticker akan ter-render di final image
- Download atau Share

## Verifikasi Giphy API

### Check API Key Sudah Inject
1. Buka file: `app/api/stickers/route.ts`
2. Cek line:
   ```typescript
   const GIPHY_API_KEY = 'YOUR_GIPHY_API_KEY_HERE';
   ```
3. Pastikan sudah diganti dengan API key asli

### Test API Endpoint
1. Start dev server:
   ```bash
   npm run dev
   ```

2. Buka browser DevTools (F12)

3. Test endpoint langsung:
   ```
   http://localhost:3000/api/stickers?limit=20
   ```

4. Response yang benar:
   ```json
   {
     "stickers": [
       {
         "id": "abc123",
         "url": "https://media.giphy.com/...",
         "width": 200,
         "height": 200,
         "type": "gif"
       },
       ...
     ]
   }
   ```

5. Response jika API key salah/tidak ada:
   ```json
   {
     "stickers": [
       {
         "id": "emoji-1",
         "url": "",
         "emoji": "⭐",
         "type": "emoji"
       },
       ...
     ]
   }
   ```

### Test di Photo Booth
1. Buka `/`
2. Start session → capture → editor
3. Click tab "Sticker"
4. **Jika API key benar**: Muncul GIF animasi
5. **Jika API key salah**: Muncul emoji biasa

### Debug Network Request
1. Buka DevTools → Network tab
2. Filter: `stickers`
3. Capture foto → open editor → click Sticker tab
4. Lihat request: `GET /api/stickers?limit=20`
5. Check response:
   - Status 200 = OK
   - Response body berisi array stickers
   - Jika ada GIF URLs = API key benar
   - Jika hanya emoji = API key salah/tidak ada

## Troubleshooting

### Sticker Tab Tidak Muncul
**Problem**: Tab Sticker tidak ada di editor

**Solution**:
- Pastikan sudah di step "Editor" (bukan Preview/Finish)
- Reload page
- Check browser console untuk errors

### Hanya Emoji, Tidak Ada GIF
**Problem**: Sticker tab hanya menampilkan emoji (⭐🔥❤️)

**Possible causes**:
1. **API key belum di-set**
   - Check `app/api/stickers/route.ts`
   - Pastikan `GIPHY_API_KEY` sudah diganti

2. **API key salah**
   - Verify key di Giphy dashboard
   - Copy-paste ulang (pastikan tidak ada spasi)

3. **Rate limit exceeded**
   - Giphy free tier: 42 requests/hour
   - Wait 1 hour atau upgrade plan

4. **Network error**
   - Check internet connection
   - Check browser console untuk errors

### Sticker Tidak Muncul di Final Image
**Problem**: Sticker hilang setelah click "Finish"

**Solution**:
- Pastikan sticker sudah di-add (muncul di editor overlay)
- Check browser console untuk errors
- Reload dan coba lagi

### GIF Tidak Animasi di Final Image
**Expected behavior**: GIF di final image adalah **static frame**, bukan animasi

**Why**: Canvas API render GIF sebagai single frame (first frame)

**Workaround**: Tidak ada - ini limitation dari Canvas API

## Advanced: Custom Sticker Source

### Ganti ke Tenor API
Edit `app/api/stickers/route.ts`:

```typescript
// Ganti Giphy dengan Tenor
const TENOR_API_KEY = 'YOUR_TENOR_KEY';
const endpoint = `https://tenor.googleapis.com/v2/featured?key=${TENOR_API_KEY}&limit=${limit}`;

const res = await fetch(endpoint);
const data = await res.json();
const stickers = data.results.map((item: any) => ({
  id: item.id,
  url: item.media_formats.tinygif.url,
  type: 'gif'
}));
```

### Add Custom Sticker Pack
Edit `app/api/stickers/route.ts`:

```typescript
// Tambah custom stickers
const CUSTOM_STICKERS = [
  { id: 'custom-1', url: '/stickers/custom1.gif', type: 'gif' },
  { id: 'custom-2', url: '/stickers/custom2.gif', type: 'gif' },
];

// Combine dengan Giphy
const stickers = [...CUSTOM_STICKERS, ...giphyStickers];
```

### Filter by Category
```typescript
// Search specific category
const query = 'love'; // or 'funny', 'party', etc
const endpoint = `https://api.giphy.com/v1/stickers/search?api_key=${GIPHY_API_KEY}&q=${query}&limit=${limit}`;
```

## Performance Tips

### Reduce Sticker Count
Edit `app/page.tsx`:

```typescript
// Change from 20 to 12 stickers
const res = await fetch('/api/stickers?limit=12', { cache: 'no-store' });
```

### Cache Stickers
Stickers di-cache otomatis di `state.templateImageCache`

### Preload on Init
Stickers di-load saat app init:
```typescript
loadDynamicStickers().then(() => { renderStickerPalette(); });
```

## FAQ

**Q: Berapa banyak sticker yang bisa ditambahkan?**
A: Unlimited, tapi recommended max 5-10 per photo strip

**Q: Bisa resize sticker?**
A: Belum support resize manual, size fixed per sticker type

**Q: Bisa rotate sticker?**
A: Belum support rotation

**Q: Sticker bisa di layer order?**
A: Sticker selalu di atas foto, order by add sequence

**Q: Bisa delete sticker setelah di-add?**
A: Belum ada delete button, reload editor untuk reset

**Q: GIF animasi di final image?**
A: Tidak, Canvas API render GIF sebagai static frame

**Q: Bisa upload custom sticker?**
A: Belum support, tapi bisa add via custom sticker pack (see Advanced)

## Summary

### ✅ Cara Pakai Sticker:
1. Capture foto
2. Open Editor
3. Click tab "Sticker" (tab ke-3)
4. Click sticker → drag ke posisi
5. Finish → sticker ter-render di final image

### ✅ Verifikasi API Key:
1. Check `app/api/stickers/route.ts`
2. Test endpoint: `/api/stickers?limit=20`
3. Test di photo booth: Editor → Sticker tab
4. Jika muncul GIF = API key benar ✅
5. Jika hanya emoji = API key salah/tidak ada ❌

### 🎯 Next Steps:
- Test sticker di photo booth
- Verify GIF stickers muncul
- Try different stickers
- Share hasil dengan sticker!
