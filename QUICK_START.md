# Quick Start Guide - Page Summarizer Extension

## ⚡ 5-Minute Setup

### 1️⃣ Prepare Icons
```
Option A: Run this in browser console:
(see ICONS_GUIDE.md for full details)

Option B: Manually create 3 PNG files:
- 16x16px
- 48x48px  
- 128x128px

Save to: page-summarizer-extension/images/
```

### 2️⃣ Load Extension
```
1. Open Chrome → chrome://extensions/
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select your page-summarizer-extension folder
5. Done! Icon appears in toolbar
```

### 3️⃣ Test It
```
1. Visit any article or blog post
2. Click extension icon in toolbar
3. Click "Summarize Page"
4. Watch the magic happen! ✨
```

### 4️⃣ (Optional) Add API Key
For better summaries using HuggingFace:
```
1. Get free key at: huggingface.co/settings/tokens
2. Edit popup.js line 11:
   const HF_API_KEY = 'your_key_here';
3. Save and reload extension (Dev mode)
```

## 📦 Project Contents

```
✅ manifest.json       - Extension config (MV3)
✅ popup.html          - Popup interface
✅ popup.js            - Main logic & API calls
✅ content.js          - Page text extractor
✅ background.js       - Service worker
✅ styles.css          - Beautiful UI styling
✅ images/             - Icon folder (you create)
✅ README.md           - Full documentation
✅ ICONS_GUIDE.md      - Icon generation help
```

## 🎯 Key Features

| Feature | Status |
|---------|--------|
| One-click summarization | ✅ |
| Copy to clipboard | ✅ |
| Loading indicator | ✅ |
| Error handling | ✅ |
| Fallback summarization | ✅ |
| Beautiful UI | ✅ |
| Responsive design | ✅ |

## 🚀 What Happens Behind the Scenes

1. User clicks extension → Shows popup UI
2. User clicks "Summarize" → Extracts page text
3. Sends text to BART API → Gets summary
4. No API key? → Uses local summarization
5. Shows result → User can copy & share

## 💡 Pro Tips

- Works best on: News articles, blogs, Wikipedia
- Doesn't work on: YouTube, Twitter, Chrome special URLs
- For faster testing, use short articles first
- "Generate Another" button is instant

## ❓ Common Issues

| Issue | Solution |
|-------|----------|
| Icons not showing | Create 3 PNGs in images/ folder |
| "No active tab" error | Try different websites |
| No summary appears | Check console for errors |
| Extension not loading | Verify manifest.json is valid |

See **README.md** for detailed troubleshooting!

## 📚 Learn More

- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Guide](https://developer.chrome.com/docs/extensions/mv3/)
- [HuggingFace API](https://huggingface.co/docs)

---

## 🎉 Ready to Go!

You now have a fully functional Chrome extension. Start summarizing!

Questions? Check README.md for detailed docs.
