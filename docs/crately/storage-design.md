# Storage and automatic imports

Crately 0.2.0 adds a destination connection test. NAS migration and scheduled SMB audio imports are available in the 0.3.0 release candidates. [Existing folder sync](../features/external-library.md) already indexes tagged music and enriches it where possible. It leaves files in their original folders and is not a storage migration.

## 1. Set up storage in Settings

Open **Settings → Downloads & files → Storage** as an administrator to test or save a proposed location. The check lists the folder, writes a disposable file, reads it back, renames it and deletes it. Saving keeps the location details and encrypts the SMB password on the server. An empty password field reuses the saved password for the same location and username. The active library stays where it is. Keep the storage configuration and its encryption key together when backing up the data directory. Use HTTPS when entering credentials remotely. The first targets are a folder Crately can already access and a direct SMB connection by server address and share, with credentials entered in the web interface. Show whether the destination permits listing, writing, renaming and deleting a test file. Keep credentials server-side and out of logs and settings responses.

Direct SMB is the intended route for a stock Dockge installation with no Compose edits. A host-mounted folder, including an NFS share mounted by the host, is usable when the container already has access to it. Do not give the app Docker daemon access to create mounts. Other network protocols can be evaluated separately.

### Active storage for new downloads

Keep local media storage as the default. Activating a NAS should route new media there automatically, including audio, video, artwork and lyrics. Local files created while downloading, tagging or transcoding are temporary working files. Publish a verified copy to the NAS before releasing them. The NAS copy is the only permanent media copy for new downloads in this mode.

A NAS outage or conflicting file must leave the transfer pending or failed with a visible status. Keep any staged file needed for a retry. Play NAS-backed media through Crately, with seek support for audio and clips. Existing local files remain playable until the separate migration. Keep the application database, settings, credentials and any necessary caches on the server.

## 2. Move the current library

Provide **Move existing media** with a preview of file counts, size and conflicts. Move audio, clips, artwork, lyrics and other associated files together, preserving relative paths. Keep the database and settings in the app data directory.

Copy and verify each file before switching storage. Preserve track identities, playlist links and video associations. Resume interrupted jobs, and never replace a different destination file automatically. Once the copy has been verified and the new location is active, offer to remove the verified originals from the old media directory. Preserve files that could not be verified and report them.

## 3. Import from an upload folder

Let the administrator select an inbox outside the managed library tree and choose an import interval. Provide progress, a run history and a manual **Import now** action. Wait for transfers to finish before importing and track completed files so a retry does not create duplicates.

Read embedded artist, album, disc and track tags first and use filename hints if needed. Group an album by release and keep disc and track order. Store audio by artist and album without re-encoding. Show an album in the album view and a standalone track as a track. Allow a playlist to be created from an import when wanted.

Reuse existing cover, artist image and lyrics lookups, filling gaps while preserving the original tags and artwork. Report uncertain matches, conflicting duplicates and failed imports. Clear only verified imports from the inbox. Missing optional artwork or lyrics can be reported and retried separately from the copy.

## Remote playback

The phone keeps using the existing HTTPS address and device pairing. Crately reads the files from the NAS and streams them to the client. Verify library visibility, audio playback, seeking and clip playback after migration and after a server restart, including Android over 5G through Cloudflare.
