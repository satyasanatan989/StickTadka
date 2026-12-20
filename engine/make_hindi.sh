#!/usr/bin/env bash
# Build a Hindi/Hinglish stick-figure reel: voice + word timings -> music + SFX -> picture -> <reel>/<name>.mp4
#   make_hindi.sh <reel-folder> [hinglishvoice|kokoro|keep]     (default: keep audio/vo.wav if it exists, else hinglishvoice)
set -euo pipefail
ENGINE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; KIT="$(cd "$ENGINE/../kit" && pwd)"
DIR="$(cd "${1:?usage: make_hindi.sh <reel-folder> [hinglishvoice|kokoro|keep]}" && pwd)"; NAME="$(basename "$DIR")"
VOICE="${2:-keep}"; WORKERS="${WORKERS:-4}"
PY="$KIT/.venv/bin/python"; [ -x "$PY" ] || PY=python3
export NODE_PATH="$KIT/node_modules"
cd "$DIR"; mkdir -p audio
if [ "$VOICE" != "keep" ] || [ ! -f audio/vo.wav ]; then "$PY" "$ENGINE/tools/tts_hindi.py" "${VOICE/keep/hinglishvoice}"; fi
echo "== music + sfx mix"; "$PY" audio.py
echo "== rendering shots"; rm -rf seg; mkdir -p seg; N=$(grep -c "SHOTS.push" web/shots.js); pids=()
for ((w = 0; w < WORKERS; w++)); do ids=""; for ((i = w; i < N; i += WORKERS)); do ids="${ids:+$ids,}$i"; done
  [ -n "$ids" ] && { node "$ENGINE/tools/render.js" segments "$ids" > "seg/log$w.txt" 2>&1 & pids+=($!); }; done
for p in "${pids[@]}"; do wait "$p"; done
[ "$(ls seg/shot_??.mp4 | wc -l)" -eq "$N" ] || { echo "a shot failed, see seg/log*.txt"; exit 1; }
for f in seg/shot_??.mp4; do echo "file '$PWD/$f'"; done > seg/list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy silent.mp4
ffmpeg -v error -y -i silent.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v copy -af "alimiter=limit=0.8:attack=2:release=60,loudnorm=I=-14:TP=-1.5:LRA=9" \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$NAME.part.mp4"
mv "$NAME.part.mp4" "$NAME.mp4"; echo "done: $DIR/$NAME.mp4"
