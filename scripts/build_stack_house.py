#!/usr/bin/env python3
"""Repackage the editable V2 frontend without altering any source files.
Python is optional for development; VS Code Live Server is sufficient to RUN the site.
"""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
archive_path = root.parent / 'STACK_HOUSE_V2.zip'
required = [
    'index.html', 'menu.html', 'product.html', 'cart.html', 'checkout.html',
    'story.html', 'locations.html', 'success.html', 'css/styles.css',
    'css/v2.css', 'js/app.js', 'js/cart.js', 'js/catalog.js', 'js/motion.js',
    'js/motion/assembly.js', 'js/motion/walkthrough.js',
    'js/motion/video-scrubber.js',
    'assets/videos/location-entrance.mp4', 'assets/videos/location-interior.mp4',
    'README.md', 'CHANGES.md', 'CLAUDE_HANDOFF.md', 'QA_REPORT.md'
]
missing = [item for item in required if not (root / item).is_file()]
if missing:
    raise SystemExit('Cannot package, missing: ' + ', '.join(missing))
with ZipFile(archive_path, 'w', ZIP_DEFLATED, compresslevel=6) as zip_out:
    for item in sorted(root.rglob('*')):
        if not item.is_file():
            continue
        rel = item.relative_to(root)
        if item.name.startswith('generated-') and 'tests' in rel.parts:
            continue
        if '__pycache__' in rel.parts:
            continue
        zip_out.write(item, Path(root.name) / rel)
with ZipFile(archive_path) as result:
    assert result.testzip() is None
    print('Packaged', len(result.namelist()), 'files')
print('Output:', archive_path)
print('Size MiB:', round(archive_path.stat().st_size / 1024**2, 1))
