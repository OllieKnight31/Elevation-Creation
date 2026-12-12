"""cutaudio.py NN: join the reel's a-roll cut (work/NN/edl.json) from work/NN/screen.mp4's audio and print what is heard, per beat."""
import json, subprocess, sys, os
n = sys.argv[1]; W = f"work/{n}"
e = json.load(open(f"{W}/edl.json"))
def find(o):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == "aroll": return v
            r = find(v)
            if r: return r
    if isinstance(o, list):
        for v in o:
            r = find(v)
            if r: return r
segs = find(e)
out = f"work/_remake/agents/lead/cut{n}.wav"
f = "".join(f"[0:a]atrim={s['in']}:{s['out']},asetpts=PTS-STARTPTS[a{i}];" for i, s in enumerate(segs))
f += "".join(f"[a{i}]" for i in range(len(segs))) + f"concat=n={len(segs)}:v=0:a=1[o]"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{W}/screen.mp4", "-filter_complex", f, "-map", "[o]", "-ac", "1", "-ar", "16000", out], check=True)
from faster_whisper import WhisperModel
m = WhisperModel(os.environ.get("CUT_MODEL","small.en"), device="cpu", compute_type="int8", cpu_threads=4)
sg, _ = m.transcribe(out, word_timestamps=True, vad_filter=False, condition_on_previous_text=False, initial_prompt="Claude, Claude Code.")
ws = [w for s in sg for w in s.words]
t = 0; bounds = []
for s in segs:
    d = s["out"] - s["in"]; bounds.append((t, t + d, s["reason"].split("beat ")[1].split(";")[0])); t += d
cur = None; line = []
for w in ws:
    b = next((x[2] for x in bounds if x[0] - 0.05 <= w.start < x[1]), "?")
    if b != cur:
        if line: print(f"b{cur:>3} | {''.join(line).strip()}")
        cur, line = b, []
    line.append(w.word)
print(f"b{cur:>3} | {''.join(line).strip()}")
