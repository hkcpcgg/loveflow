#!/bin/bash
# 다복 「카드 만드는 법」 영상 넷 만들기 · 쓰는 법: mk.sh 어제영상.mp4 유튜브용.mp4 바탕그림.jpg 나갈곳
D=$(cd "$(dirname "$0")"; pwd); W=$(mktemp -d); O=$4
python3 $D/tune.py $W/t.wav; python3 $D/fix.py "$1" $W/n.mp4
A="-af volume=-6.8dB -c:a aac -b:a 128k -movflags +faststart -t 28"; X="-c:v libx264 -preset veryfast -crf 24 -pix_fmt yuv420p"
B="scale=1280:-2,crop=1280:720,gblur=16,eq=brightness=-0.12"
ffmpeg -v error -y -i $W/n.mp4 -i $W/t.wav -map 0:v -map 1:a $X $A $O/howto-dabok.mp4
ffmpeg -v error -y -i $W/n.mp4 -i $W/t.wav -loop 1 -framerate 30 -i "$3" -filter_complex "[2:v]$B[b];[0:v]scale=-2:720[f];[b][f]overlay=(W-w)/2:0:shortest=1[o]" -map "[o]" -map 1:a $X $A $O/howto-dabok-wide.mp4
ffmpeg -v error -y -ss 0.3 -i "$2" -frames:v 1 $W/p.png
ffmpeg -v error -y -i $W/p.png -vf scale=720:-1 -q:v 4 $O/howto-dabok.jpg
ffmpeg -v error -y -i $W/p.png -i "$3" -filter_complex "[1:v]scale=1200:-2,crop=1200:630,gblur=16,eq=brightness=-0.12[b];[0:v]scale=-2:630[f];[b][f]overlay=(W-w)/2:0" -frames:v 1 -q:v 4 $O/howto-dabok-og.jpg
rm -rf $W
