"""TODO (needs a person): port this react-motion from https://github.com/pqoqubbw/icons into a working template. NOT live: files starting with _ are skipped
by the registry, and render() refuses.

Source file : components/ui/icon-state.tsx
Licence     : MIT (commit 0f9920917a5d)
Copied to   : assets/imported/lucide_animated/snippets/icon_state/
Motion idea : animates opacity, scale over 0.1 s, ease easeOut, plays once

How to port (anims/CONTRACT.md): copy the nearest reference template, rebuild the motion on the GSAP timeline `tl` in local seconds,
prefix every id and class with ctx.oid, take colours and fonts from ctx.tok, inline any SVG, drop any network fetch, React state,
Remotion hooks (useCurrentFrame, interpolate, spring) or random values, then rename this file without the leading _todo_ and move it
to anims/<category>/. Never run the source's build.
"""
from _base import AnimError

META_DRAFT = {'id': 'imp_lucide_animated_icon_state',
 'category': '?',
 'name': 'Icon State',
 'params': {},
 'regions': ['upper'],
 'dur': [1.0, 4.0],
 'when_to_use': 'TODO',
 'source': 'https://github.com/pqoqubbw/icons',
 'licence': 'MIT',
 'sfx': None,
 'credit': '2024-2026 pqoqubbw',
 'text': False,
 'tags': []}


def render(ctx):
    raise AnimError("icon_state: imported stub, not ported yet (see the TODO at the top of this file)")
