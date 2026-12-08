"""Build the video poster and og:image for aidodo.kr from the approved lecturer photo."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SRC = "/workspace/attachments/2026-12-08/9194-90e1901192594bb98a1815cb570d19b2.jpg"
FONTS = "/usr/share/fonts/pickle-hwp/"
F_REG = FONTS + "NotoSansCJKkr-Regular.otf"
OUT_POSTER = "/workspace/work/aidodo-deploy/assets/lino-ax-preview-poster.jpg"
OUT_OG = "/workspace/work/aidodo-deploy/assets/og-aidodo.jpg"

NAVY = (15, 23, 42)
NAVY_2 = (23, 34, 56)
GOLD = (201, 162, 111)
WHITE = (255, 255, 255)
MUTED = (176, 187, 204)


def cover(im, w, h):
    r = max(w / im.width, h / im.height)
    im2 = im.resize((int(im.width * r + 1), int(im.height * r + 1)), Image.LANCZOS)
    left = (im2.width - w) // 2
    top = int((im2.height - h) * 0.32)
    return im2.crop((left, top, left + w, top + h))


def text(d, xy, s, font, fill, tracking=0, anchor="la"):
    """Draw text with optional letter tracking."""
    if tracking == 0:
        d.text(xy, s, font=font, fill=fill, anchor=anchor)
        return
    x, y = xy
    if anchor[0] == "r":
        w = sum(d.textlength(c, font=font) + tracking for c in s) - tracking
        x -= w
    for c in s:
        d.text((x, y), c, font=font, fill=fill)
        x += d.textlength(c, font=font) + tracking


def build_poster(w=1600, h=900, out=OUT_POSTER):
    img = Image.new("RGBG", (w, h)) if False else Image.new("RGB", (w, h), NAVY)
    d = ImageDraw.Draw(img)

    # subtle vertical gradient background
    for y in range(h):
        t = y / h
        c = tuple(int(NAVY[i] + (NAVY_2[i] - NAVY[i]) * t) for i in range(3))
        d.line([(0, y), (w, y)], fill=c)

    # photo on the right
    pw = int(w * 0.60)
    px = w - pw
    photo = cover(Image.open(SRC).convert("RGB"), pw, h)
    photo = photo.filter(ImageFilter.GaussianBlur(0.4))
    img.paste(photo, (px, 0))

    # gradient scrim from navy into the photo
    scrim = Image.new("L", (w, h), 0)
    sd = ImageDraw.Draw(scrim)
    fade_start = px - 260
    fade_end = px + 340
    for x in range(fade_start, fade_end):
        a = int(255 * (1 - (x - fade_start) / (fade_end - fade_start)) ** 0.85)
        sd.line([(x, 0), (x, h)], fill=a)
    sd.rectangle([0, 0, fade_start, h], fill=255)
    navy_layer = Image.new("RGB", (w, h), NAVY)
    img = Image.composite(navy_layer, img, scrim)

    # bottom vignette for depth
    d = ImageDraw.Draw(img)
    vign = Image.new("L", (w, h), 0)
    vd = ImageDraw.Draw(vign)
    for y in range(int(h * 0.55), h):
        a = int(120 * max(0.0, (y - h * 0.55) / (h * 0.45)) ** 1.6)
        vd.line([(0, y), (w, y)], fill=a)
    img = Image.composite(Image.new("RGB", (w, h), (6, 10, 20)), img, vign)
    d = ImageDraw.Draw(img)

    # thin gold rule accents
    d.rectangle([96, 96, 160, 101], fill=GOLD)

    f_eye = ImageFont.truetype(F_REG, 26)
    f_h1 = ImageFont.truetype(F_REG, 74)
    f_h2 = ImageFont.truetype(F_REG, 44)
    f_meta = ImageFont.truetype(F_REG, 28)
    f_tag = ImageFont.truetype(F_REG, 24)

    text(d, (96, 124), "AIDODO · AX LECTURE 1-1", f_eye, GOLD, tracking=4)

    # headline with faux bold
    text(d, (92, 250), "리노의 60분 AX 강의", f_h1, WHITE)
    text(d, (92, 250), "리노의 60분 AX 강의", f_h1, WHITE)
    text(d, (94, 348), "1장 1절 · 나만 뒤처지고 있나?", f_h2, (226, 232, 240))
    text(d, (96, 350), "1장 1절 · 나만 뒤처지고 있나?", f_h2, (226, 232, 240))

    # play pill
    py = 500
    d.rounded_rectangle([94, py, 94 + 300, py + 76], radius=38, fill=(255, 255, 255))
    d.polygon([(133, py + 24), (133, py + 52), (159, py + 38)], fill=NAVY)
    text(d, (176, py + 20), "맛보기 재생", ImageFont.truetype(F_REG, 30), NAVY)

    text(d, (96, py + 108), "2분 37초 · AI 강연자 맛보기 (자막 포함)", f_meta, MUTED)

    # bottom line
    d.line([(96, h - 126), (96 + 520, h - 126)], fill=(70, 82, 102), width=1)
    text(d, (96, h - 100), "케이알시스 창업자이자 의장 이영도 · 작가 리노", f_tag, (196, 205, 220))

    img.save(out, quality=92, optimize=True, progressive=True)
    return out


def build_og(out=OUT_OG, w=1200, h=630):
    """OG image: navy card with headline, photo on the right."""
    img = Image.new("RGB", (w, h), NAVY)
    d = ImageDraw.Draw(img)
    for y in range(h):
        t = y / h
        c = tuple(int(NAVY[i] + (NAVY_2[i] - NAVY[i]) * t) for i in range(3))
        d.line([(0, y), (w, y)], fill=c)

    pw = int(w * 0.42)
    px = w - pw
    photo = cover(Image.open(SRC).convert("RGB"), pw, h)
    img.paste(photo, (px, 0))
    scrim = Image.new("L", (w, h), 0)
    sd = ImageDraw.Draw(scrim)
    for x in range(px - 160, px + 180):
        sd.line([(x, 0), (x, h)], fill=int(255 * (1 - (x - (px - 160)) / 340) ** 0.9))
    sd.rectangle([0, 0, px - 160, h], fill=255)
    img = Image.composite(Image.new("RGB", (w, h), NAVY), img, scrim)
    d = ImageDraw.Draw(img)

    d.rectangle([64, 64, 112, 68], fill=GOLD)
    text(d, (64, 88), "AIDODO · AX 경영진단", ImageFont.truetype(F_REG, 22), GOLD, tracking=3)
    f_h1 = ImageFont.truetype(F_REG, 46)
    text(d, (62, 168), "AI가 만든 보고서가", f_h1, WHITE)
    text(d, (62, 168), "AI가 만든 보고서가", f_h1, WHITE)
    text(d, (62, 224), "결재에서 멈추지 않게", f_h1, WHITE)
    text(d, (62, 224), "결재에서 멈추지 않게", f_h1, WHITE)
    text(d, (64, 306), "밤 11시에 떠오른 질문에도 그 자리에서 답하는", ImageFont.truetype(F_REG, 22), MUTED)
    text(d, (64, 340), "무인 AX 경영진단 · 2쪽 맞춤 진단서", ImageFont.truetype(F_REG, 22), MUTED)
    text(d, (64, h - 96), "케이알시스 창업자이자 의장 이영도(작가 리노)", ImageFont.truetype(F_REG, 21), (200, 209, 222))
    img.save(out, quality=90, optimize=True, progressive=True)
    return out


if __name__ == "__main__":
    print(build_poster())
    print(build_og())
