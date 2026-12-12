import json,re,os,shutil,sys
T=json.load(open('takes.json'))
HALL=("thank you","thanks for watching","thank you for watching","ok","thanks","thank","i hope you enjoyed")
# V1R: per reel, windows (clip seconds) where the first transcript is kept instead of the chunked one. Empty = none.
V1R={}
nz=lambda s: re.sub(r"[^a-z0-9]","",s.lower())
# PLAN: per reel, one row per beat: (second near which the beat starts, its first words, its last words or None for "up to the next beat").
# Reel "01" is a worked example for the invented take in takes.json: replace it with your own reels.
PLAN={
"01":[(0.5,"My inbox was","a mess"),(4.6,"Years of","unread mail"),(11.3,"So I type","every morning"),(16.4,"It reads","sorted out"),(24.1,"And it is",None)],
}
out={}
for n,plan in PLAN.items():
    c=T[n]['clip']
    if not os.path.exists(f'tx/{c}.v1.json'): shutil.copy(f'tx/{c}.json',f'tx/{c}.v1.json')
    v1=[w for s in json.load(open(f'tx/{c}.v1.json'))['segments'] for w in s['words']]
    ch=json.load(open(f'work/_remake/new/{c}.chunk.json'))
    segs=[]
    for s in ch['segments']:
        t=re.sub(r"[^a-z ]","",s['text'].lower()).strip()
        if any(t==h or t.startswith("i hope you enjoyed") for h in HALL): continue
        ws=[w for w in s['words'] if not any(a<=w['start']<b for a,b in V1R.get(n,[]))]
        if ws: segs.append({**s,"words":ws,"start":ws[0]['start'],"end":ws[-1]['end']})
    for a,b in V1R.get(n,[]):
        ws=[w for w in v1 if a<=w['start']<b]
        if ws: segs.append({"start":ws[0]['start'],"end":ws[-1]['end'],"text":"".join(w['word'] for w in ws).strip(),"words":ws,"chunk":[a,b]})
    segs.sort(key=lambda s:s['start'])
    json.dump({"metadata":{**ch['metadata'],"note":"chunked at silences; v1 kept as .v1.json"},"segments":segs,"text":" ".join(s['text'] for s in segs)},open(f'tx/{c}.json','w'))
    W=[w for s in segs for w in s['words']]; N=[nz(w['word']) for w in W]
    def find(ph,after=None,near=None):
        p=[nz(x) for x in ph.split()]; hits=[i for i in range(len(N)-len(p)+1) if N[i:i+len(p)]==p]
        if after is not None: hits=[i for i in hits if i>=after]
        if not hits: raise SystemExit(f"{n}: phrase not found: {ph!r} after {after}")
        i=min(hits,key=lambda i:abs(W[i]['start']-near)) if near is not None else hits[0]
        return i,i+len(p)-1
    beats=[];prev_end=None
    for k,(hint,sp,ep) in enumerate(plan,1):
        if sp is None and hint is None: i0=prev_end+1
        elif sp is None: i0=min(range(len(W)),key=lambda i:abs(W[i]['start']-hint))
        else: i0,_=find(sp,near=hint)
        if ep is None:
            sg=next(s for s in segs if s['start']<=W[i0]['start']<=s['end']); i1=max(i for i in range(len(W)) if W[i]['start']<=sg['end'])
            if k<len(plan) and plan[k][1]:
                pass
        else: _,i1=find(ep,after=i0)
        prev_end=i1
        lo=round(W[i0]['start']-0.03,2); hi=round(W[i1]['start']+0.02,2)
        beats.append((k,lo,hi)); print(n,k,f"{lo:.2f}-{W[i1]['end']:.2f}","".join(w['word'] for w in W[i0:i1+1]).strip())
    for (a,b,c2),(d,e,f) in zip(beats,beats[1:]): assert e>=c2-0.03,(n,a,d)
    out[n]=beats
s=open('beats.py').read()
for n,b in out.items():
    line=f' "{n}": ['+",".join(f"({k},{lo},{hi})" for k,lo,hi in b)+"],"
    s,c=re.subn(rf'^ "{n}": \[.*\],$',line,s,flags=re.M); assert c==1,n
open('beats.py','w').write(s)
