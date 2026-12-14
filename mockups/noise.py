# Privacy pass: heavy noise over client logos, light grain over the rest of the screenshots.
# Reads the untouched originals from mockups/orig/ (git-ignored) and writes to assets/images/.
import numpy as np
from PIL import Image
rng = np.random.default_rng(7)
SRC, OUT = "orig/", "../assets/images/"
# logo boxes: (x0,y0,x1,y1) absolute px, or fractions (<=1) of width/height
SIDEBAR = (0.0, 0.0, 0.05, 0.045)
BOXES = {
 "project-ai-juridique-dark.png": [(865, 0, 1060, 52), (318, 95, 480, 112)],
 "project-ai-juridique-light.png": [(865, 0, 1060, 52), (318, 95, 480, 112)],
 "project-contrat-dashboard.png": [SIDEBAR],
 "project-contrat-flux.png": [SIDEBAR],
 "project-contrat-nouveau.png": [SIDEBAR],
 "project-contrat-templates.png": [SIDEBAR],
 "project-contrat-decisions.png": [],
 "project-datalake-pipeline.png": [(1350, 10, 1515, 108)],
 "project-datalake-watchtower.png": [(340, 540, 650, 590)],
 "project-event-repo.png": [(8, 8, 305, 64)],
 "project-event-cicd.png": [(8, 4, 180, 82)],
}
GRAIN = 9  # std-dev of the light grain (0-255 scale)
for name, boxes in BOXES.items():
    im = Image.open(SRC + name).convert("RGB")
    a = np.asarray(im).astype(np.float32)
    h, w = a.shape[:2]
    a += rng.normal(0, GRAIN, a.shape)                     # light grain everywhere
    for b in boxes:
        x0, y0, x1, y1 = [int(v * (w if i % 2 == 0 else h)) if v <= 1 else int(v) for i, v in enumerate(b)]
        reg = a[y0:y1, x0:x1]
        mean = reg.mean(axis=(0, 1), keepdims=True)
        a[y0:y1, x0:x1] = np.clip(mean + rng.normal(0, 70, reg.shape), 0, 255)  # logo -> pure noise
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(OUT + name, optimize=True)
    print("ok", name)
