#!/bin/sh
# Hazır Python (numpy+scipy+ses paketleri) ile çalıştırır: sh calistir.sh efekt3.py --tayf   (ara dosyalar: PIRIL_WAV klasörü)
A="$HOME/dino-atolye"; P="$A/ses_tts/ortam/Scripts/python.exe"; [ -x "$P" ] || P="$A/araclar/comfy/ComfyUI_windows_portable/python_embeded/python.exe"
PYTHONUTF8=1 PYTHONDONTWRITEBYTECODE=1 "$P" -c "import sys,runpy;sys.path[:0]=[r'$(cygpath -m "$(dirname "$0")")',r'$(cygpath -m "$A")/ses_tts/ek'];sys.argv=sys.argv[1:];runpy.run_path(r'$(cygpath -m "$(dirname "$0")")/'+sys.argv[0],run_name='__main__')" "$@"
