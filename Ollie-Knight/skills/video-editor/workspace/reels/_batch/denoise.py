"""Voice clean-up for a take: DeepFilterNet (deep-filter binary, MIT/Apache 2.0) on the sped-up take audio, before the editor
normalises loudness. Gentle on purpose: the attenuation limit (default 15 dB) mixes some of the original back, so the room
drops away without the voice sounding processed. Timing is kept (delay compensated, tail padded to the exact take length),
so the editor can use it as edl.audio.enhancedAudioPath in place of the camera sound.

  voice_path(pdir) -> "work/voice_dn.wav" (relative to the project) or None when switched off or anything failed
Cached per take: rerun only when source/raw.mp4 or the settings change (work/voice_dn.json).
Switches: REEL_DENOISE=0 (off), REEL_DENOISE_DB=12..18 (attenuation limit), DEEP_FILTER=<path to the binary>.
Fails safe: a missing binary or a failed run logs one line and returns None (the camera sound is used, as before)."""
import json, os, shutil, subprocess, tempfile, wave
from pathlib import Path

BIN_CANDIDATES = [os.environ.get("DEEP_FILTER", ""), str(Path(__file__).resolve().parent / "tools/deep-filter"), str(Path.home() / "vedit-work/tools/deep-filter"), shutil.which("deep-filter") or ""]
REL = "work/voice_dn.wav"


def _bin():
    return next((b for b in BIN_CANDIDATES if b and Path(b).is_file() and os.access(b, os.X_OK)), None)


# 2026-11-24, Ollie picked audio test 3 ("natural room") over the DeepFilterNet clean-up: the neural clean-up dropped the room between
# words and let it back in with the voice (the background swung about 30 dB), which he heard as the audio "bouncing hard". The natural
# chain keeps the room steady: light constant FFT noise reduction, a rumble cut, a gentle leveller for the hand held mic and a peak
# limiter. REEL_DENOISE_ENGINE=deepfilter brings the old clean-up back.
NATURAL = ("afftdn=nr=8:nf=-45:tn=1,highpass=f=85,acompressor=threshold=-24dB:ratio=2.5:attack=12:release=300:knee=8:makeup=2,"
           "alimiter=limit=0.9:attack=5:release=80:level=disabled")


def _natural(pdir, src, out, meta, log):
    st = src.stat()
    key = {"src": f"{st.st_size}:{int(st.st_mtime)}", "engine": "natural", "chain": NATURAL, "v": 1}
    try:
        if out.exists() and meta.exists() and json.loads(meta.read_text()).get("key") == key:
            return REL
    except ValueError:
        pass
    try:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vn", "-af", NATURAL, "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le",
                        str(out) + ".part.wav"], check=True, timeout=900)
        os.replace(str(out) + ".part.wav", out)
        meta.write_text(json.dumps({"key": key}, indent=1))
        log(f"  voice clean-up: natural room chain -> {REL}")
        return REL
    except Exception as e:  # noqa: BLE001
        log(f"  voice clean-up failed, camera sound used: {str(e)[:200]}")
        Path(str(out) + ".part.wav").unlink(missing_ok=True)
        return None


def voice_path(pdir, log=print):
    if os.environ.get("REEL_DENOISE", "1") == "0":
        log("  voice clean-up: off (REEL_DENOISE=0)")
        return None
    pdir = Path(pdir)
    src = pdir / "source/raw.mp4"
    out, meta = pdir / REL, pdir / "work/voice_dn.json"
    try:
        atten = max(6.0, min(30.0, float(os.environ.get("REEL_DENOISE_DB", "15"))))
    except ValueError:
        atten = 15.0
    engine = os.environ.get("REEL_DENOISE_ENGINE", "natural")
    if engine == "natural":
        return _natural(pdir, src, out, meta, log)
    b = _bin()
    if not b:
        log("  voice clean-up skipped: no deep-filter binary (set DEEP_FILTER); camera sound used")
        return None
    st = src.stat()
    key = {"src": f"{st.st_size}:{int(st.st_mtime)}", "atten": atten, "engine": "deep-filter DF3 -D", "v": 2}
    try:
        if out.exists() and meta.exists() and json.loads(meta.read_text()).get("key") == key:
            return REL
    except ValueError:
        pass
    tmp = Path(tempfile.mkdtemp(prefix="voice-dn-"))
    try:
        raw = tmp / "take.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vn", "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", str(raw)], check=True)
        with wave.open(str(raw)) as w:
            n = w.getnframes()        # the exact decoded length of the camera sound
        subprocess.run([b, "-D", "-a", f"{atten:g}", "-o", str(tmp / "dn"), str(raw)], check=True, capture_output=True, timeout=900)
        dn = tmp / "dn/take.wav"
        # the model drops the last few ms: pad with silence to the exact sample count of the take, so every cut lines up
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(dn), "-af", f"apad=whole_len={n},atrim=end_sample={n}", "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", str(out) + ".part.wav"], check=True)
        os.replace(str(out) + ".part.wav", out)
        meta.write_text(json.dumps({"key": key, "samples": n}, indent=1))
        log(f"  voice clean-up: DeepFilterNet, limit {atten:g} dB -> {REL}")
        return REL
    except Exception as e:  # noqa: BLE001
        log(f"  voice clean-up failed, camera sound used: {str(e)[:200]}")
        Path(str(out) + ".part.wav").unlink(missing_ok=True)
        return None
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
