#!/usr/bin/env python3
"""whisper_cli.py: the built in transcriber for modes/common.py (faster-whisper, the pipeline Python made by doctor.sh --fix).

usage: whisper_cli.py --input audio.wav --output DIR --format json --model small --language en --word-timestamps
Writes DIR/<input name>.json in the same shape as tx/<CLIP>.json:
  {"metadata": {...}, "segments": [{"start", "end", "text", "words": [{"start", "end", "word"}]}], "text": "..."}
To use a different transcriber, point VEDIT_WHISPER_CLI (and VEDIT_WHISPER_PY) at a script that takes the same arguments."""
import argparse
import json
from pathlib import Path


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--input", required=True)
    ap.add_argument("--output", required=True)
    ap.add_argument("--format", default="json")
    ap.add_argument("--model", default="small")
    ap.add_argument("--language", default="en")
    ap.add_argument("--word-timestamps", action="store_true")
    a = ap.parse_args()
    from faster_whisper import WhisperModel
    m = WhisperModel(a.model, device="cpu", compute_type="int8")
    sg, _info = m.transcribe(a.input, language=a.language, word_timestamps=True, beam_size=5, vad_filter=True, condition_on_previous_text=False)
    segs = [{"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(),
             "words": [{"start": round(w.start, 2), "end": round(w.end, 2), "word": w.word} for w in (s.words or [])]} for s in sg]
    out = Path(a.output)
    out.mkdir(parents=True, exist_ok=True)
    (out / (Path(a.input).stem + ".json")).write_text(json.dumps(
        {"metadata": {"model": a.model, "language": a.language}, "segments": segs, "text": " ".join(s["text"] for s in segs)}))


if __name__ == "__main__":
    main()
