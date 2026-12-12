"""Transcribe whole SD clips (word times) into tx/<CLIP>.json, the same shape as the earlier batch."""
import json, os, subprocess, sys
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))   # reels/_batch
CARD = os.environ.get("REEL_CARD") or sys.exit("txnew1203.py: set REEL_CARD to the folder that holds your camera clips (the script reads the small proxy at <REEL_CARD>/../SUB/<CLIP>S03.MP4)")
SCRATCH = os.environ.get("REEL_SCRATCH") or os.path.join(HERE, "work/_remake/new"); os.makedirs(SCRATCH, exist_ok=True); os.makedirs(os.path.join(HERE, "tx"), exist_ok=True)
PROMPT = "Claude, Claude Code, Opus, Sonnet, Haiku, Anthropic, GitHub, ChatGPT, Gemini, Codex, MCP, skills, Notion, Instagram, n8n."
m = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=3)
for c in sys.argv[1:]:
    out = f"{HERE}/tx/{c}.json"
    if os.path.exists(out): print("skip", c); continue
    wav = f"{SCRATCH}/{c}.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{CARD}/../SUB/{c}S03.MP4", "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", wav], check=True)
    sg, info = m.transcribe(wav, language="en", word_timestamps=True, initial_prompt=PROMPT, beam_size=5, vad_filter=True, condition_on_previous_text=False)
    segs = [{"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(),
             "words": [{"start": round(w.start, 2), "end": round(w.end, 2), "word": w.word} for w in s.words]} for s in sg]
    json.dump({"metadata": {"model": "small", "clip": c}, "segments": segs, "text": " ".join(s["text"] for s in segs)}, open(out, "w"))
    print("==", c, len(segs), "segments", flush=True)
