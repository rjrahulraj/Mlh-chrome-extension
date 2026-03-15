# Page Summarizer - Chrome Extension (Manifest V3)

A powerful Chrome extension that instantly summarizes any webpage with a single click.

## 📋 Features

- ✨ One-click page summarization
- 📊 Smart text extraction from webpages
- 🔄 Fallback local summarization (no API key required)
- 📋 Copy summary to clipboard
- ⚡ Fast processing with optimized text limiting
- 🎨 Clean, modern UI with loading states
- 📱 Responsive design
- ❌ Comprehensive error handling

## 📁 Project Structure

```
page-summarizer-extension/
├── manifest.json          # Extension configuration (MV3)
├── popup.html             # Popup UI
├── popup.js               # Popup logic & API calls
├── content.js             # Page text extraction
├── background.js          # Service worker
├── styles.css             # Styling
├── images/                # Icon directory
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md              # This file
```

## 🚀 Installation & Setup

### Step 1: Clone or Download the Extension Files

Save all the extension files in a folder called `page-summarizer-extension`.

### Step 2: Create Placeholder Icons (Important!)

The extension requires icons. You can either:

**Option A: Create simple colored PNGs**
- Create three files in the `images/` folder:
  - `icon16.png` (16x16 pixels)
  - `icon48.png` (48x48 pixels)
  - `icon128.png` (128x128 pixels)

You can use an online tool like:
- [PNG Generator](https://www.pnggen.com/)
- [Favicon Generator](https://favicon.io/)

Or use a graphics editor to create simple colored squares.

**Option B: Use the provided canvas script**

Run this in your browser console to generate placeholder PNGs:

```javascript
// Create icon function
function createIcon(size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Draw gradient background
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // Draw text
  ctx.fillStyle = 'white';
  ctx.font = `bold ${size / 2}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('S', size / 2, size / 2);

  // Download
  canvas.toBlob(blob => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `icon${size}.png`;
    a.click();
  });
}

// Create all icon sizes
createIcon(16);
createIcon(48);
createIcon(128);
```

### Step 3: Load the Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **Load unpacked**
4. Navigate to your `page-summarizer-extension` folder and select it
5. The extension should now appear in your extensions list!

### Step 4: Set Up API Key (Optional but Recommended)

For best results, get a free HuggingFace API key:

1. Go to [HuggingFace.co](https://huggingface.co) and create a free account
2. Navigate to [Account Settings → API Tokens](https://huggingface.co/settings/tokens)
3. Create a new token with read access
4. Edit `popup.js` and replace:
   ```javascript
   const HF_API_KEY = 'YOUR_HUGGINGFACE_API_KEY';
   ```
   with your actual API key:
   ```javascript
   const HF_API_KEY = 'hf_xxxxxxxxxxxxxxxxxxxxxx';
   ```

> **Note:** The extension will still work without an API key using local summarization, but it produces less refined summaries.

## 📖 Usage

1. **Click the extension icon** in your Chrome toolbar
2. **Click "Summarize Page"** button
3. **Wait** for the summary to generate (shows loading indicator)
4. **View the summary** in the popup
5. **Copy to clipboard** using the "Copy" button
6. **Generate another** summary using the "Generate Another" button

## 🎨 Customization

### Change Primary Color

Edit `styles.css` and modify:
```css
:root {
  --primary-color: #6366f1;
  --primary-dark: #4f46e5;
  /* ... other colors ... */
}
```

### Adjust Summary Length

In `popup.js`, modify the API parameters:
```javascript
parameters: {
  min_length: 50,      // Minimum words
  max_length: 150      // Maximum words
}
```

### Change Local Summarization Algorithm

Edit the `generateLocalSummary()` function in `popup.js` to adjust:
- Summary length: `Math.ceil(sentences.length / 2)`
- Word frequency threshold: `word.length > 3`

## 🔧 Technical Details

### Permissions Used

- `activeTab` - Access the current active tab
- `scripting` - Inject content scripts

### APIs Used

- **HuggingFace Inference API** - Remote summarization
- **Chrome Tabs API** - Get active tab
- **Chrome Runtime Messaging** - Communication between popup and content script
- **Clipboard API** - Copy to clipboard

### Text Processing

- **Maximum text limit:** 3000 characters (adjustable)
- **Hidden elements removed:** Scripts, styles, nav, footer, ads
- **Extra whitespace cleaned:** Yes
- **URLs removed:** Yes

## ⚠️ Troubleshooting

### "No active tab found"
- Make sure the extension is running on a regular webpage (not chrome://, edge:// URLs)
- Try refreshing the page and clicking the button again

### "Could not extract text from this page"
- The page may be loading dynamically with JavaScript
- Try refreshing and waiting for the page to fully load

### API Returns Error
- Your HuggingFace API key may be invalid or rate-limited
- The extension will automatically fall back to local summarization
- Check your API tokens at [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)

### Icons Not Showing
- Make sure the `images/` folder exists and contains the three PNG files
- Icon files must be named exactly: `icon16.png`, `icon48.png`, `icon128.png`

### Extension Not Loading
- Make sure all files are in the root directory
- Check the console for errors: right-click extension → Manage extension → Errors
- Verify `manifest.json` is valid JSON

## 🔍 How It Works

### 1. Click Extension
- User clicks the extension icon in the toolbar
- `popup.html` displays the UI

### 2. User Clicks "Summarize"
- `popup.js` gets the active tab ID
- Sends a message to the content script

### 3. Extract Text
- `content.js` receives the message
- Extracts visible text from the webpage
- Sends text back to popup

### 4. Summarize
- `popup.js` limits text to 3000 characters
- Calls HuggingFace API (or local summarization)
- Receives summary

### 5. Display
- Summary displayed in `resultContainer`
- User can copy or generate another

## 📝 File Descriptions

| File | Purpose |
|------|---------|
| `manifest.json` | Extension metadata & configuration |
| `popup.html` | UI structure & elements |
| `popup.js` | UI interactions & API calls |
| `content.js` | Page text extraction |
| `background.js` | Service worker for extension lifecycle |
| `styles.css` | All styling & UI components |
| `images/` | Extension icons |

## 🚀 Performance Tips

- The extension limits text to 3000 characters to ensure fast processing
- Local summarization is instant (no API calls needed)
- Loading time with API usually 2-5 seconds depending on internet

## 📄 Example Websites That Work Well

- News articles
- Blog posts
- Wikipedia pages
- Documentation
- Research papers
- Product reviews
- Technical tutorials

## 🐛 Limitations

- Cannot summarize:
  - Chrome special URLs (chrome://, edge://, etc.)
  - Pages with only images
  - Pages that aggressively block content scripts
  - Very short pages (< 100 words)

- Local summarization is basic (keyword frequency-based)
- API has rate limits on free tier (~5 calls per minute)

## 📚 Learn More

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Guide](https://developer.chrome.com/docs/extensions/mv3/)
- [HuggingFace API Docs](https://huggingface.co/docs)
- [Chrome Tabs API](https://developer.chrome.com/docs/extensions/reference/tabs/)

## 📄 License

This project is open source and available for personal and commercial use.

## 💡 Tips

- Start with smaller pages to test
- Copy summaries for sharing
- Adjust colors in CSS for your preference
- The "Generate Another" button is faster than restarting

---

**Enjoy summarizing! 📄✨**
