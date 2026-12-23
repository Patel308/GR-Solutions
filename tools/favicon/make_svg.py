"""Builds the GR Solution site icon SVGs: a G drawn as a TV on its stand.

Usage: python3 tools/favicon/make_svg.py <out dir>
"""
import sys

OUT = sys.argv[1]
WHITE, TEAL_LIGHT = '#fff', '#5CC8DA'
DEFS = ('<defs><linearGradient id="gr-bg" x1="0" y1="0" x2="1" y2="1">'
        '<stop offset="0" stop-color="#1D63C2"/><stop offset=".55" stop-color="#0D47A1"/>'
        '<stop offset="1" stop-color="#071F47"/></linearGradient></defs>')

def stroke(d, colour, width):
    return (f'<path d="{d}" fill="none" stroke="{colour}" stroke-width="{width}" '
            'stroke-linecap="round" stroke-linejoin="round"/>')

def mark(rx=120, small=False):
    tile = f'<rect width="512" height="512" rx="{rx}" fill="url(#gr-bg)"/>'
    if small:  # 16 px: heavier lines and a wider gap so the G stays open
        return (tile + stroke('M388 112H140A44 44 0 0 0 96 156V288A44 44 0 0 0 140 332H372A44 44 0 0 0 416 288V240H292', WHITE, 60)
                + stroke('M196 428H316', TEAL_LIGHT, 56))
    return (tile + stroke('M392 131A56 56 0 0 0 348 112H164A56 56 0 0 0 108 168V280A56 56 0 0 0 164 336H348A56 56 0 0 0 404 280V238H288', WHITE, 44)
            + stroke('M196 408H316', TEAL_LIGHT, 44))

def save(name, body, width=512):
    with open(f'{OUT}/{name}', 'w', newline='\n') as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} 512" width="{width}" height="512">{DEFS}{body}</svg>\n')
    print(name, f'{width}x512')

save('icon.svg', mark())
save('icon-small.svg', mark(small=True))
save('icon-square.svg', mark(rx=0))
