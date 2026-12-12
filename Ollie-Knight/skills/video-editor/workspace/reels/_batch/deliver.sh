#!/bin/zsh
# deliver.sh <NN ...> [options]: copy a finished styled reel to ~/Desktop/Finished reels, put it on Drive (Styled reels),
# export Premiere XML + Resolve FCPXML + SRT next to it, write the delivery record. See deliver.py for the options.
# Switch off with DELIVER=0.
cd "${0:A:h}" && source ./env.sh
exec python3 deliver.py "$@"
