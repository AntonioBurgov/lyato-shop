#!/bin/zsh
# Всички кадри за сайта в крайния размер (1920x1080 и 1080x2160); готовите се прескачат.
# Един Blender наведнъж, на порции по 28 кадъра (8 GB памет). Кадри 0-163: 92-163 са цикълът.
cd "$(dirname "$0")"; B=/Applications/Blender.app/Contents/MacOS/Blender; R=~/Desktop/CODING/lyato-video/render; export SKIP=1
L=$(mktemp -t lyato)
part(){ # d|m вкус от до
  if [ $1 = m ]; then export TALL=1; W=1080; else unset TALL; W=1920; fi
  for try in 1 2 3; do
    $B -b -P scene.py -- hero $2 $3-$4 32 $W $R/hd_$1 > $L 2>&1
    grep -q "Insufficient Memory" $L && { echo "ПАМЕТ $*"; rm -f $R/hd_$1/$2_{$(printf %03d $3)..$(printf %03d $4)}.png; sleep 5; continue; }
    [ -f $R/hd_$1/$2_$(printf %03d $4).png ] && { echo "ок $* $(date +%T)"; return; }
  done; echo "НЕУСПЕХ $*"; tail -3 $L; }
for f in vishna kaisiya grozde; do for m in d m; do for a in 0 28 56 84 112 140; do b=$((a+27)); [ $b -gt 163 ] && b=163; part $m $f $a $b; done; done; done
echo край
