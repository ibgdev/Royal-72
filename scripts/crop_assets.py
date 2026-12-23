import os
from PIL import Image, ImageFilter

OUT_DIR = "src/assets/dishes"
os.makedirs("src/assets", exist_ok=True)
os.makedirs(OUT_DIR, exist_ok=True)

# 1. Process logo.jpeg -> transparent webp (remove white background cleanly)
logo = Image.open("assets/logo.jpeg").convert("RGBA")
datas = logo.getdata()
new_data = []
for r, g, b, a in datas:
    # Luminance / near-white check for clean anti-aliased edge removal
    min_c = min(r, g, b)
    if min_c > 240:
        new_data.append((r, g, b, 0))
    elif min_c > 195:
        # Smoothly feather near-white pixels based on how close to white they are
        alpha = int(255 * (240 - min_c) / 45)
        new_data.append((r, g, b, alpha))
    else:
        new_data.append((r, g, b, 255))
logo.putdata(new_data)
# Trim empty borders with small padding
bbox = logo.getbbox()
if bbox:
    pad = 24
    x0 = max(0, bbox[0] - pad)
    y0 = max(0, bbox[1] - pad)
    x1 = min(logo.width, bbox[2] + pad)
    y1 = min(logo.height, bbox[3] + pad)
    logo = logo.crop((x0, y0, x1, y1))
logo.thumbnail((800, 800), Image.Resampling.LANCZOS)
logo.save("src/assets/logo.webp", "WEBP", quality=92, method=6)
print("Saved src/assets/logo.webp", logo.size)

# Also copy/optimize full flyers as webp in src/assets for reference/hero accents
for name in ["0", "1", "2", "3"]:
    im = Image.open(f"assets/{name}.jpeg").convert("RGB")
    im.thumbnail((1200, 1600), Image.Resampling.LANCZOS)
    im.save(f"src/assets/{name}.webp", "WEBP", quality=82, method=6)
    print(f"Saved src/assets/{name}.webp", im.size)

# Crop helper: fractions (left, top, right, bottom) of 1536x2048
def save_crop(src_path, box_frac, out_name, max_size=700, quality=88):
    im = Image.open(src_path).convert("RGB")
    w, h = im.size
    box = (
        int(box_frac[0] * w),
        int(box_frac[1] * h),
        int(box_frac[2] * w),
        int(box_frac[3] * h),
    )
    crop = im.crop(box)
    crop.thumbnail((max_size, max_size), Image.Resampling.LANCZOS)
    path = os.path.join(OUT_DIR, f"{out_name}.webp")
    crop.save(path, "WEBP", quality=quality, method=6)
    print(f"Saved {path} {crop.size}")
    return crop

# --- Crops from 1.jpeg (Riz Crousty & Burgers) ---
# Coordinates estimated carefully from 1.jpeg
crops = {
    # Riz Crousty (row 1: 3 bowls, row 2: 2 bowls)
    "riz-sucre":       ("assets/1.jpeg", (0.088, 0.228, 0.352, 0.358)),
    "riz-piquant":     ("assets/1.jpeg", (0.368, 0.228, 0.632, 0.358)),
    "riz-boursin":     ("assets/1.jpeg", (0.648, 0.228, 0.918, 0.358)),
    "riz-chevre-miel": ("assets/1.jpeg", (0.225, 0.380, 0.495, 0.512)),
    "riz-curry":       ("assets/1.jpeg", (0.505, 0.380, 0.775, 0.512)),

    # Burgers (row 1: 3 burgers, row 2: 2 burgers)
    "burger-simply":         ("assets/1.jpeg", (0.068, 0.652, 0.242, 0.750)),
    "burger-double-smash":   ("assets/1.jpeg", (0.352, 0.648, 0.506, 0.752)),
    "burger-double-chicken": ("assets/1.jpeg", (0.648, 0.644, 0.796, 0.752)),
    "burger-big-smash":      ("assets/1.jpeg", (0.088, 0.766, 0.278, 0.892)),
    "burger-savoyard":       ("assets/1.jpeg", (0.510, 0.770, 0.698, 0.888)),

    # --- Crops from 2.jpeg (Tacos & Sandwichs) ---
    "tacos-hero":        ("assets/2.jpeg", (0.530, 0.184, 0.992, 0.458)),
    "sandwich-kebab":    ("assets/2.jpeg", (0.080, 0.558, 0.368, 0.646)),
    "sandwich-poulet":   ("assets/2.jpeg", (0.080, 0.646, 0.368, 0.736)),
    "sandwich-americain":("assets/2.jpeg", (0.080, 0.736, 0.368, 0.822)),
    "sandwich-layaly":   ("assets/2.jpeg", (0.080, 0.822, 0.368, 0.916)),

    # --- Crops from 3.jpeg (Pitta, Salades, Desserts, Boissons) ---
    "pitta-hero":         ("assets/3.jpeg", (0.072, 0.258, 0.468, 0.422)),
    "salade-hero":        ("assets/3.jpeg", (0.562, 0.246, 0.920, 0.415)),
    "dessert-cookies":    ("assets/3.jpeg", (0.080, 0.768, 0.228, 0.840)),
    "dessert-tarte-daims":("assets/3.jpeg", (0.222, 0.765, 0.362, 0.842)),
    "dessert-tiramisu":   ("assets/3.jpeg", (0.356, 0.760, 0.468, 0.838)),
    "boisson-hero":       ("assets/3.jpeg", (0.565, 0.766, 0.925, 0.892)),
}

# Build contact sheet to verify every crop visually
items = []
for name, (src, box) in crops.items():
    im = save_crop(src, box, name, max_size=640)
    items.append((name, im))

# Make contact sheet (4 columns)
cols = 4
rows = (len(items) + cols - 1) // cols
cell_w, cell_h = 300, 220
sheet = Image.new("RGB", (cols * cell_w, rows * cell_h), (42, 8, 11))
from PIL import ImageDraw
draw = ImageDraw.Draw(sheet)
for idx, (name, im) in enumerate(items):
    r, c = divmod(idx, cols)
    x0, y0 = c * cell_w, r * cell_h
    thumb = im.copy()
    thumb.thumbnail((cell_w - 16, cell_h - 36), Image.Resampling.LANCZOS)
    px = x0 + (cell_w - thumb.width) // 2
    py = y0 + 26 + (cell_h - 36 - thumb.height) // 2
    sheet.paste(thumb, (px, py))
    draw.rectangle([x0, y0, x0 + cell_w - 1, y0 + cell_h - 1], outline=(214, 173, 85), width=1)
    draw.text((x0 + 8, y0 + 6), name, fill=(245, 217, 142))
sheet.save("src/assets/_crop_sheet.jpg", "JPEG", quality=85)
print("Saved contact sheet src/assets/_crop_sheet.jpg")
