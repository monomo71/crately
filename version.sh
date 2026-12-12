#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
exec python3 - "$@" <<'PY'
import re
import sys
from pathlib import Path

versions = {
    'downtify/__init__.py': r"(?<=__version__ = ')[0-9]+\.[0-9]+\.[0-9]+",
    'pyproject.toml': r'^version = "([0-9]+\.[0-9]+\.[0-9]+)"',
    'frontend/package.json': r'^  "version": "([0-9]+\.[0-9]+\.[0-9]+)"',
    'frontend/package-lock.json': r'^ {2,6}"version": "([0-9]+\.[0-9]+\.[0-9]+)"',
    'Makefile': r'^DOWNTIFY_VERSION := ([0-9]+\.[0-9]+\.[0-9]+)',
    'Dockerfile': r'(?:LABEL version|org\.opencontainers\.image\.version)="([0-9]+\.[0-9]+\.[0-9]+)"',
    'uv.lock': r'^name = "downtify"\nversion = "([0-9]+\.[0-9]+\.[0-9]+)"',
}

files = {}
values = set()
for filename, pattern in versions.items():
    path = Path(filename)
    content = path.read_text()
    limit = 2 if filename in ('frontend/package-lock.json', 'Dockerfile') else 1
    matches = list(re.finditer(pattern, content, re.MULTILINE))[:limit]
    if len(matches) != limit:
        sys.exit(f'Version metadata missing in {filename}')
    spans = [m.span(1 if m.lastindex else 0) for m in matches]
    values.update(content[start:end] for start, end in spans)
    files[path] = (content, spans)
if len(values) != 1:
    sys.exit(f'Version metadata disagrees: {sorted(values)}')
current = values.pop()
if sys.argv[1:] == ['--current']:
    print(current)
    sys.exit()
if len(sys.argv) != 2 or not re.fullmatch(r'(?:0|[1-9][0-9]*)(?:\.(?:0|[1-9][0-9]*)){2}', sys.argv[1]):
    sys.exit('Usage: version.sh --current | X.Y.Z')
new = sys.argv[1]
for path, (content, spans) in files.items():
    for start, end in reversed(spans):
        content = content[:start] + new + content[end:]
    path.write_text(content)
print(f'{current} → {new}')
PY
