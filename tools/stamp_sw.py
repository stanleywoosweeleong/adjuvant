"""Write sw.js with a VERSION derived from the app files, so every change to
index.html (or the icons/manifest) makes installed copies show the update toast.
Run after editing:  python3 tools/stamp_sw.py"""
import hashlib, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
FILES = ['index.html', 'manifest.webmanifest'] + ['icons/' + f for f in sorted(os.listdir(os.path.join(ROOT, 'icons')))]
h = hashlib.sha256()
for f in FILES:
    with open(os.path.join(ROOT, f), 'rb') as fh:
        h.update(fh.read())
tpl = open(os.path.join(ROOT, 'tools', 'sw_template.js')).read()
open(os.path.join(ROOT, 'sw.js'), 'w').write(tpl.replace('__VERSION__', h.hexdigest()[:12]))
print('sw.js version', h.hexdigest()[:12])
