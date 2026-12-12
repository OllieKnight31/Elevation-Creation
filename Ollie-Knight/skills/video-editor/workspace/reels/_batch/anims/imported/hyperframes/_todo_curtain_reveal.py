"""TODO (needs a person): port this gsap-html from https://github.com/heygen-com/hyperframes/tree/main/registry/components into a working template. NOT live: files starting with _ are skipped
by the registry, and render() refuses.

Source file : registry/components/curtain-reveal/curtain-reveal.html
Licence     : Apache-2.0 (commit 3db2da06c9ea)
Copied to   : assets/imported/hyperframes/snippets/curtain_reveal/
Motion idea : Two pleated stage curtains gather outward from center, the way real velvet bunches at the tieback, revealing the stage underneath. A static pelmet frames the top; a soft spotlight can bloom in as they part.

How to port (anims/CONTRACT.md): copy the nearest reference template, rebuild the motion on the GSAP timeline `tl` in local seconds,
prefix every id and class with ctx.oid, take colours and fonts from ctx.tok, inline any SVG, drop any network fetch, React state,
Remotion hooks (useCurrentFrame, interpolate, spring) or random values, then rename this file without the leading _todo_ and move it
to anims/<category>/. Never run the source's build.
"""
from _base import AnimError

META_DRAFT = {'id': 'imp_hyperframes_curtain_reveal',
 'category': '?',
 'name': 'Curtain Reveal',
 'params': {},
 'regions': ['upper'],
 'dur': [1.0, 4.0],
 'when_to_use': 'TODO',
 'source': 'https://github.com/heygen-com/hyperframes/tree/main/registry/components',
 'licence': 'Apache-2.0',
 'sfx': None,
 'credit': '2026 HeyGen, Inc.',
 'text': False,
 'tags': ['curtain', 'stage reveal', 'transition', 'motion-primitive']}


def render(ctx):
    raise AnimError("curtain_reveal: imported stub, not ported yet (see the TODO at the top of this file)")
