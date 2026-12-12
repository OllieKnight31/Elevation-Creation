"""Beat ranges per reel in clip seconds (absolute, as on the card). (beat, lo, hi): kept speech = whisper words with lo <= start < hi.

One entry per reel, keyed by the reel number in takes.json. adopt.py prints a draft entry for a new reel (one beat per sentence);
work/_remake/merge_plan.py writes one from caps/NN/plan.json. A line said twice is a retake: keep the last good one and leave the
other out, so the beat numbers may skip. Keep each entry on its own line starting with one space: the tools find entries that way.
Reel "01" is a worked example for an invented take (clip C0001 in takes.json): replace it with your own."""
BEATS = {
 # beat number, first second kept, last second kept (seconds of the clip as recorded, before the speed-up)
 "01": [(1,0.5,4.2),(2,4.6,9.8),(3,11.3,16.0),(4,16.4,22.9),(5,24.1,29.5),(6,30.2,35.7),(7,36.9,39.4),(8,39.9,42.0)],   # example: beat 3 starts after a retake left out at 9.8 to 11.3
}
