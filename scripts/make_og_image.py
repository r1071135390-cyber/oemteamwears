"""Generate the 1200x630 Open Graph image from brand assets (no text CDN)."""
import cv2
import numpy as np
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
W, H = 1200, 630
INK = (13, 15, 12)        # BGR of #0C0F0D
VOLT = (62, 255, 216)     # BGR of #D8FF3E
WHITE = (240, 240, 238)
GRAY = (150, 152, 150)

canvas = np.full((H, W, 3), INK, dtype=np.uint8)

# Subtle vertical vignette
vign = np.linspace(0, 40, H, dtype=np.uint16).reshape(H, 1)
canvas = np.clip(canvas.astype(np.int16) + vign[:, :, None].astype(np.int16), 0, 255).astype(np.uint8)

# Right-side product photo: center-crop to 560x630 from the 800x800 soccer kit
photo = cv2.imread(str(ROOT / "public/images/products/gallery/ABUIABACGAAgrvHw0AYok4qFqgIwoAY4oAY.jpg"))
ph, pw = photo.shape[:2]
scale = 630 / ph
photo = cv2.resize(photo, (int(pw * scale), 630), interpolation=cv2.INTER_AREA)
pw = photo.shape[1]
x0 = (pw - 560) // 2
panel = photo[:, x0 : x0 + 560]

# Horizontal feather: blend panel into ink over 240px from its left edge,
# and dim the panel slightly so the studio-white background is less glaring.
blend_w = 240
alpha = np.linspace(0, 1, blend_w).reshape(1, blend_w, 1).astype(np.float32)
mask = np.ones((630, 560, 1), dtype=np.float32)
mask[:, :blend_w, :] = alpha
panel_f = panel.astype(np.float32) * 0.88
region = canvas[:, W - 560 :, :].astype(np.float32)
canvas[:, W - 560 :, :] = (region * (1 - mask) + panel_f * mask).astype(np.uint8)

# Left content block
x = 72
cv2.rectangle(canvas, (x, 96), (x + 8, 160), VOLT, -1)  # accent bar
tx = x + 36
cv2.putText(canvas, "OEM TEAMWEAR", (tx, 152), cv2.FONT_HERSHEY_SIMPLEX, 2.0, WHITE, 6, cv2.LINE_AA)

tag = "CUSTOM TEAMWEAR FOR TEAMS, SCHOOLS,"
tag2 = "CLUBS & ORGANIZATIONS"
for i, line in enumerate([tag, tag2]):
    cv2.putText(canvas, line, (tx, 230 + i * 44), cv2.FONT_HERSHEY_SIMPLEX, 0.78, GRAY, 2, cv2.LINE_AA)

cv2.putText(canvas, "WWW.OEMTEAMWEARS.COM", (tx, 360), cv2.FONT_HERSHEY_SIMPLEX, 0.9, VOLT, 2, cv2.LINE_AA)

out = ROOT / "public/og.jpg"
cv2.imwrite(str(out), canvas, [cv2.IMWRITE_JPEG_QUALITY, 88])
print("written", out, out.stat().st_size, "bytes")
