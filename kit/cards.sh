# contact sheet of a video's drawings: bash kit/cards.sh snow1 -> out/snow1/cards.jpg
i=0; mkdir -p out/$1/c; rm -f out/$1/c/*; for f in public/$1/*.png; do ffmpeg -v error -y -f lavfi -i color=0x33405a:s=400x560 -i $f -filter_complex "[1]scale=400:560:force_original_aspect_ratio=decrease[a];[0][a]overlay=(W-w)/2:(H-h)/2" -frames:v 1 out/$1/c/$(printf %02d $i).jpg; i=$((i+1)); done
ffmpeg -v error -y -framerate 1 -i out/$1/c/%02d.jpg -vf "tile=$(( (i+1)/2 ))x2" -frames:v 1 out/$1/cards.jpg; rm -r out/$1/c
