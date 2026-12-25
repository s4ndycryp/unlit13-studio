#!/bin/bash
# Old live YouTube videos still waiting for a thumbnail. YouTube allows about 10 a day: run only AFTER the day's posts are out. Stops at the first refusal; done ones leave the list.
cd "$(dirname "$0")/.."
while read -r i n < scripts/thumbs_todo.txt && [ -n "$i" ]; do
  python3 scripts/ytthumb.py "$i" "${n}_cover.jpg" </dev/null || break
  sed -i 1d scripts/thumbs_todo.txt
done
echo "left: $(wc -l < scripts/thumbs_todo.txt)"
