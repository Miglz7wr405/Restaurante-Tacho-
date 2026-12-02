#!/usr/bin/env bash
# Builds the hero background "promo" videos from the clean photos in assets/cropped/
# (photos taken from the restaurant's own Instagram videos, without the Instagram UI/watermark).
# Output: public/videos/hero-desktop.mp4 (1280x720) and hero-mobile.mp4 (720x1280), plus posters.
set -euo pipefail
OUT=public/videos
TMP=$(mktemp -d)
CLIPS=(brasa chanfana-servir croquetes arroz-caldoso-tacho tabua novilho polvo lombinho sala tacho-barro sardinha rabo-boi)
SECS=3.2   # per clip
FADE=0.9
FPS=30
N=$(python3 -c "print(int($SECS*$FPS))")

build() { # $1=w $2=h $3=name
  local W=$1 H=$2 NAME=$3 i=0 inputs=() filter="" prev
  for c in "${CLIPS[@]}"; do
    # 4 camera moves: slow push-in, pull-out, pan left->right, pan right->left (big canvas = no zoompan jitter)
    case $((i % 4)) in
      0) Z="1.0+0.12*on/$N"; X="iw/2-(iw/zoom/2)"; Y="ih/2-(ih/zoom/2)";;
      1) Z="1.12-0.12*on/$N"; X="iw/2-(iw/zoom/2)"; Y="ih/2-(ih/zoom/2)";;
      2) Z="1.14"; X="(iw-iw/zoom)*on/$N"; Y="ih/2-(ih/zoom/2)";;
      3) Z="1.14"; X="(iw-iw/zoom)*(1-on/$N)"; Y="ih/2-(ih/zoom/2)";;
    esac
    ffmpeg -v error -y -loop 1 -i "assets/cropped/$c.png" -vf \
      "scale=$((W*3)):$((H*3)):force_original_aspect_ratio=increase:flags=lanczos,crop=$((W*3)):$((H*3)),zoompan=z='$Z':x='$X':y='$Y':d=$N:s=${W}x${H}:fps=$FPS,unsharp=5:5:0.6,eq=contrast=1.06:saturation=1.1:gamma=0.97,format=yuv420p" \
      -frames:v $N -c:v libx264 -crf 16 -preset fast "$TMP/$NAME-$i.mp4"
    inputs+=(-i "$TMP/$NAME-$i.mp4"); i=$((i+1))
  done
  prev="0:v"; off=$(python3 -c "print($SECS-$FADE)")
  for k in $(seq 1 $((i-1))); do
    filter+="[$prev][$k:v]xfade=transition=fade:duration=$FADE:offset=$off[v$k];"; prev="v$k"
    off=$(python3 -c "print(round($off+$SECS-$FADE,3))")
  done
  ffmpeg -v error -y "${inputs[@]}" -filter_complex "${filter}[$prev]vignette=PI/5[out]" -map "[out]" \
    -c:v libx264 -crf 25 -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart -an "$OUT/$NAME.mp4"
  ffmpeg -v error -y -ss 1 -i "$OUT/$NAME.mp4" -frames:v 1 -q:v 3 "$OUT/$NAME-poster.jpg"
}
build 1280 720 hero-desktop
build 720 1280 hero-mobile
rm -rf "$TMP"
ls -la $OUT/hero-*
