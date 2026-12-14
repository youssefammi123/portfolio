"""Render the architecture figures to PNG with headless Edge.

usage: python render.py [fig-name ...]   (default: all figN-*.html)
Output names map to the images the site already references.
"""
import glob
import os
import subprocess
import sys

from PIL import Image

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, "..", "..", "assets", "images"))
TARGET = {
    "fig1-datalake-pipeline": "project-datalake-pipeline.png",
    "fig2-datalake-watchtower": "project-datalake-watchtower.png",
    "fig3-event-repo": "project-event-repo.png",
    "fig4-event-cicd": "project-event-cicd.png",
}
SCALE = 1.5

names = sys.argv[1:] or [os.path.splitext(os.path.basename(p))[0] for p in sorted(glob.glob(os.path.join(HERE, "fig*.html")))]
for name in names:
    src = os.path.join(HERE, name + ".html")
    tmp = os.path.join(HERE, name + ".tmp.png")
    subprocess.run([
        EDGE, "--headless", "--disable-gpu", "--hide-scrollbars",
        "--user-data-dir=" + os.path.join(os.environ.get("TEMP", HERE), "edge-arch"),
        "--allow-file-access-from-files", "--virtual-time-budget=4000",
        "--window-size=1600,1067", "--force-device-scale-factor=%s" % SCALE,
        "--screenshot=" + tmp, "file:///" + src.replace("\\", "/"),
    ], check=True, capture_output=True, timeout=90)
    im = Image.open(tmp).convert("RGB")
    # palette-quantise: diagrams have few colours, this keeps files small and crisp
    im = im.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    dest = os.path.join(OUT, TARGET.get(name, name + ".png"))
    im.save(dest, optimize=True)
    os.remove(tmp)
    print("ok", name, "->", os.path.basename(dest), im.size, os.path.getsize(dest) // 1024, "KB")
