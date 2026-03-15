# Icon Generation Guide

Since the extension needs images, here's how to quickly create placeholder icons.

## Quick Option: Node.js Script

If you have Node.js installed, create `generate-icons.js` in the project root:

```javascript
const Canvas = require('canvas');
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'images');

// Create images directory if it doesn't exist
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir);
}

function createIcon(size) {
  const canvas = new Canvas(size, size);
  const ctx = canvas.getContext('2d');

  // Draw gradient background
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // Draw letter "S"
  ctx.fillStyle = 'white';
  ctx.font = `bold ${Math.floor(size * 0.6)}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('S', size / 2, size / 2);

  // Save
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(path.join(imagesDir, `icon${size}.png`), buffer);
  console.log(`Created icon${size}.png`);
}

createIcon(16);
createIcon(48);
createIcon(128);
console.log('All icons generated successfully!');
```

Run with: `node generate-icons.js`

## Manual Option: Paint.NET or Photoshop

1. Create three new images:
   - 16x16 pixels
   - 48x48 pixels
   - 128x128 pixels

2. Fill with gradient (purple #667eea to #764ba2)

3. Add white letter "S" in the center

4. Export as PNG to `images/` folder with names:
   - `icon16.png`
   - `icon48.png`
   - `icon128.png`

## Online Option: Browser-based

Copy this and run it in your browser console:

```javascript
function downloadIcon(size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  
  const ctx = canvas.getContext('2d');
  
  // Gradient
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  
  // Text
  ctx.fillStyle = 'white';
  ctx.font = `bold ${size * 0.6}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('S', size / 2, size / 2);
  
  // Download
  canvas.toBlob(blob => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `icon${size}.png`;
    link.click();
    URL.revokeObjectURL(url);
  });
}

// Generate all three sizes
downloadIcon(16);
setTimeout(() => downloadIcon(48), 500);
setTimeout(() => downloadIcon(128), 1000);
```

Then move all three PNGs to the `images/` folder.

## Important Notes

✅ File names must be exact:
- `icon16.png` (not icon_16, icon16x16, etc.)
- `icon48.png`
- `icon128.png`

✅ Must be PNG format (not JPG or other formats)

✅ All files go in the `images/` folder

✅ The manifest.json expects exactly these three sizes

## Verification

After creating icons, you should have:
```
page-summarizer-extension/
├── images/
│   ├── icon16.png      ✓
│   ├── icon48.png      ✓
│   └── icon128.png     ✓
└── ... other files ...
```

Then load the extension in Chrome!
