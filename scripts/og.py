"""Draws public/og.png (1200x630), the image shown when the site is shared.
Original art: sunset, sun, sea and palm silhouettes. Needs Pillow and the Impact font (macOS)."""
import math
from PIL import Image, ImageDraw, ImageFont

W, H, S = 1200, 630, 2  # S = supersampling
IMPACT = "/System/Library/Fonts/Supplemental/Impact.ttf"
CREAM, SUN, NIGHT = (255, 244, 220), (255, 210, 122), (43, 26, 63)

img = Image.new("RGB", (W * S, H * S))
d = ImageDraw.Draw(img)
lerp = lambda a, b, t: tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))

# sky
stops = [(0, NIGHT), (0.38, (214, 67, 108)), (0.62, (245, 162, 58)), (0.74, SUN)]
horizon = int(H * S * 0.70)
for y in range(horizon):
    t = y / horizon * 0.74
    for (t0, c0), (t1, c1) in zip(stops, stops[1:]):
        if t0 <= t <= t1:
            d.line([(0, y), (W * S, y)], fill=lerp(c0, c1, (t - t0) / (t1 - t0)))
            break

# sun, cut by the horizon
cx, cy, r = int(W * S * 0.80), horizon - 20 * S, 150 * S
for yy in range(cy - r, min(cy + r, horizon)):
    half = int((r * r - (yy - cy) ** 2) ** 0.5)
    d.line([(cx - half, yy), (cx + half, yy)], fill=lerp((255, 236, 170), (255, 95, 143), (yy - (cy - r)) / (2 * r)))

# sea and the sun's reflection
for y in range(horizon, H * S):
    d.line([(0, y), (W * S, y)], fill=lerp((31, 138, 148), (13, 62, 82), (y - horizon) / (H * S - horizon)))
for i in range(9):
    y = horizon + int((i + 1) ** 1.7 * 4.2 * S)
    w = int((60 + i * 46) * S)
    d.rectangle([cx - w, y, cx + w, y + max(2, i) * S], fill=SUN if i < 4 else (245, 162, 58))

def palm(x, base, h, lean, flip=1, col=(40, 20, 52)):
    tx, ty = x + lean, base - h
    d.polygon([(x - 9 * S, base), (x + lean * 0.4 - 6 * S, base - h * 0.55), (tx - 3 * S, ty), (tx + 3 * S, ty),
               (x + lean * 0.4 + 7 * S, base - h * 0.55), (x + 9 * S, base)], fill=col)
    for ang, ln, droop in [(-165, 95, 40), (-130, 90, 18), (-95, 72, 4), (-55, 92, 16), (-20, 100, 38), (8, 84, 52), (-190, 78, 56)]:
        a = math.radians(ang)
        ex, ey = tx + math.cos(a) * ln * S * flip, ty + math.sin(a) * ln * S + droop * S
        mx, my = tx + math.cos(a) * ln * S * 0.5 * flip, ty + math.sin(a) * ln * S * 0.5 - ln * S * 0.2
        nx, ny = -math.sin(a) * 10 * S, math.cos(a) * 10 * S
        d.polygon([(tx, ty), (mx + nx, my + ny), (ex, ey), (mx - nx, my - ny)], fill=col)

palm(70 * S, H * S, 330 * S, 40 * S)
palm(1130 * S, H * S, 300 * S, -36 * S, -1)
palm(1010 * S, H * S, 170 * S, -18 * S, -1, (52, 28, 66))

font = lambda size: ImageFont.truetype(IMPACT, size * S)
def title(x, y, s, f, fill):
    d.text((x + 5 * S, y + 5 * S), s, font=f, fill=(60, 20, 40))
    d.text((x, y), s, font=f, fill=fill)

title(150 * S, 150 * S, "LEONIDA", font(150), CREAM)
title(150 * S, 300 * S, "WIKI", font(150), SUN)
d.text((154 * S, 468 * S), "O WIKI DE FÃS DE GRAND THEFT AUTO VI", font=font(36), fill=CREAM)
d.text((154 * S, 516 * S), "PERSONAGENS  ·  MISSÕES  ·  MAPA  ·  RÁDIOS  ·  PT + EN", font=font(26), fill=SUN)
f = font(24)
url = "leonida-wiki.vercel.app"
d.rounded_rectangle([154 * S, 566 * S, 154 * S + d.textlength(url, font=f) + 36 * S, 610 * S], radius=22 * S, fill=NIGHT)
d.text((172 * S, 574 * S), url, font=f, fill=SUN)

img.resize((W, H), Image.LANCZOS).save("public/og.png", optimize=True)
print("public/og.png", W, H)
