from pathlib import Path
from PIL import Image, ImageOps


TARGETS = [
    (
        Path("raw_images/dr_sanjay_kalra.jpg"),
        Path("public/images/dr-sanjay-kalra.webp"),
        0.50,  # horizontal centre
        0.15,  # vertical anchor near top to preserve headroom
    ),
    (
        Path("raw_images/dr_bharti_kalra.jpg"),
        Path("public/images/dr-bharti-kalra.webp"),
        0.50,
        0.15,
    ),
]

TARGET_SIZE = (480, 600)  # 4:5 portrait ratio, crisp at 2x retina


def to_rgb(img: Image.Image) -> Image.Image:
    img = ImageOps.exif_transpose(img)
    if img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info):
        bg = Image.new("RGB", img.size, (255, 255, 255))
        bg.paste(img.convert("RGBA"), mask=img.convert("RGBA").split()[-1])
        return bg
    return img.convert("RGB")


def crop_4_5(img: Image.Image, cx_frac: float, top_bias: float) -> Image.Image:
    w, h = img.size
    target_ratio = 4 / 5
    current_ratio = w / h

    if current_ratio > target_ratio:
        new_w = int(round(h * target_ratio))
        left = int(round((w - new_w) * cx_frac))
        left = max(0, min(left, w - new_w))
        box = (left, 0, left + new_w, h)
    else:
        new_h = int(round(w / target_ratio))
        top = int(round((h - new_h) * top_bias))
        top = max(0, min(top, h - new_h))
        box = (0, top, w, top + new_h)

    cropped = img.crop(box)
    return cropped.resize(TARGET_SIZE, Image.Resampling.LANCZOS)


def main() -> None:
    for src, dst, cx_frac, top_bias in TARGETS:
        if not src.exists():
            raise FileNotFoundError(f"Missing source image: {src}")
        dst.parent.mkdir(parents=True, exist_ok=True)
        with Image.open(src) as im:
            orig_size = im.size
            processed = crop_4_5(to_rgb(im), cx_frac, top_bias)
            processed.save(dst, format="WEBP", quality=90, method=6)
        print(f"{src} ({orig_size[0]}x{orig_size[1]}) -> {dst} ({processed.size[0]}x{processed.size[1]}, {dst.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
