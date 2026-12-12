"""TODO (needs a person): port this gsap-html from https://github.com/heygen-com/hyperframes/tree/main/registry/blocks into a working template. NOT live: files starting with _ are skipped
by the registry, and render() refuses.

Source file : registry/blocks/organic-light-leak-overlay/demo.html
Licence     : Apache-2.0 (commit 3db2da06c9ea)
Copied to   : assets/imported/hyperframes_tx/snippets/organic_light_leak_overlay/
Motion idea : Finite CSS light-leak overlay for memory beats and motivated transitions

How to port (anims/CONTRACT.md): copy the nearest reference template, rebuild the motion on the GSAP timeline `tl` in local seconds,
prefix every id and class with ctx.oid, take colours and fonts from ctx.tok, inline any SVG, drop any network fetch, React state,
Remotion hooks (useCurrentFrame, interpolate, spring) or random values, then rename this file without the leading _todo_ and move it
to anims/<category>/. Never run the source's build.
"""
from _base import AnimError

META_DRAFT = {'id': 'imp_hyperframes_tx_organic_light_leak_ove',
 'category': '?',
 'name': 'Organic Light Leak Overlay',
 'params': {},
 'regions': ['upper'],
 'dur': [1.0, 4.0],
 'when_to_use': 'TODO',
 'source': 'https://github.com/heygen-com/hyperframes/tree/main/registry/blocks',
 'licence': 'Apache-2.0',
 'sfx': None,
 'credit': '2026 HeyGen, Inc.',
 'text': False,
 'tags': ['light-leak', 'film', 'memory', 'transition', 'overlay', 'media-treatment-overlay']}


def render(ctx):
    raise AnimError("organic_light_leak_overlay: imported stub, not ported yet (see the TODO at the top of this file)")
