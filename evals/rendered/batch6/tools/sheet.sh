#!/bin/sh
# 16-tile sheet: frames 0007,0022,...,0232 (every 0.5 s), 4x4, 270x480 each
ffmpeg -v error -y -framerate 30 -start_number 1 -i "frames/$1/%04d.jpg" -vf "select='gte(n\,6)*not(mod(n-6\,15))',scale=270:480,tile=4x4:padding=6:color=white" -frames:v 1 "$2"
