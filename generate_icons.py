#!/usr/bin/env python3
"""
Generate PNG icons for the Page Summarizer Chrome Extension
Creates 16x16, 48x48, and 128x128 pixel icons with gradient background and 'S' letter
"""

from PIL import Image, ImageDraw
import os

def create_icon(size, output_path):
    """Create a gradient icon with letter 'S'"""
    # Create image with RGB mode
    img = Image.new('RGB', (size, size), color='white')
    draw = ImageDraw.Draw(img)
    
    # Draw gradient background (purple to darker purple)
    for y in range(size):
        # Calculate gradient color
        r = int(102 + (118 - 102) * (y / size))  # 102 to 118
        g = int(126 + (75 - 126) * (y / size))   # 126 to 75
        b = int(234 + (186 - 234) * (y / size))  # 234 to 186
        
        draw.line([(0, y), (size, y)], fill=(r, g, b))
    
    # Draw white 'S' letter in center
    draw.text(
        (size // 2, size // 2),
        'S',
        fill='white',
        anchor='mm',
        font=None  # Uses default font
    )
    
    # Save the icon
    img.save(output_path, 'PNG')
    print(f"✓ Created {output_path} ({size}x{size})")

def main():
    # Create images directory if it doesn't exist
    images_dir = os.path.join(os.path.dirname(__file__), 'images')
    os.makedirs(images_dir, exist_ok=True)
    
    # Define icon sizes
    sizes = [16, 48, 128]
    
    print("🎨 Generating Page Summarizer Extension Icons...")
    print()
    
    for size in sizes:
        output_file = os.path.join(images_dir, f'icon{size}.png')
        create_icon(size, output_file)
    
    print()
    print("✅ All icons generated successfully!")
    print(f"📁 Icons location: {images_dir}")
    print()
    print("Files created:")
    for size in sizes:
        filepath = os.path.join(images_dir, f'icon{size}.png')
        if os.path.exists(filepath):
            filesize = os.path.getsize(filepath)
            print(f"   ✓ icon{size}.png ({filesize} bytes)")

if __name__ == '__main__':
    try:
        main()
    except ImportError:
        print("❌ Error: PIL/Pillow not installed")
        print()
        print("Install it with:")
        print("   pip install Pillow")
        exit(1)
    except Exception as e:
        print(f"❌ Error: {e}")
        exit(1)
