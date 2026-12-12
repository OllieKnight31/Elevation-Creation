"""TODO (needs a person): port this gsap-html from https://github.com/heygen-com/hyperframes/tree/main/registry/components into a working template. NOT live: files starting with _ are skipped
by the registry, and render() refuses.

Source file : registry/components/state-chip-rail/demo.html
Licence     : Apache-2.0 (commit 3db2da06c9ea)
Copied to   : assets/imported/hyperframes/snippets/state_chip_rail/
Motion idea : A rail of mono status chips advances a seek-safe data-state snap machine on a cue schedule: active chip ink on surface, done chips dim, pending chips hollow, optional badges pop beside one state.

How to port (anims/CONTRACT.md): copy the nearest reference template, rebuild the motion on the GSAP timeline `tl` in local seconds,
prefix every id and class with ctx.oid, take colours and fonts from ctx.tok, inline any SVG, drop any network fetch, React state,
Remotion hooks (useCurrentFrame, interpolate, spring) or random values, then rename this file without the leading _todo_ and move it
to anims/<category>/. Never run the source's build.
"""
from _base import AnimError

META_DRAFT = {'id': 'imp_hyperframes_state_chip_rail',
 'category': '?',
 'name': 'State Chip Rail',
 'params': {},
 'regions': ['upper'],
 'dur': [1.0, 4.0],
 'when_to_use': 'TODO',
 'source': 'https://github.com/heygen-com/hyperframes/tree/main/registry/components',
 'licence': 'Apache-2.0',
 'sfx': None,
 'credit': '2026 HeyGen, Inc.',
 'text': False,
 'tags': ['motion-primitive', 'product-demo', 'state-machine', 'status', 'chips', 'rail']}


def render(ctx):
    raise AnimError("state_chip_rail: imported stub, not ported yet (see the TODO at the top of this file)")
