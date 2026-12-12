"""Reject private runtime data and audio/video in the tracked tree."""

from pathlib import PurePosixPath
import subprocess
import sys

MEDIA = {
    '.aac', '.aiff', '.alac', '.avi', '.flac', '.lrc', '.m3u', '.m3u8',
    '.m4a', '.m4v', '.mkv', '.mov', '.mp3', '.mp4', '.mpeg', '.mpg', '.ogg',
    '.opus', '.wav', '.webm', '.wma', '.wmv',
}
PRIVATE_NAMES = {'cookies.txt', '.auth_secret', 'settings.json'}
PRIVATE_ROOTS = {'data', 'docker', 'downloads'}

tracked = subprocess.check_output(['git', 'ls-files', '-z']).decode().split('\0')
blocked = []
for name in filter(None, tracked):
    path = PurePosixPath(name)
    filename = path.name.lower()
    if (
        path.parts[0] in PRIVATE_ROOTS
        or path.suffix.lower() in MEDIA | {'.sqlite', '.sqlite3', '.db'}
        or filename.endswith(('.db-shm', '.db-wal', '.sqlite3-wal', '.sqlite3-shm'))
        or filename in PRIVATE_NAMES
        or (filename.startswith('.env') and filename != '.env.example')
    ):
        blocked.append(name)

if blocked:
    sys.exit('Protected files in Git index:\n' + '\n'.join(sorted(blocked)))
print('No private runtime files or audio/video in the Git index.')
