"""Render the LinkedIn banner (1584x396 at 2x) and a bare 1440x900 background preview with headless Edge."""
import os, subprocess, sys
from PIL import Image

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
HERE = os.path.dirname(os.path.abspath(__file__))
PAGE = "file:///" + os.path.join(HERE, "banner.html").replace("\\", "/")
JOBS = {
    "linkedin-banner": ("", (1584, 396)),
    "bg-preview": ("?bare", (1440, 900)),
}

for name in (sys.argv[1:] or JOBS):
    query, (w, h) = JOBS[name]
    tmp = os.path.join(HERE, name + ".tmp.png")
    subprocess.run([EDGE, "--headless", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=2",
                    "--user-data-dir=" + os.path.join(os.environ.get("TEMP", HERE), "edge-banner"),
                    f"--window-size={w},{h}", "--virtual-time-budget=4000",
                    "--screenshot=" + tmp, PAGE + query], check=True, capture_output=True, timeout=90)
    Image.open(tmp).convert("RGB").save(os.path.join(HERE, name + ".jpg"), quality=92, optimize=True)
    os.remove(tmp)
    print("ok", name)
