"""One-off: pull the article of each figure-heavy page out of the built al-folio site.

Usage: python3 scripts/extract_legacy.py <path to the built site>
Writes legacy/<page>.html (the page's own markup, styles and scripts, untouched) and
copies the stylesheets, the figure-zoom script, images and PDFs it needs into public/.
"""
import re, shutil, sys, json
from pathlib import Path

SRC = Path(sys.argv[1])
ROOT = Path(__file__).resolve().parent.parent
PAGES = {
    'research-interests': ('research', 'Research Interests'),
    'projects/academic': ('projects', 'Academic projects'),
    'projects/qfc': ('projects', None),
    'projects/microring-design': ('projects', None),
    'projects/microring-survey': ('projects', None),
    'projects/microring-characterization': ('projects', None),
    'notes/ring-resonators': ('notes', None),
    'notes/mzi': ('notes', None),
    'notes/squeezed-light': ('notes', None),
    'notes/why-squeezed-light': ('notes', None),
    'notes/measuring-squeezed-light': ('notes', None),
    'notes/quantum-frequency-conversion': ('notes', None),
    'notes/lithium-niobate': ('notes', None),
}
index = {}
for page, (nav, title) in PAGES.items():
    s = (SRC / page / 'index.html').read_text(encoding='utf-8')
    a = s.index('<div class="post"')
    b = s.index('<footer', a)
    end = s.index('</div>', s.rindex('</article>', a, b)) + len('</div>')
    post = s[a:end]
    if title is None:
        m = re.search(r'<h1 class="post-title">(.*?)</h1>', post, flags=re.S)
        title = re.sub(r'<[^>]+>', '', m.group(1)).strip()
    out = ROOT / 'legacy' / (page + '.html')
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(post, encoding='utf-8')
    index[page] = {'nav': nav, 'title': title, 'notes_css': 'notes.css' in s[:a]}
(ROOT / 'legacy' / 'pages.json').write_text(json.dumps(index, indent=2, ensure_ascii=False), encoding='utf-8')

for name in ('custom.css', 'notes.css'):
    shutil.copy(SRC / 'assets/css' / name, ROOT / 'public/assets/css' / name)
shutil.copy(SRC / 'assets/js/figzoom.js', ROOT / 'public/assets/js/figzoom.js')
for f in (SRC / 'assets/img').iterdir():
    if f.is_file():
        shutil.copy(f, ROOT / 'public/assets/img' / f.name)
for f in SRC.glob('*.pdf'):
    shutil.copy(f, ROOT / 'public' / f.name)
print(json.dumps({k: v['title'] for k, v in index.items()}, indent=1, ensure_ascii=False))
