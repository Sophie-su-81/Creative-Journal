#!/usr/bin/env python3
"""Build static publish directory without changing the source or deploying."""
import argparse
import shutil
from pathlib import Path
root = Path(__file__).resolve().parent.parent
parser = argparse.ArgumentParser()
parser.add_argument('destination', type=Path, help='new empty output folder')
out = parser.parse_args().destination.resolve()
if out == root or root in out.parents or out in root.parents:
    raise SystemExit('Use a new output folder outside the source directory.')
if out.exists() and any(out.iterdir()):
    raise SystemExit('Refusing to overwrite a non-empty output directory.')
out.mkdir(parents=True, exist_ok=True)
for name in ('assets', 'stories'):
    shutil.copytree(root / name, out / name, dirs_exist_ok=True)
for name in ('index.html','favicon.ico','favicon-owi-v1.png','share-preview-v1.jpg','share-square-v1.jpg'):
    shutil.copy2(root / name, out / name)
# Keep previous production asset URLs functioning for old cached story HTML.
old = root / 'stories/001-yiyan-wannian'
shutil.copytree(old / 'audio', out / 'audio', dirs_exist_ok=True)
shutil.copy2(old / 'alley.webp', out / 'alley.webp')
print(f'Release prepared: {out}')
