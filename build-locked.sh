#!/bin/sh
# Runs build.py with a lock, so two agents never build at the same moment (the build uses fixed temp file names).
# Use this instead of "python3 build.py" whenever more than one agent works in the repo.
cd "$(dirname "$0")" || exit 1
L=/private/tmp/artly-build.lock; n=0
while ! mkdir "$L" 2>/dev/null; do n=$((n+1)); [ $n -gt 90 ] && { echo "build lock is stuck: removing it"; rmdir "$L" 2>/dev/null; n=0; }; sleep 2; done
python3 build.py; r=$?
rmdir "$L" 2>/dev/null
exit $r
