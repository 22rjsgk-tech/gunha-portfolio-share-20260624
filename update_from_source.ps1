$ErrorActionPreference = "Stop"

$shareDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$sourceDir = Split-Path -Parent $shareDir
$python = "C:\Users\USER\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe"
if (-not (Test-Path -LiteralPath $python)) {
  $python = "python"
}

Push-Location $sourceDir
try {
  @'
from pathlib import Path
import json
import re
import shutil
from PIL import Image, ImageOps

Image.MAX_IMAGE_PIXELS = None
root = Path.cwd()
target = root / "portfolio_web_share"

core_map = {
    "Portfolio_Gunha_v12.html": "index.html",
    "portfolio-data.json": "portfolio-data.json",
    "design-tokens.css": "design-tokens.css",
    "addin2.css": "addin2.css",
    "addin2.js": "addin2.js",
    "bf_ui_embed.html": "bf_ui_embed.html",
    "kicka_ui_embed.html": "kicka_ui_embed.html",
}

for src_name, dst_name in core_map.items():
    src = root / src_name
    if src.exists():
        shutil.copy2(src, target / dst_name)

index = target / "index.html"
if index.exists():
    html = index.read_text(encoding="utf-8", errors="ignore")
    if '<meta name="robots"' not in html:
        html = html.replace(
            '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
            '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n'
            '<meta name="robots" content="noindex, nofollow, noarchive">\n'
            '<meta name="googlebot" content="noindex, nofollow, noarchive">\n'
            '<meta name="referrer" content="no-referrer">'
        )
    index.write_text(html, encoding="utf-8")

(target / ".nojekyll").write_text("", encoding="utf-8")
(target / "robots.txt").write_text("User-agent: *\nDisallow: /\n", encoding="utf-8")
(target / "_headers").write_text(
    "/*\n"
    "  X-Robots-Tag: noindex, nofollow, noarchive\n"
    "  Referrer-Policy: no-referrer\n"
    "  X-Content-Type-Options: nosniff\n",
    encoding="utf-8",
)

refs = set()
apos = chr(39)
pattern = re.compile(r'(?:\./)?(?:selected/[^\\\"' + re.escape(apos) + r'<>`)]*|BF_addin_reel(?:_poster)?\.(?:mp4|jpg)|(?:bf|kicka)_ui_embed\.html)')
asset_ext = re.compile(r'\.(jpe?g|png|gif|webp|mp4|pdf|pptx|html)$', re.I)

def add_from_string(value: str):
    value = value.replace("&amp;", "&")
    for match in pattern.finditer(value):
        p = re.sub(r'^\./', '', match.group(0))
        if asset_ext.search(p):
            refs.add(p)

for name in ["Portfolio_Gunha_v12.html", "addin2.js", "addin2.css", "bf_ui_embed.html", "kicka_ui_embed.html", "design-tokens.css"]:
    path = root / name
    if path.exists():
        add_from_string(path.read_text(encoding="utf-8", errors="ignore"))

def walk(v):
    if isinstance(v, str):
        add_from_string(v)
    elif isinstance(v, list):
        for item in v:
            walk(item)
    elif isinstance(v, dict):
        for item in v.values():
            walk(item)

with (root / "portfolio-data.json").open("r", encoding="utf-8") as f:
    walk(json.load(f))

image_exts = {".jpg", ".jpeg", ".png"}
max_side = 2500
quality = 84
processed = []
missing = []
errors = []

def has_alpha(img):
    return img.mode in ("RGBA", "LA") or (img.mode == "P" and "transparency" in img.info)

def optimize_image(src: Path, dst: Path):
    dst.parent.mkdir(parents=True, exist_ok=True)
    original_size = src.stat().st_size
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im)
        w, h = im.size
        scale = min(1.0, max_side / max(w, h)) if max(w, h) else 1.0
        resized = False
        if scale < 1.0:
            im = im.resize((max(1, int(w * scale)), max(1, int(h * scale))), Image.Resampling.LANCZOS)
            resized = True
        tmp = dst.with_name(dst.name + ".tmp")
        ext = src.suffix.lower()
        if ext in (".jpg", ".jpeg"):
            if im.mode not in ("RGB", "L"):
                im = im.convert("RGB")
            im.save(tmp, format="JPEG", quality=quality, optimize=True, progressive=True)
        elif ext == ".png":
            if has_alpha(im):
                if im.mode not in ("RGBA", "LA"):
                    im = im.convert("RGBA")
                im.save(tmp, format="PNG", optimize=True, compress_level=9)
            else:
                if im.mode not in ("RGB", "L", "P"):
                    im = im.convert("RGB")
                im.save(tmp, format="PNG", optimize=True, compress_level=9)
        else:
            shutil.copy2(src, dst)
            return original_size, dst.stat().st_size, False
        new_size = tmp.stat().st_size
        if (not resized) and new_size >= original_size:
            tmp.unlink(missing_ok=True)
            shutil.copy2(src, dst)
            return original_size, original_size, False
        tmp.replace(dst)
        return original_size, dst.stat().st_size, resized

for rel in sorted(refs):
    src = root / Path(rel.replace("/", "\\"))
    dst = target / Path(rel.replace("/", "\\"))
    if not src.exists():
        missing.append(rel)
        continue
    try:
        if src.suffix.lower() in image_exts:
            before, after, resized = optimize_image(src, dst)
        else:
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)
            before = after = src.stat().st_size
            resized = False
        processed.append({"path": rel, "before": before, "after": after, "resized": resized})
    except Exception as exc:
        errors.append({"path": rel, "error": repr(exc)})

manifest = {
    "maxImageSide": max_side,
    "jpegQuality": quality,
    "assetCount": len(refs),
    "processedCount": len(processed),
    "missing": missing,
    "errors": errors,
    "originalAssetBytes": sum(item["before"] for item in processed),
    "outputAssetBytes": sum(item["after"] for item in processed),
}
(target / "asset-manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps({
    "assetCount": manifest["assetCount"],
    "missingCount": len(missing),
    "errorCount": len(errors),
    "outputMB": round(manifest["outputAssetBytes"] / 1024 / 1024, 1),
}, ensure_ascii=False))
'@ | & $python -
}
finally {
  Pop-Location
}

Push-Location $shareDir
try {
  git add -A
  if ((git status --porcelain).Length -eq 0) {
    Write-Host "No changes to publish."
  }
  else {
    git commit -m "Update portfolio"
    git push
  }
}
finally {
  Pop-Location
}
