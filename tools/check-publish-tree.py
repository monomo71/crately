"""Reject private runtime data and audio/video in the tracked tree."""

import subprocess
import sys
from pathlib import PurePosixPath

MEDIA = {
    '.aac',
    '.aiff',
    '.alac',
    '.avi',
    '.flac',
    '.lrc',
    '.m3u',
    '.m3u8',
    '.m4a',
    '.m4v',
    '.mkv',
    '.mov',
    '.mp3',
    '.mp4',
    '.mpeg',
    '.mpg',
    '.ogg',
    '.opus',
    '.wav',
    '.webm',
    '.wma',
    '.wmv',
}
PRIVATE_NAMES = {
    'cookies.txt',
    '.auth_secret',
    '.storage-key',
    'settings.json',
    'storage-candidate.json',
    'nas-inbox.json',
}
PRIVATE_ROOTS = {'data', 'docker', 'downloads'}

index = subprocess.check_output(['git', 'ls-files', '-z'])
tracked = index.decode().split('\0')
blocked = []
for name in filter(None, tracked):
    path = PurePosixPath(name)
    filename = path.name.lower()
    private_env = filename.startswith('.env') and filename != '.env.example'
    if private_env:
        blocked.append(name)
        continue
    database_sidecar = filename.endswith((
        '.db-shm',
        '.db-wal',
        '.sqlite3-wal',
        '.sqlite3-shm',
    ))
    if (
        path.parts[0] in PRIVATE_ROOTS
        or path.suffix.lower() in MEDIA | {'.sqlite', '.sqlite3', '.db'}
        or database_sidecar
        or filename in PRIVATE_NAMES
    ):
        blocked.append(name)

if blocked:
    sys.exit('Protected files in Git index:\n' + '\n'.join(sorted(blocked)))
print('No private runtime files or audio/video in the Git index.')
