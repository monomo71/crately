# Crately

Crately is a self-hosted music and music-video library. Play your collection in a browser, keep music and clips on your own storage, and pair a mobile client with your server.

## What you can do

- Browse and play your library in English or Dutch.
- Queue a complete album from search, the library or Now Playing.
- Watch synchronized clips in a dedicated tab, fullscreen, floating or in a separate window. Tracks with a clip show a video icon.
- Find a missing clip and choose a download limit of 480p, 720p, 1080p or Best available.
- Set an HTTPS address for mobile pairing over a reverse proxy or private network.
- Use an SMB share for new downloads, verify and migrate the existing library from Settings, and play directly from the NAS.
- Import tagged albums and single tracks from a NAS upload folder on demand or on a schedule.

## Screenshots

![Crately home in a fresh installation](docs/crately/screenshots/home.png)

![Music video quality settings](docs/crately/screenshots/video-settings.png)

## Install

Use [the Dockge stack](compose.dockge.yaml) and follow the [installation and remote access guide](docs/crately/install.md). GitHub Actions publishes versioned images to GHCR. Dockge's **Update** button pulls the latest published image.

## Development

Create a Python virtual environment, install `requirements.txt`, then build the web app with `npm ci --prefix frontend` and `npm run build --prefix frontend`. On macOS, `tools/start-local.sh` uses `docker/mac-local/venv` by default and stores settings and downloads under separate directories within `docker/mac-local`. FFmpeg and Deno are required for local video testing.

See the [roadmap](ROADMAP.md) and [changelog](CHANGELOG.md). For a release, update the changelog and roadmap as applicable, run `bash version.sh X.Y.Z`, check the staged files with `python3 tools/check-publish-tree.py`, then commit and push the matching `vX.Y.Z` tag. The release workflow checks all version references, builds both container architectures and creates the GitHub release.

Crately is based on [Downtify](https://github.com/henriquesebastiao/downtify) by Henrique Sebastião and contributors. The source remains available under the [AGPL-3.0 license](LICENSE).
