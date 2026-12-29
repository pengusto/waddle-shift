# Current German store media

Prepared 2026-10-24. The five images were subsequently uploaded and saved in the existing Firefox listing at the user's request. The video has not been uploaded to a video host. Package submission remains a separate final action.

- `gallery.html`: local review gallery with all five images and the playable clip.
- `images/navigation.png`, `tabloop.png`, `layout.png`, `shortcuts.png`, `settings.png`: 1280 × 800 PNG store screenshots.
- `push-my-tabs.mp4`: H.264 / yuv420p, 1920 × 1080, 30 fps, 26 seconds, intentionally silent with readable benefit text.
- `poster.png`: still decoded from the final MP4 at 5 seconds.
- `overview.jpg`: contact sheet of the five images.
- `REVIEW.md`: checks, scope and retained limitations.
- `capture-evidence.json`: source hashes, browser/platform information, actual assigned commands and capture details.
- `verification.json`: full HyperFrames check result; zero errors, one intentional silent-film warning.

UI pixels are fresh recordings/screenshots of the packaged Chrome 1.3.0 extension in an isolated macOS test profile. This is a five-view UI walkthrough, not native browser-tab footage or a Firefox acceptance recording. Artwork reuses the approved Imagegen penguin in `docs/assets/penguin/mascot.png`; the existing Push P remains the product logo. Original marketing files and screenshots are retained. No music, generated interface or third-party footage is used.

The editable working composition and raw UI captures are retained in ignored `.scratch/store-media-penguin/`. Capture/build scripts and instructions are in `scripts/store-media/penguin-{capture,build}.mjs` and `docs/store-media.md`. Keep the generated root's shared styles when editing: the delivered MP4 was checked separately from preview snapshots.

## Local launch spot

`push-my-tabs-werbespot.mp4` is the new 24-second music-backed advertising cut. Open `gallery.html`; the older walkthrough remains below it. See `werbespot-review.md` for verification and recording scope. Local review only, no upload.
