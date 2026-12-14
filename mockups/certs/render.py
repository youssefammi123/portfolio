"""Render the certificate covers used on the Certifications page (headless Edge)."""
import os, subprocess, urllib.parse
from PIL import Image

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, "..", "..", "assets", "images"))
CERTS = {
    "cert-claude-code": dict(t="Claude <em>Code</em>", s="in Action", l="Agentic coding from the terminal: context, tools and workflows.", a="code"),
    "cert-claude-mcp": dict(t="Model <em>Context</em><br>Protocol", s="Introduction", l="Connecting Claude to tools and data through MCP servers.", a="mcp", fs="74"),
    "cert-claude-skills": dict(t="Agent <em>Skills</em>", s="Introduction", l="Packaging reusable instructions and tools for Claude agents.", a="skills"),
}
for name, p in CERTS.items():
    url = "file:///" + os.path.join(HERE, "cert.html").replace("\\", "/") + "?" + urllib.parse.urlencode(p)
    tmp = os.path.join(HERE, name + ".tmp.png")
    subprocess.run([EDGE, "--headless", "--disable-gpu", "--hide-scrollbars",
                    "--user-data-dir=" + os.path.join(os.environ.get("TEMP", HERE), "edge-cert"),
                    "--window-size=1280,853", "--virtual-time-budget=3000",
                    "--screenshot=" + tmp, url], check=True, capture_output=True, timeout=90)
    Image.open(tmp).convert("RGB").save(os.path.join(OUT, name + ".jpg"), quality=86, optimize=True)
    os.remove(tmp)
    print("ok", name)
