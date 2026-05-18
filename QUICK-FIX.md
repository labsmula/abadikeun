# Quick Fix - Canvas Width & API Key

## ✅ Fixed Issues

### 1. Canvas Width ✅
**Problem**: Canvas terlalu sempit, tidak sama dengan header/footer

**Solution**: Changed container width from `max-w-md` (448px) to `max-w-2xl` (672px)

```typescript
// Before
<div className="mx-auto grid gap-3" style={{ maxWidth: '28rem' }}>

// After
<div className="mx-auto max-w-2xl grid gap-3">
```

Now canvas width matches templates gallery page.

### 2. Giphy API Key Error ✅
**Problem**: Error "api is not defined" - API key tidak terbaca

**Root Cause**: Typo di `.env` file:
- Variable name: `GHIPY_API` ❌ → `GIPHY_API_KEY` ✅
- Missing `_KEY` suffix

**Solution**:
1. Fixed `.env` file:
   ```
   GIPHY_API_KEY=wqkJyG4XWGsVK5P7E7fFpdGhF1sTzKHN
   ```

2. Created `.env.local` (Next.js prefers this for development)

### 3. Back Button Navigation ✅
**Problem**: Back button di step 2 tidak kembali ke gallery

**Solution**: Updated `prevStep()` to detect edit mode and redirect to `/templates`

## 🔄 How to Apply

### Restart Dev Server
Setelah mengubah `.env` file, **WAJIB restart dev server**:

```bash
# Stop current server (Ctrl+C)
# Then restart
npm run dev
```

Environment variables hanya di-load saat server start, jadi perubahan `.env` tidak akan terdeteksi tanpa restart.

## 🧪 Testing

### Test Canvas Width
1. Open `/template-builder?mode=create`
2. Canvas sekarang harus lebih lebar
3. Width harus sama dengan header dan footer

### Test Giphy API
1. Open `/template-builder?mode=create`
2. Go to step 3 (Stickers)
3. Should see GIF stickers from Giphy (not just emoji)
4. If still showing emoji, check:
   - `.env.local` exists with correct key
   - Dev server restarted
   - Check browser console for errors

### Test Back Button
1. Open `/templates` (gallery)
2. Click "Edit" on any template
3. Click "Back" button
4. Should return to `/templates` gallery (not previous step)

## 📝 Environment Variables

### File Priority (Next.js)
1. `.env.local` (highest priority, gitignored)
2. `.env.development` (for development)
3. `.env` (lowest priority, can be committed)

### Best Practice
- Use `.env.local` for secrets (API keys, passwords)
- Use `.env` for non-sensitive defaults
- Never commit `.env.local` to git

### Current Setup
```
.env          → GIPHY_API_KEY=wqkJyG4XWGsVK5P7E7fFpdGhF1sTzKHN
.env.local    → GIPHY_API_KEY=wqkJyG4XWGsVK5P7E7fFpdGhF1sTzKHN (copy of .env)
```

## 🐛 Troubleshooting

### Stickers still showing emoji only?
1. Check `.env.local` exists: `ls .env.local`
2. Check content: `cat .env.local`
3. Restart dev server: `npm run dev`
4. Check API response: Open `/api/stickers?limit=10` in browser
5. Check console: Look for "Sticker API error" messages

### Canvas still narrow?
1. Hard refresh browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Clear browser cache
3. Check CSS: Inspect element and verify `max-w-2xl` class applied

### Back button not working?
1. Check if you're in edit mode: URL should have `?edit=tpl-xxx`
2. Check browser console for errors
3. Try clicking "Back" from step 2 (slots)

## 📊 Summary

| Issue | Status | Solution |
|-------|--------|----------|
| Canvas width | ✅ Fixed | Changed to `max-w-2xl` |
| API key error | ✅ Fixed | Fixed typo in `.env` |
| Back navigation | ✅ Fixed | Updated `prevStep()` logic |

## 🚀 Next Steps

After restart, you should see:
- ✅ Wider canvas matching header/footer
- ✅ GIF stickers from Giphy (not just emoji)
- ✅ Back button returns to gallery

If issues persist, check the troubleshooting section above.
