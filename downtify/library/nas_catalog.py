"""Durable metadata for verified media on a NAS.

The local database contains library metadata only. A published entry becomes
visible in one transaction after its media has been verified on the share.
"""

from __future__ import annotations

import json
import sqlite3
from contextlib import closing
from pathlib import Path
from typing import Any

from downtify.library.storage_publish import media_relative_path

NAS_PREFIX = 'nas/'


class NasCatalog:
    def __init__(self, path: Path) -> None:
        self._path = path
        with self._connect() as db, db:
            db.execute("""
                CREATE TABLE IF NOT EXISTS nas_destination (
                    slot INTEGER PRIMARY KEY CHECK (slot = 1),
                    destination TEXT NOT NULL
                )
            """)
            db.execute(
                'CREATE TABLE IF NOT EXISTS nas_active (slot INTEGER PRIMARY KEY)'
            )
            db.execute("""
                CREATE TABLE IF NOT EXISTS nas_tracks (
                    file TEXT PRIMARY KEY,
                    metadata TEXT NOT NULL,
                    video TEXT
                )
            """)

            db.execute("""
                CREATE TABLE IF NOT EXISTS nas_migrated (
                    file TEXT PRIMARY KEY,
                    audio TEXT NOT NULL,
                    video TEXT
                )
            """)

            db.execute("""
                CREATE TABLE IF NOT EXISTS nas_migrated_metadata (
                    file TEXT PRIMARY KEY,
                    metadata TEXT NOT NULL
                )
            """)

    def save_migrated_metadata(self, key: str, entry: dict[str, Any]) -> None:
        with self._connect() as db, db:
            db.execute(
                """INSERT INTO nas_migrated_metadata VALUES (?, ?)
                   ON CONFLICT (file) DO UPDATE SET metadata = excluded.metadata""",
                (key, json.dumps({**entry, 'file': key}, ensure_ascii=False)),
            )

    def migrated_tracks(self) -> list[tuple[str, str, str | None]]:
        with self._connect() as db, db:
            return db.execute(
                'SELECT file, audio, video FROM nas_migrated ORDER BY file'
            ).fetchall()

    def cleaned_paths(self) -> set[str]:
        with self._connect() as db, db:
            return {
                row[0]
                for row in db.execute('SELECT file FROM nas_migrated_metadata')
            }

    def switch_migrated(
        self, tracks: list[tuple[str, str, str | None]]
    ) -> None:
        """Switch verified media as one unit without changing library keys."""
        rows = [
            (
                key,
                media_relative_path(audio).as_posix(),
                media_relative_path(video).as_posix() if video else None,
            )
            for key, audio, video in tracks
        ]
        with self._connect() as db, db:
            db.executemany(
                """INSERT INTO nas_migrated VALUES (?, ?, ?)
                   ON CONFLICT (file) DO UPDATE SET audio = excluded.audio, video = excluded.video""",
                rows,
            )

    def migrated_audio(self, key: str) -> str | None:
        with self._connect() as db:
            row = db.execute(
                'SELECT audio FROM nas_migrated WHERE file = ?', (key,)
            ).fetchone()
        return row[0] if row else None

    def _connect(self):
        return closing(sqlite3.connect(self._path, timeout=10))

    def bind_destination(self, candidate: dict[str, Any]) -> None:
        destination = json.dumps(candidate, sort_keys=True)
        with self._connect() as db, db:
            db.execute(
                'INSERT OR IGNORE INTO nas_destination VALUES (1, ?)',
                (destination,),
            )
            current = db.execute(
                'SELECT destination FROM nas_destination WHERE slot = 1'
            ).fetchone()
            if current[0] != destination:
                raise ValueError(
                    'NAS library is already bound to another location'
                )

    def destination(self) -> dict[str, Any] | None:
        with self._connect() as db:
            row = db.execute(
                'SELECT destination FROM nas_destination WHERE slot = 1'
            ).fetchone()
        return json.loads(row[0]) if row else None

    def active_destination(self) -> dict[str, Any] | None:
        with self._connect() as db, db:
            row = db.execute(
                'SELECT destination FROM nas_destination JOIN nas_active USING (slot)'
            ).fetchone()
        return json.loads(row[0]) if row else None

    def set_active(self, candidate: dict[str, Any] | None) -> None:
        if candidate is not None:
            self.bind_destination(candidate)
        with self._connect() as db, db:
            if candidate is None:
                db.execute('DELETE FROM nas_active')
            else:
                db.execute('INSERT OR IGNORE INTO nas_active VALUES (1)')

    def publish(self, relative: str, metadata: dict[str, Any]) -> str:
        key = NAS_PREFIX + media_relative_path(relative).as_posix()
        entry = {**metadata, 'file': key}
        with self._connect() as db, db:
            db.execute(
                """INSERT INTO nas_tracks (file, metadata) VALUES (?, ?)
                   ON CONFLICT (file) DO UPDATE SET metadata = excluded.metadata""",
                (key, json.dumps(entry, ensure_ascii=False)),
            )
        return key

    def entry(self, key: str) -> dict[str, Any] | None:
        table = (
            'nas_tracks'
            if key.startswith(NAS_PREFIX)
            else 'nas_migrated_metadata'
        )
        with self._connect() as db:
            row = db.execute(
                f'SELECT metadata FROM {table} WHERE file = ?', (key,)
            ).fetchone()
        return json.loads(row[0]) if row else None

    def entries(self) -> list[dict[str, Any]]:
        with self._connect() as db:
            rows = db.execute(
                """SELECT file, metadata FROM nas_tracks UNION ALL
                   SELECT file, metadata FROM nas_migrated_metadata ORDER BY file"""
            ).fetchall()
        return [
            {
                key: value
                for key, value in json.loads(row[1]).items()
                if not key.startswith('_nas_')
            }
            for row in rows
        ]

    def tracks_with_video(self) -> list[str]:
        with self._connect() as db:
            rows = db.execute(
                """SELECT file FROM nas_tracks WHERE video IS NOT NULL UNION
                   SELECT file FROM nas_migrated WHERE video IS NOT NULL"""
            ).fetchall()
        return [row[0] for row in rows]

    def set_video(self, key: str, video_relative: str) -> bool:
        video = media_relative_path(video_relative).as_posix()
        table = 'nas_tracks' if key.startswith(NAS_PREFIX) else 'nas_migrated'
        with self._connect() as db, db:
            result = db.execute(
                f'UPDATE {table} SET video = ? WHERE file = ?', (video, key)
            )
        return bool(result.rowcount)

    def video(self, key: str) -> str | None:
        table = 'nas_tracks' if key.startswith(NAS_PREFIX) else 'nas_migrated'
        with self._connect() as db:
            row = db.execute(
                f'SELECT video FROM {table} WHERE file = ?', (key,)
            ).fetchone()
        return row[0] if row else None
