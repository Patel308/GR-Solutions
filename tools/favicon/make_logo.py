"""Draws the GR Solution logo (three swooshes and slanted lettering) as a sharp SVG.

A redraw of the original 500 px JPG: same design, with larger, darker lettering so it
reads at header size. Coordinates are the original's pixels x4.
Usage: python3 tools/favicon/make_logo.py <Roboto-Italic variable .ttf> <out dir>
"""
import math, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FONT, OUT = sys.argv[1], sys.argv[2]
font = instantiateVariableFont(TTFont(FONT), {'wght': 800, 'wdth': 100})
gs, cmap, hmtx, upm = font.getGlyphSet(), font.getBestCmap(), font['hmtx'], font['head'].unitsPerEm
CAP = font['OS/2'].sCapHeight / upm
TEAL, GREY, GR, SOLUTION, TAG = '#0095B3', '#505050', '#0C8DA8', '#2B434F', '#111111'

def circle(a, b, c):
    """Radius of the circle through a, b, c, and 1 if the arc a-b-c is more than half of it."""
    (ax, ay), (bx, by), (cx, cy) = a, b, c
    d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    sq = [x * x + y * y for x, y in (a, b, c)]
    ox = (sq[0] * (by - cy) + sq[1] * (cy - ay) + sq[2] * (ay - by)) / d
    oy = (sq[0] * (cx - bx) + sq[1] * (ax - cx) + sq[2] * (bx - ax)) / d
    side = lambda x, y: (cx - ax) * (y - ay) - (cy - ay) * (x - ax)
    return math.dist((ox, oy), a), int(side(ox, oy) * side(bx, by) > 0)

def crescent(tip1, outer, tip2, inner, colour):
    (r1, big1), (r2, big2) = circle(tip1, outer, tip2), circle(tip1, inner, tip2)
    return (f'<path d="M{tip1[0]} {tip1[1]}A{r1:.1f} {r1:.1f} 0 {big1} 0 {tip2[0]} {tip2[1]}'
            f'A{r2:.1f} {r2:.1f} 0 {big2} 1 {tip1[0]} {tip1[1]}Z" fill="{colour}"/>')

def text(value, x, baseline, cap, right=None, track=0):
    """Outlined text from x; `right` spreads the letters to end there."""
    s = cap / CAP / upm
    def run(tr):
        pen, box = SVGPathPen(gs, ntos=lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')), BoundsPen(gs)
        first = BoundsPen(gs); gs[cmap[ord(value[0])]].draw(first)
        cur = -first.bounds[0]
        for ch in value:
            name = cmap[ord(ch)]
            t = (s, 0, 0, -s, x + cur * s, baseline)
            gs[name].draw(TransformPen(pen, t)); gs[name].draw(TransformPen(box, t))
            cur += hmtx[name][0] + tr
        return pen.getCommands(), box.bounds[2]
    d, end = run(track)
    return run(track + (right - end) / (len(value) - 1) / s) if right else (d, end)

gr, x = text('GR', 372, 628, 224, track=150)
sol, right = text('SOLUTION', x + 44, 628, 224, track=-8)
tag, _ = text('TV REPAIR SERVICE', 560, 756, 84, right=right - 26)
body = (crescent((878, 160), (204, 169), (280, 920), (270, 230), TEAL)
        + crescent((588, 128), (290, 801), (848, 1002), (367, 775), GREY)
        + crescent((408, 700), (825, 962), (1178, 800), (850, 912), TEAL)
        + f'<path d="{gr}" fill="{GR}"/><path d="{sol}" fill="{SOLUTION}"/><path d="{tag}" fill="{TAG}"/>')
left, top, w, h = 56, 28, math.ceil(right) - 52, 1008
with open(f'{OUT}/gr-solution-logo.svg', 'w', newline='\n') as f:
    f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{left} {top} {w} {h}" width="{w}" height="{h}">{body}</svg>\n')
print(f'gr-solution-logo.svg {w}x{h}')
