"""Re-transcribe each take window chunk by chunk (split at silences) so repeats are never merged and times are tight."""
import json,re,subprocess,sys,os,wave
import numpy as np
from faster_whisper import WhisperModel
S=os.path.dirname(os.path.abspath(__file__))
T=json.load(open(os.path.join(S,'..','..','takes.json')))
PROMPT="Claude, Claude Code, Opus, Haiku 5.5, Anthropic, GitHub, Vercel, Openverse, Earshot, ChatGPT, Gemini, Codex, Mirror MCP, Wi-Fi, Meta ad library, God Mode, PDFs, skills."
m=WhisperModel("medium",device="cpu",compute_type="int8",cpu_threads=3)
for n in sys.argv[1:]:
    t=T[n]; c=t['clip']; wav=f"{S}/new/{c}.wav"
    if os.path.exists(f"{S}/new/{c}.chunk.json"): continue
    w=wave.open(wav); sr=w.getframerate(); pcm=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    r=subprocess.run(["ffmpeg","-hide_banner","-i",wav,"-af","highpass=f=120,silencedetect=noise=-32dB:d=0.28","-f","null","-"],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",r)]; en=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",r)]
    if len(st)>len(en): en.append(len(pcm)/sr)
    a,b=t['a'],t['b']; pts=[];cur=a
    for s,e in zip(st,en):
        if e<=a or s>=b: continue
        if s>cur: pts.append([cur,min(s,b)])
        cur=max(cur,e)
    if cur<b: pts.append([cur,b])
    pts=[p for p in pts if p[1]-p[0]>=0.15]
    segs=[]
    for p0,p1 in pts:
        x0,x1=max(0,p0-0.15),p1+0.15
        sg,_=m.transcribe(pcm[int(x0*sr):int(x1*sr)],language="en",word_timestamps=True,condition_on_previous_text=False,initial_prompt=PROMPT,beam_size=5,vad_filter=False,no_speech_threshold=0.6)
        ws=[{"start":round(x0+w.start,2),"end":round(x0+w.end,2),"word":w.word} for s in sg for w in s.words]
        ws=[w for w in ws if w['start']<p1+0.1]
        if ws: segs.append({"start":ws[0]['start'],"end":ws[-1]['end'],"text":"".join(w['word'] for w in ws).strip(),"words":ws,"chunk":[round(p0,2),round(p1,2)]})
    json.dump({"metadata":{"model":"medium","method":"chunked at silences","window":[a,b]},"segments":segs,"text":" ".join(s['text'] for s in segs)},open(f"{S}/new/{c}.chunk.json","w"))
    print("==",n,c,flush=True)
    for s in segs: print(f"{s['chunk'][0]:7.2f} {s['chunk'][1]:7.2f} | {s['text']}",flush=True)
