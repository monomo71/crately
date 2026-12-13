# Crately changelog

## 0.3.0 · 2026-12-13

- Set an SMB share as the permanent destination for new music and videos using Storage settings.
- Preview, verify and migrate the existing library while preserving track IDs, playlists and favorites. Switch playback before removing verified local audio and video originals.
- Stream seekable audio and video through Samba in the web and Android players. Compare SMB read and write speeds from Settings.
- Import tagged music from a NAS upload folder on demand or at a saved interval. Apply library naming, look up artwork and lyrics, optionally queue music videos, and remove verified source audio.
- Use the exact clip from a direct YouTube video link when downloading music videos.

## 0.3.0-rc.14

- Import audio from a separate NAS upload folder on demand or on a schedule. Apply the existing file naming settings, group tracks by album metadata, look for missing artwork and lyrics, and optionally queue music videos.
- Remove imported source files after NAS verification. Retain active, unsupported and conflicting uploads and show scan results in Settings.

## 0.3.0-rc.13

- Use Samba for seekable NAS audio, video and artwork playback in Docker. Fall back to the Python SMB reader if the native reader cannot open a file.

## 0.3.0-rc.12

- Remove verified local audio and video originals from Storage settings after NAS playback is confirmed. Recheck each NAS copy and preserve library IDs, covers and lyrics before removing local media.

## 0.3.0-rc.11

- Switch playback of existing tracks and their linked music videos to verified NAS copies while preserving track IDs, library references and local originals.

## 0.3.0-rc.10

- Read NAS files back through Samba when verifying migration copies. Stream the full checksum and use the Python reader if Samba cannot read the file.

## 0.3.0-rc.9

- Compare Python SMB and Samba read speeds against the same verified test file from inside the Docker container.

## 0.3.0-rc.8

- Read ahead in a larger SMB buffer during migration verification and the SMB speed test. Keep full checksum verification.

## 0.3.0-rc.7

- Show live migration progress per file, including SMB upload, comparison and read-back bytes, and elapsed time.

## 0.3.0-rc.6

- Measure SMB connection time and separate write and read-back speeds from Storage settings.
- Verify and copy up to four files concurrently during NAS migration.

## 0.3.0-rc.5

- Reuse the SMB connection and destination directory listings while migrating media. Verify existing copies without uploading them again.
- Show transferred bytes and effective copy speed in Storage settings.

## 0.3.0-rc.4

- Preview the managed local library from Storage settings and check which destination paths already exist on the active NAS.

- Copy and verify local media in the background, with progress and a conflict report. The copy pass keeps originals and existing player links in place.

## 0.3.0-rc.3

- Keep recently downloaded or played NAS audio and artwork in a bounded, short-lived memory cache.
- Queue artist profile artwork after NAS downloads and show available album art while artist artwork is missing.

## 0.3.0-rc.2

- Use the exact YouTube video when downloading a direct video link. Keep queued video downloads independent of other library bookkeeping.

## 0.3.0-rc.1

- Select a saved SMB share as the destination for new music and video downloads. Crately verifies each upload before removing temporary audio files.
- Browse local and NAS tracks together and stream NAS media through Crately. Existing files stay in their current location.

## 0.2.1

- Store the NAS password encrypted when saving the storage location. Reuse it for future tests of the same share without exposing it in the browser.

## 0.2.0

- Test and save an SMB share or a server folder as a proposed media location.
- Verify listing, writing, reading, renaming and deleting a temporary test file. SMB passwords are used for the test only.

## 0.1.2

- Lock the standard Docker listening port to 8000, including upgrades with a different saved port.
- Explain the external port mapping in Settings and fix the Dutch server-port label.
- Verify that the container serves HTTP through its published port when an older configuration specifies a different port.

## 0.1.1

- Restore the download package omitted from the first Docker image.
- Start the image and check its health before publishing releases.

## 0.1.0

- First independent Crately version, based on Downtify 3.15.0.
- Dutch web interface, complete-album downloads and synchronized music videos with selectable download quality.
- Persistent deployment with Dockge, versioned container images and a configurable HTTPS origin for mobile app pairing.
- Continue Listening filters unavailable items against the library.
