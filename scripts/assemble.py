"""After `vite build`: write one HTML file per page into dist/.

Text pages are rendered by the Astryx app alone. Figure-heavy pages also carry their
article (legacy/<page>.html) in the HTML, with links and asset paths moved under the
site's base path. Usage: python3 scripts/assemble.py [base, default /site-test/]
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'
BASE = sys.argv[1] if len(sys.argv) > 1 else '/site-test/'
template = (DIST / 'index.html').read_text(encoding='utf-8')

TEXT_PAGES = {
    '': ('home', 'home', 'Chanseung Lee'),
    'experience': ('experience', 'experience', 'Experience'),
    'projects/research': ('research-projects', 'projects', 'Research projects'),
    'notes': ('notes', 'notes', 'Notes'),
    'publications': ('publications', 'publications', 'Publications'),
    'contact': ('contact', 'contact', 'Contact'),
}
FA = ('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@7.2.0/css/all.min.css" '
      'integrity="sha256-MVopmdyC2tYTiJ8wlktf0uh0v4NgT+vNdyVFepi7Q0c=" crossorigin="anonymous">')


def rebase(html: str) -> str:
    """Point site-absolute paths (/assets/…, /notes/…) at the base path."""
    html = html.replace('https://chanseunglee.com/', BASE)
    html = re.sub(r'''((?:href|src|action|data-src)=["'])/(?!/)''', lambda m: m.group(1) + BASE, html)
    html = re.sub(r'''(?<=["'(,\s])/assets/''', BASE + 'assets/', html)
    return html


def page(path: str, name: str, nav: str, title: str, head: str = '', body: str = '') -> None:
    full = title if title == 'Chanseung Lee' else f'{title} | Chanseung Lee'
    html = template.replace('<title>Chanseung Lee</title>', f'<title>{full}</title>')
    html = html.replace('data-page="home" data-nav="home"', f'data-page="{name}" data-nav="{nav}"')
    # Page styles go last in <head>, after the app's stylesheet, so their cascade layer ranks above the app's.
    html = html.replace('<!--head-->', '').replace('</head>', head + '</head>').replace('<!--body-->', body)
    out = DIST / path / 'index.html'
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding='utf-8')


for path, (name, nav, title) in TEXT_PAGES.items():
    page(path, name, nav, title)

legacy = json.loads((ROOT / 'legacy/pages.json').read_text(encoding='utf-8'))
for path, info in legacy.items():
    css = ['compat.css', 'custom.css'] + (['notes.css'] if info['notes_css'] else [])
    head = FA + ''.join(f'<link rel="stylesheet" href="{BASE}assets/css/{c}">' for c in css)
    head += f'<script defer src="{BASE}assets/js/figzoom.js"></script>'
    article = rebase((ROOT / 'legacy' / f'{path}.html').read_text(encoding='utf-8'))
    page(path, 'legacy', info['nav'], info['title'], head, f'<div id="legacy" class="container">{article}</div>')

# 404 page and the marker that tells GitHub Pages to serve the files as they are.
page('404-page', 'home', '', 'Page not found')
(DIST / '404.html').write_text((DIST / '404-page/index.html').read_text(encoding='utf-8'), encoding='utf-8')
(DIST / '404-page/index.html').unlink(); (DIST / '404-page').rmdir()
(DIST / '.nojekyll').write_text('')
print(f'{len(TEXT_PAGES) + len(legacy)} pages written under {BASE}')
