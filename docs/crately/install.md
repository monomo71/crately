# Install Crately

## Dockge

1. Create a stack named `crately` and paste [compose.dockge.yaml](../../compose.dockge.yaml).
2. Deploy it. The stack pulls `ghcr.io/monomo71/crately:latest` from GitHub Container Registry. After the first successful build, make the [Crately container package](https://github.com/users/monomo71/packages/container/package/crately) public from **Package settings → Change visibility**. GitHub initially makes new packages private. Public images can be pulled anonymously by Dockge. [GitHub package visibility](https://docs.github.com/en/packages/learn-github-packages/configuring-a-packages-access-control-and-visibility)
3. By default, port 8000 is bound to the Docker host's loopback interface. For a tunnel service on a different host, set `CRATELY_BIND` to an interface that service can reach. Use the same setting to enable direct LAN access.
4. Sign in locally with the initial account (`admin` / `downtify`) and change its password before enabling remote access.
5. For future releases, click **Update** in Dockge. Dockge pulls the new image and starts the stack with the same mounts. Set `CRATELY_TAG=0.1.0` to pin a release if needed.

`./data` stores accounts, settings and databases. `./downloads` stores music and videos. Both paths are relative to the stack folder. For a NAS migration, stop the stack, copy and verify the media tree, set `CRATELY_DOWNLOAD_DIR` to the mounted share, and deploy. Keep the existing data mount and preserve relative media paths.

### NAS storage for new downloads (0.3.0 release candidate)

In **Settings → Downloads and files → Storage**, save your SMB location and select **Use saved NAS**. Crately tests the share before activating it. New media goes to the NAS after verification. A failed transfer keeps the staged audio on the server for a retry. **Use local storage** switches the destination for future downloads. Existing tracks remain available from their original location. Keep the `/data` mount because it contains the NAS catalog and credentials. Recent audio and artwork can be served from a short-lived RAM cache. Permanent media stays on the SMB share.

### Test copying the existing library to a NAS

With NAS storage active, open **Settings → Downloads and files → Storage → Move existing media**. Preview the move, then select **Copy and verify on the NAS**. You can reopen Settings to check progress. If a NAS path contains different bytes, Crately reports a conflict and leaves both files intact. After an interruption, running the copy again verifies identical files that are already present. Choose **Verify and switch playback to the NAS** to verify the whole set again and switch existing playback. Track IDs and links stay the same. Keep the local originals in place while you test the web and Android players.

### Remove verified local media

Once web and Android playback have been tested, choose **Remove verified local media** in **Settings → Downloads and files → Storage → Move existing media** and confirm. Crately rechecks the NAS bytes and keeps the original whenever verification fails. The cleanup removes switched audio and linked clips only. Playlist files, standalone artwork, lyrics sidecars and application data stay in place.

### Import an album or track from the NAS upload folder

Create a separate subfolder on the active SMB share and enter its share-relative path in **Settings → Downloads and files → Storage → NAS upload folder**. Save an interval in minutes, or set it to **0** for manual runs with **Scan now**. For recently written files, the scan waits until the modification time is at least two minutes old and uses an SMB handle that excludes writers.

Crately imports supported MP3, FLAC, M4A, Ogg and Opus audio without re-encoding and uses the existing naming template and folder preferences. Matching album tags group tracks in the library. Artwork and lyrics are best effort and use the enabled settings and providers. **Look for music videos** queues a separate clip lookup. Verified audio originals are removed from the inbox. Unsupported files or files needing review remain available there. Scan results are shown in Settings.

### Recover after changing the listening port

Add `DOWNTIFY_PORT: "8000"` to the stack's existing `environment:` block and redeploy. Keep the port mapping pointing to container port 8000. For example, `192.168.178.51:18000:8000` means the Docker host listens on 18000 and forwards requests to Crately on 8000. The setting overrides an older port stored in the database directory. The image defaults to 8000 from version 0.1.2.

## Remote mobile playback

1. Give the app an HTTPS hostname, for example `https://crately.warp9.nu`. Point your Cloudflare Tunnel at the Crately HTTP origin. For a tunnel running on the Docker host, the default origin is `http://127.0.0.1:8000`. From another container, use a reachable address or a shared Docker network.
2. Keep the Crately login and pairing flow in place. Extra Cloudflare Access sign-in screens can intercept requests from native clients. Verify the app can reach the origin without such an interstitial.
3. In Crately, open **Settings → Apps → Remote access**, enter the HTTPS address and save it. Create a new pairing QR. Existing pairings keep their original address until paired again.
4. Scan the QR using **Pair** in the upstream [Downtify Android client](https://github.com/henriquesebastiao/downtify-android/releases/latest) or [iOS TestFlight beta](https://testflight.apple.com/join/Uej1Yta5). The mobile clients still use the Downtify name and pairing protocol. Turn off Wi-Fi and confirm playback and seeking on mobile data. Test with your Mac switched off.

The HTTPS address can also point to a Tailscale HTTPS endpoint. In that case the phone needs access to the relevant tailnet. Set `CRATELY_TRUSTED_PROXIES` to the immediate proxy address as seen by Crately (for example the Docker bridge gateway if it forwards a host-local tunnel). Use the actual IP or a dedicated proxy subnet. This allows forwarded HTTPS and client IP information to be trusted. Use a proxy configuration that forwards WebSockets and HTTP range requests and avoids caching authenticated media and API responses.

Playback over 5G through a Cloudflare Tunnel was verified on Android on 12 December 2026. New server downloads appeared immediately in the mobile app.
