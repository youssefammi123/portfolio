"""Render product shots (1600x900 canvas, 1.5x) to assets/images with headless Edge.

usage: python render.py name [name ...]      name = html file stem; output = assets/images/<stem>.webp
       python render.py                      renders every *.html in this folder
Set EDGE_PROFILE to use a separate Edge profile when several renders run in parallel.
"""
import glob
import os
import subprocess
import sys

from PIL import Image

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, "..", "..", "assets", "images"))
PROFILE = os.environ.get("EDGE_PROFILE", "edge-shots")

names = sys.argv[1:] or [os.path.splitext(os.path.basename(p))[0] for p in sorted(glob.glob(os.path.join(HERE, "*.html")))]
for name in names:
    src = os.path.join(HERE, name + ".html")
    tmp = os.path.join(HERE, name + ".tmp.png")
    subprocess.run([
        EDGE, "--headless", "--disable-gpu", "--hide-scrollbars",
        "--user-data-dir=" + os.path.join(os.environ.get("TEMP", HERE), PROFILE),
        "--allow-file-access-from-files", "--virtual-time-budget=4000",
        "--window-size=1600,900", "--force-device-scale-factor=1.5",
        "--screenshot=" + tmp, "file:///" + src.replace("\\", "/"),
    ], check=True, capture_output=True, timeout=90)
    im = Image.open(tmp).convert("RGB")
    dest = os.path.join(OUT, name + ".webp")
    # gradients need more than 256 colours: lossy WebP keeps them smooth and small
    im.save(dest, "WEBP", quality=90, method=6)
    os.remove(tmp)
    print("ok", name, im.size, os.path.getsize(dest) // 1024, "KB")
