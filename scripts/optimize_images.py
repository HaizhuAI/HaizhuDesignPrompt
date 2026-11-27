"""Convert generated JPG/PNG illustrations in public/images to optimized WebP (max 1600px)."""
import os, glob
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "public", "images")
RAW = os.path.join(ROOT, "assets", "raw")
os.makedirs(RAW, exist_ok=True)
for f in glob.glob(os.path.join(IMG, "*.jpg")) + glob.glob(os.path.join(IMG, "*.png")):
    name = os.path.splitext(os.path.basename(f))[0]
    im = Image.open(f).convert("RGB")
    im.thumbnail((1600, 1600), Image.LANCZOS)
    im.save(os.path.join(IMG, name + ".webp"), "WEBP", quality=80, method=6)
    os.replace(f, os.path.join(RAW, os.path.basename(f)))
    print(name, im.size, os.path.getsize(os.path.join(IMG, name + ".webp")) // 1024, "KB")
