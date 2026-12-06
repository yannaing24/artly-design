#!/bin/sh
# Takes a picture of a rough screen with headless Chrome.
# Usage: rough/shot.sh <page.html | /full/path.html> <out.png> [theme a|b|c] [width] [height]
D="$(cd "$(dirname "$0")" && pwd)"
case "$1" in /*) F="$1";; *) F="$D/$1";; esac
U="$(mktemp -d)"
# headless Chrome cannot be narrower than 500 px: shoot at 500, then cut the middle out
W="${4:-390}"; H="${5:-844}"; WW="$W"; [ "$W" -lt 500 ] && WW=500
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
  --allow-file-access-from-files --user-data-dir="$U" --window-size="$WW,$H" --virtual-time-budget=3000 \
  --screenshot="$2" "file://$F?theme=${3:-a}" >/dev/null 2>&1
rm -rf "$U"
[ "$WW" != "$W" ] && [ -f "$2" ] && sips -c "$H" "$W" "$2" >/dev/null 2>&1
[ -f "$2" ] && echo "ok $2 $(sips -g pixelWidth -g pixelHeight "$2" 2>/dev/null | awk '/pixel/{printf $2" "}')" || echo "FAILED $2"
