# Crately roadmap

Crately is a self-hosted music and music-video library for listening at home or on the go. The numbers below are the intended build order.

## 1. Web player and library

- [x] Dutch interface and persistent Mac development storage.
- [x] Download a full album from search, the library or Now Playing.
- [x] Video tab, availability icons, floating and detached windows, manual clip lookup and download quality selection.
- [x] Remove unavailable albums from Continue Listening.

## 2. Docker deployment and mobile access

- [x] Crately web branding, independent version numbers and Dockge stack.
- [x] Configurable HTTPS origin for mobile pairing QR codes.
- [ ] Verify image download, updates, persistent storage and video downloads on Proxmox.
- [x] Verify Android playback over 5G via Cloudflare Tunnel. New server downloads also appeared immediately in the mobile app (reported on 12 December 2026).
- [ ] Test Tailscale as a second option.
- [ ] See the later mobile client phase for iOS verification and client development.

## 3. NAS storage and automatic imports

- [x] Test and save a proposed media location in Settings, using SMB or a folder already visible to Crately.
- [x] Verify the saved SMB connection to a real NAS from Docker.
- [x] Activate SMB storage for new downloads. Audio and video on the NAS were confirmed in the Dockge test.
- [x] Verify NAS playback on the web and on Android over 5G. The user also confirmed the faster Samba player with a new download.
- [x] Move the existing Docker library to the NAS from Settings.
  - [x] Implement the read-only preview of managed local media and occupied NAS paths.
  - [x] Add a testable background copy pass with verification and conflict reporting. The Proxmox test on 13 December 2026 verified 367 of 367 files (4.1 GB), uploaded 3.7 GB, and reported no conflicts or errors at 51.9 MB/s effective throughput.
  - [x] Add an explicit verified playback switch that preserves existing track IDs and local originals.
  - [x] Test switched media in the web player and on Android over 5G (confirmed by the user).
  - [x] Add an administrator cleanup action for verified local audio and video originals.
  - [x] Confirm cleanup and NAS-only playback on Proxmox.
- [x] Add an SMB upload inbox with scheduled and manual scans, library naming, enrichment and verified source cleanup.
- [x] Confirm NAS inbox imports on Proxmox (reported by the user).
- [ ] Show the storage location per track.
- [ ] Exercise an interrupted upload on a real NAS.
- [ ] Evaluate additional storage protocols and host-mounted folders as active destinations.

See the [storage and import design](docs/crately/storage-design.md).

## 4. Party queue

- [ ] Guests join by QR, search the online catalog, request tracks and vote on the queue.
- [ ] Download ahead, retain played tracks and revoke guest access when the party ends.

## 5. Video library improvements

- [ ] Add **Set or replace music video** to the track menu in albums, playlists and the library. Use the existing **Replace audio** dialog as the UI reference. Let the user paste a direct YouTube or YouTube Music video link for an existing track, including after an album download or a failed automatic lookup.
- [ ] Download the exact linked clip, attach it to the existing track and refresh the video indicator. Keep the existing clip until its replacement has been verified. Support both local and NAS storage without redownloading the audio.

- [ ] Show actual video resolution and replace existing clips only after verifying a sharper download.
- [x] Fix slow NAS media startup with Samba playback, confirmed on the local network and over 5G.
- [ ] Revisit buffering or a lower-resolution start if clip playback stalls again.

## 6. CD collection

- [ ] Import complete albums and rip CDs to lossless FLAC. Enrich them with covers, lyrics and videos.

## 7. Internet radio

- [ ] Search, play and save stations, with optional video feeds.

## 8. TV and Chromecast

- [ ] Display music videos, album artwork and karaoke on a TV.

## 9. Home Assistant and Auracast

- [ ] Test remote playback controls and multiroom audio with the selected hardware.

## 10. DJ controls

- [ ] Crossfade between two songs and transition the video with the mix.

## 11. Listening statistics

- [ ] Add most-played tracks and playlists, listening time and a personal year in review.

## 12. Lighting

- [ ] Explore beat-synced lighting through Home Assistant, ESPHome or WLED.

## 13. Themes and desktop apps

- [ ] Add themes and appearance preferences.
- [ ] Explore desktop clients for macOS and Windows.

## 14. Mobile clients (later)

- [ ] Adapt the Android app in a dedicated repository with its own roadmap.
- [ ] Adapt the iOS app in a separate repository with its own roadmap. Test pairing and playback during that phase, starting with the iOS Simulator in Xcode.

This repository tracks the Crately server and web app, including the shared API and pairing contract.
