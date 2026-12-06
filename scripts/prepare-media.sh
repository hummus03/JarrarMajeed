#!/usr/bin/env bash
# Copies media from the three project kits into public/projects/<slug>/ and makes
# web-sized JPEGs for responsive images. Videos and posters are copied unchanged.
#
# Usage: bash scripts/prepare-media.sh /path/to/unzipped/kits
# Needs ImageMagick (`convert`).
set -euo pipefail

KITS="${1:?usage: prepare-media.sh <folder containing the unzipped kits>}"
SITE="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$SITE/public/projects"

OT="$KITS/orbital-tracker-promo-kit/orbital-tracker-promo-kit"
TT="$KITS/touchline-takes-promo-kit/touchline-takes-promo-kit"
WL="$KITS/wildlens-website-kit/showcase"

# resize <src> <dest-dir> <name> <width...>: writes <name>-<w>.jpg (never upscales)
resize() {
  local src="$1" dir="$2" name="$3"; shift 3
  mkdir -p "$dir"
  for w in "$@"; do
    convert "$src" -resize "${w}x>" -strip -interlace Plane -sampling-factor 4:2:0 -quality 80 "$dir/$name-$w.jpg"
  done
}

copy() { mkdir -p "$(dirname "$2")"; cp "$1" "$2"; }

DESK=(640 1024 1600)   # desktop screenshots
PHONE=(300 600)        # phone screenshots (shown ~260-300 css px wide)
CARD=(600 1200)        # cards (from og-image.jpg, 1200x630)

project_common() { # <slug> <kit-root-with-og-image>
  local d="$OUT/$1"
  mkdir -p "$d"
  copy "$2/og-image.jpg" "$d/og-image.jpg"
  copy "$2/card-square.jpg" "$d/card-square.jpg"
  resize "$2/og-image.jpg" "$d/img" card "${CARD[@]}"
}

# ---------- Touchline Takes ----------
S=touchline-takes; D="$OUT/$S"
project_common $S "$TT"
for v in walkthrough-desktop feature-sources tour-phone-app; do
  copy "$TT/media/$v.mp4" "$D/video/$v.mp4"
  copy "$TT/media/$v.webm" "$D/video/$v.webm"
  copy "$TT/media/$v-poster.jpg" "$D/video/$v-poster.jpg"
done
for f in "$TT"/shots/desktop-*.jpg; do
  n=$(basename "$f" .jpg); resize "$f" "$D/img" "$n" "${DESK[@]}"
  copy "$f" "$D/full/$n.jpg"
done
for f in "$TT"/shots/phone-*.jpg; do
  n=$(basename "$f" .jpg); resize "$f" "$D/img" "$n" "${PHONE[@]}"
  copy "$f" "$D/full/$n.jpg"
done

# ---------- Orbital Tracker ----------
S=orbital-tracker; D="$OUT/$S"
project_common $S "$OT"
for v in desktop-walkthrough feature-pass-predictor phone-tour; do
  copy "$OT/media/video/$v.mp4" "$D/video/$v.mp4"
  copy "$OT/media/video/$v.webm" "$D/video/$v.webm"
  copy "$OT/media/video/$v-poster.jpg" "$D/video/$v-poster.jpg"
done
for f in "$OT"/media/web/desktop-*.jpg; do
  n=$(basename "$f" .jpg); resize "$f" "$D/img" "$n" "${DESK[@]}"
done
for f in "$OT"/media/web/phone-*.jpg; do
  n=$(basename "$f" .jpg); resize "$f" "$D/img" "$n" "${PHONE[@]}"
done
# Full-size 2x PNG originals: link targets for the gallery (kit asks for this)
mkdir -p "$D/full"; cp "$OT"/media/screenshots/*.png "$D/full/"

# ---------- WildLens ----------
S=wildlens; D="$OUT/$S"
project_common $S "$WL"
for v in explore-map-and-feed post-a-sighting mobile-tour; do
  copy "$WL/media/$v.mp4" "$D/video/$v.mp4"
  copy "$WL/media/$v.webm" "$D/video/$v.webm"
  copy "$WL/media/$v-poster.jpg" "$D/video/$v-poster.jpg"
done
for n in map-sighting map feed post new-post profile login; do
  resize "$WL/media/$n.jpg" "$D/img" "$n" "${DESK[@]}"
  copy "$WL/media/$n.jpg" "$D/full/$n.jpg"
done
for n in phone-feed phone-map phone-post; do
  resize "$WL/media/$n.jpg" "$D/img" "$n" "${PHONE[@]}"
  copy "$WL/media/$n.jpg" "$D/full/$n.jpg"
done

# ---------- Site font (DM Sans, SIL OFL 1.1, from the Touchline Takes kit) ----------
copy "$TT/fonts/dm-sans-latin.woff2" "$SITE/public/fonts/dm-sans-latin.woff2"

echo "Media written to $OUT"
du -sh "$OUT"/*

# Web-sized video posters (same aspect ratio; video files themselves are untouched)
for f in "$OUT"/*/video/*-poster.jpg; do
  w=$(identify -format '%w' "$f")
  if [ "$w" -gt 1280 ]; then convert "$f" -resize '1280x>' -strip -interlace Plane -quality 78 "${f%.jpg}-web.jpg"
  else convert "$f" -strip -interlace Plane -quality 80 "${f%.jpg}-web.jpg"; fi
done
