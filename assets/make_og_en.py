"""Build the English og:image for aidodo.kr/en (1200x630) from the approved portrait."""
from PIL import Image, ImageDraw, ImageFont

SRC = "/workspace/work/aidodo-deploy/assets/lino-portrait.jpg"
FB = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
FR = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"
OUT = "/workspace/work/aidodo-deploy/assets/og-aidodo-en.jpg"

NAVY = (15, 23, 42)
NAVY_2 = (23, 34, 56)
GOLD = (201, 162, 111)
WHITE = (255, 255, 255)
MUTED = (176, 187, 204)


def cover(im, w, h):
    r = max(w / im.width, h / im.height)
    im2 = im.resize((int(im.width * r + 1), int(im.height * r + 1)), Image.LANCZOS)
    left = (im2.width - w) // 2
    top = int((im2.height - h) * 0.18)
    return im2.crop((left, top, left + w, top + h))


def text(d, xy, s, font, fill, tracking=0):
    if tracking == 0:
        d.text(xy, s, font=font, fill=fill)
        return
    x, y = xy
    for c in s:
        d.text((x, y), c, font=font, fill=fill)
        x += d.textlength(c, font=font) + tracking


def build(w=1200, h=630):
    img = Image.new("RGB", (w, h), NAVY)
    d = ImageDraw.Draw(img)
    for y in range(h):
        t = y / h
        c = tuple(int(NAVY[i] + (NAVY_2[i] - NAVY[i]) * t) for i in range(3))
        d.line([(0, y), (w, y)], fill=c)

    pw = int(w * 0.42)
    px = w - pw
    img.paste(cover(Image.open(SRC).convert("RGB"), pw, h), (px, 0))
    scrim = Image.new("L", (w, h), 0)
    sd = ImageDraw.Draw(scrim)
    for x in range(px - 160, px + 180):
        sd.line([(x, 0), (x, h)], fill=int(255 * (1 - (x - (px - 160)) / 340) ** 0.9))
    sd.rectangle([0, 0, px - 160, h], fill=255)
    img = Image.composite(Image.new("RGB", (w, h), NAVY), img, scrim)
    d = ImageDraw.Draw(img)

    d.rectangle([64, 64, 112, 68], fill=GOLD)
    text(d, (64, 86), "AIDODO  ·  AI WORKFLOW TRIAGE", ImageFont.truetype(FB, 17), GOLD, tracking=3)

    f_h1 = ImageFont.truetype(FB, 46)
    text(d, (62, 158), "AI writes the draft.", f_h1, WHITE)
    text(d, (62, 214), "Approval is where it stops.", f_h1, WHITE)
    text(d, (64, 296), "A two-page brief for SMBs, from one workflow you name.", ImageFont.truetype(FR, 21), MUTED)
    text(d, (64, 328), "$149 · delivered by email within 24 hours", ImageFont.truetype(FR, 21), MUTED)
    text(d, (64, h - 92), "Youngdo Lee (Lino)  ·  Founder & Chairman, KRSYS", ImageFont.truetype(FR, 19), (200, 209, 222))
    img.save(OUT, quality=90, optimize=True, progressive=True)
    return OUT


if __name__ == "__main__":
    print(build())
