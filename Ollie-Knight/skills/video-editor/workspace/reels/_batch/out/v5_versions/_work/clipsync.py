import json,glob,subprocess,sys,wave,numpy as np
r=sys.argv[1]; W="../out/v5_versions/_work"
subprocess.run(["ffmpeg","-v","error","-y","-i",f"public/reels/{r}/voice.wav","-ac","1","-ar","16000",f"{W}/cv.wav"],check=True)
rd=lambda p:(lambda w:np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float))(wave.open(p))
v=rd(f"{W}/cv.wav"); sr=16000
for f in sorted(glob.glob(f"reels/{r}/sections/*/section.json"), key=lambda f: json.load(open(f))["t0"]):
    s=json.load(open(f)); sid=f.split("/")[-2]
    clip=f"../brand/anim_variants/{r}/{sid}/v1.mp4"
    subprocess.run(["ffmpeg","-v","error","-y","-i",clip,"-ac","1","-ar","16000",f"{W}/cc.wav"],check=True)
    c=rd(f"{W}/cc.wav")
    n=int(s["t0"]*sr); seg=c[1600:1600+12000]
    best=max(range(-1600,1601,4),key=lambda L: np.dot(v[n+1600+L:n+1600+L+12000],seg))
    fr=subprocess.run(["ffprobe","-v","error","-count_frames","-select_streams","v","-show_entries","stream=nb_read_frames","-of","csv=p=0",clip],capture_output=True,text=True).stdout.strip()
    print(f"{sid:20s} t0={s['t0']:6.2f} t1={s['t1']:6.2f} frames={fr} clip starts at voice {s['t0']+best/sr:7.3f} (offset {best/sr*1000:+.0f} ms)")
