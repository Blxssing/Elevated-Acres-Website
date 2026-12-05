#!/usr/bin/env bash
# Media pipeline for the site (docs/redesign/media-spec.md). Originals stay out of public/;
# this writes the served variants to public/media and a JSON manifest per asset.
#
#   bash scripts/media/encode.sh image <input> <name> [encode-image.mjs flags...]
#       AVIF + WebP at --widths (default 1600,800). See scripts/media/encode-image.mjs.
#
#   bash scripts/media/encode.sh video <input> <name> [--width 1920] [--loop]
#        [--source real|illustration|sample] [--title "..."]
#       H.264 MP4 (faststart) + VP9 WebM at --width, a poster frame from the first second
#       encoded at 1920/828 wide, and <name>.json (a VideoAsset). --loop strips audio
#       (silent background loops). Portrait phone cuts: run again on the 9:16 source
#       with --width 720 and a name ending -mobile, then add it as "mobile" in the data.
set -euo pipefail

kind="${1:-}"; input="${2:-}"; name="${3:-}"
if [[ -z "$kind" || -z "$input" || -z "$name" ]]; then
  sed -n '2,15p' "$0"; exit 2
fi
shift 3
here="$(cd "$(dirname "$0")" && pwd)"
out="public/media"
mkdir -p "$out"

if [[ "$kind" == "image" ]]; then
  exec node "$here/encode-image.mjs" "$input" "$name" "$@"
fi
[[ "$kind" == "video" ]] || { echo "First argument must be image or video" >&2; exit 2; }

width=1920; loop=0; source="sample"; title="TODO: describe the video"
while [[ $# -gt 0 ]]; do
  case "$1" in
    --width) width="$2"; shift 2 ;;
    --loop) loop=1; shift ;;
    --source) source="$2"; shift 2 ;;
    --title) title="$2"; shift 2 ;;
    *) echo "Unknown flag $1" >&2; exit 2 ;;
  esac
done

audio=(-c:a aac -b:a 128k)
audio_webm=(-c:a libopus -b:a 96k)
if [[ $loop == 1 ]]; then audio=(-an); audio_webm=(-an); fi
scale="scale='min($width,iw)':-2:flags=lanczos"

echo "MP4 (H.264)..."
ffmpeg -hide_banner -loglevel error -y -i "$input" -vf "$scale" \
  -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -movflags +faststart "${audio[@]}" \
  "$out/$name.mp4"
echo "WebM (VP9)..."
ffmpeg -hide_banner -loglevel error -y -i "$input" -vf "$scale" \
  -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 -deadline good -cpu-used 2 -pix_fmt yuv420p "${audio_webm[@]}" \
  "$out/$name.webm"

echo "Poster..."
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
ffmpeg -hide_banner -loglevel error -y -ss 0.5 -i "$input" -frames:v 1 -vf "$scale" "$tmp/poster.png"
poster_json="$(node "$here/encode-image.mjs" "$tmp/poster.png" "$name-poster" --widths 1920,828 --source "$source" --alt "" --out "$out")"

duration="$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$out/$name.mp4")"
node -e '
  const [name, title, source, duration, poster] = process.argv.slice(1);
  const asset = {
    title, source,
    files: [
      { src: `/media/${name}.webm`, type: "video/webm" },
      { src: `/media/${name}.mp4`, type: "video/mp4" },
    ],
    poster: JSON.parse(poster),
    durationSeconds: Math.round(Number(duration)),
  };
  require("fs").writeFileSync(`public/media/${name}.json`, JSON.stringify(asset, null, 2) + "\n");
' "$name" "$title" "$source" "$duration" "$poster_json"
rm -f "$out/$name-poster.json"

ls -lh "$out/$name".mp4 "$out/$name".webm "$out/$name"-poster-* | awk '{print $5, $9}'
echo "Wrote $out/$name.json"
