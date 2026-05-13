#!/usr/bin/env python3
"""Remove backgrounds from art images using rembg AI model."""
import os
import sys
from pathlib import Path

try:
    from rembg import remove
    from PIL import Image
    import io
except ImportError:
    print("ERROR: rembg or pillow not installed. Run: pip3 install rembg pillow")
    sys.exit(1)

ART_DIR = Path(__file__).parent.parent / "public" / "art"

# Source v2 files → output transparent files
ART_FILES = [
    ("art-rocket-v2.png",    "art-rocket-t.png"),
    ("art-deep-scan-v2.png", "art-deep-scan-t.png"),
    ("art-file-types-v2.png","art-file-types-t.png"),
    ("art-preview-v2.png",   "art-preview-t.png"),
    ("art-junk-v2.png",      "art-junk-t.png"),
    ("art-contacts-v2.png",  "art-contacts-t.png"),
]

def remove_background(src_path: Path, dst_path: Path) -> None:
    print(f"  Processing: {src_path.name} → {dst_path.name}")
    with open(src_path, "rb") as f:
        input_data = f.read()
    output_data = remove(input_data)
    img = Image.open(io.BytesIO(output_data)).convert("RGBA")
    img.save(dst_path, "PNG")
    print(f"  ✅ Saved: {dst_path.name} ({img.size[0]}×{img.size[1]})")

def main():
    print(f"\n🎨 Background Removal — rembg AI\n{'='*44}")
    print(f"Art dir: {ART_DIR}\n")
    
    for src_name, dst_name in ART_FILES:
        src = ART_DIR / src_name
        dst = ART_DIR / dst_name
        if not src.exists():
            print(f"  ⚠️  SKIP (not found): {src_name}")
            continue
        try:
            remove_background(src, dst)
        except Exception as e:
            print(f"  ❌ ERROR on {src_name}: {e}")
    
    print(f"\n✅ Done! Transparent PNGs saved to {ART_DIR}")

if __name__ == "__main__":
    main()
