#!/usr/bin/env python3
"""face_blur.py <image.png> [--min-score 0.75]: find faces in a website capture and blur each one in place. Two offline detectors:
Apple Vision (tools/vision-faces: faces plus the head of any upper body it sees, so side-on people are caught) and OpenCV YuNet
(the editor app's model). Prints a JSON list of the blurred boxes [x, y, w, h] in image pixels. Used by capture_web.mjs after the
DOM level blur (avatars, emails, DMs), so a face inside a hero photo or a video poster is caught too. Run it with the app venv python."""
import json
import subprocess
import sys
from pathlib import Path

import cv2

VISION = Path(__file__).resolve().parent / "tools/vision-faces"
MODEL = Path(__file__).resolve().parents[3] / "ai-video-editor/app/pipeline/models/face_detection_yunet_2023mar.onnx"


def main() -> int:
    src = Path(sys.argv[1])
    score = float(sys.argv[sys.argv.index("--min-score") + 1]) if "--min-score" in sys.argv else 0.75
    img = cv2.imread(str(src))
    if img is None:
        print("[]")
        return 1
    h, w = img.shape[:2]
    # YuNet is fastest and most reliable around 1-2 MP: detect on a scaled copy, map boxes back
    s = min(1.0, 1600 / max(w, h))
    small = cv2.resize(img, (round(w * s), round(h * s))) if s < 1 else img
    det = cv2.FaceDetectorYN.create(str(MODEL), "", (small.shape[1], small.shape[0]), score, 0.3, 5000)
    _, faces = det.detect(small)
    found = [[int(round(v / s)) for v in f[:4]] for f in (faces if faces is not None else [])]
    if VISION.exists():
        try:
            found += json.loads(subprocess.run([str(VISION), str(src)], capture_output=True, text=True, timeout=60).stdout.strip() or "[]")
        except Exception:  # noqa: BLE001
            pass
    boxes = []
    for x, y, bw, bh in found:
        pad = int(0.25 * max(bw, bh))
        x0, y0, x1, y1 = max(0, x - pad), max(0, y - pad), min(w, x + bw + pad), min(h, y + bh + pad)
        if x1 - x0 < 6 or y1 - y0 < 6:
            continue
        roi = img[y0:y1, x0:x1]       # pixelate then blur: no identity survives, still reads as a photo
        tiny = cv2.resize(roi, (max(2, (x1 - x0) // 14), max(2, (y1 - y0) // 14)), interpolation=cv2.INTER_AREA)
        k = max(15, ((x1 - x0) // 4) | 1)
        img[y0:y1, x0:x1] = cv2.GaussianBlur(cv2.resize(tiny, (x1 - x0, y1 - y0), interpolation=cv2.INTER_LINEAR), (k, k), 0)
        boxes.append([x0, y0, x1 - x0, y1 - y0])
    if boxes:
        cv2.imwrite(str(src), img)
    print(json.dumps(boxes))
    return 0


if __name__ == "__main__":
    sys.exit(main())
