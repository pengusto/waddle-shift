# Store media plan

Use the current purple Push P and the compact dark interface. Product screenshots and interactions come from the implemented extension; the video should demonstrate navigation and TabLoop, not invent capabilities.

## Recommended production path

Use [Brag](https://latent-spaces.github.io/brag/) for the product story and [HyperFrames](https://github.com/heygen-com/hyperframes) for the HTML/CSS animation and deterministic local MP4 render. This fits the existing web interface and permits reuse of brand assets. [15 Motion Design Styles](https://github.com/Vincentwei1021/mg-styles-15) supplies style references, prompts and examples; it is not an automatic product-video generator.

[Recordly](https://github.com/webadderallorg/Recordly) is the best fit here for the real browser recording: capture actual tab actions and apply zoom/cursor treatment, then use the recording inside the branded composition. Avoid implying that a code-generated illustration is a recording of installed-extension behavior. Brag's current upstream also offers a lean path; the locally installed classic workflow uses HyperFrames. Recheck the selected variant before a production run.

[Remotion](https://github.com/remotion-dev/remotion) is a strong alternative for a React composition with video and still-image variants. It does not require moving the extension UI to React. Check its current license for the producing team before adoption. [OpenMontage](https://github.com/calesthio/OpenMontage) is useful for a broader agent-controlled production with narration, footage and subtitles; that is more machinery than this small UI-led clip needs. [Oil Motion](https://github.com/oil-oil/oil-motion) focuses on generated interactive subject animation and is a weaker match for demonstrating exact tab behavior.

## Proposed 20-second clip

| Time | Scene | Product evidence |
| --- | --- | --- |
| 0–3 s | Purple Push P; “Deine Tabs. Im Fluss.” | Existing logo and dark canvas |
| 3–7 s | Switch tabs with direction keys | Real action, active tab visibly changes |
| 7–11 s | Move the active tab | Tab position visibly changes |
| 11–15 s | TabLoop returns to the last-used tab | Existing recent-tab cycle, without a fake history list |
| 15–18 s | Mac, Windows and Linux bindings | Actual bindings formatted per OS; Control and Command stay distinct |
| 18–20 s | “Waddle Shift” and the install destination | Current Chrome and Firefox listing links |

Keep text readable without audio. Use restrained transitions and optional key-click effects. Narration is optional; no voice cloning or paid generation is needed for this concept.

## Five store images

1. Navigation: switch and move with four direction actions.
2. TabLoop: return to recently used open tabs across windows.
3. Layout: distinguish native detection, estimates and manual confirmation.
4. Shortcuts: actual assignments, platform symbols and browser-specific editing.
5. Settings: language, tab behavior and local settings.

Each image uses one short benefit headline, a large real UI capture and the same purple/dark system. Do not present a simulation as a native OS acceptance result or advertise exact Chrome/Zen orientation detection.

Chrome's [current listing guide](https://developer.chrome.com/docs/webstore/cws-dashboard-listing) allows up to five 1280 × 800 screenshots, a 128 × 128 icon, optional 440 × 280 and 1400 × 560 promotional tiles, and a YouTube video link. Keep promo artwork distinct from screenshots of actual use. Export a 1920 × 1080 landscape MP4 for the proposed video; listing upload/linking remains separate from binary release automation.

This document is a production brief and tool recommendation. It is not a claim that a new video or store artwork has been rendered or uploaded.

## Penguin delivery, 2026-10-24

The finished German review set is in `store-assets/penguin/v1.3.0-de/`: five 1280 × 800 PNGs, a 26-second 1920 × 1080 / 30 fps H.264 MP4, poster, gallery and verification report. It uses the current packaged Chrome 1.3.0 interface with native macOS bindings, the existing purple Push P and the approved penguin illustration. Earlier artwork is retained. After local review, the user authorized store preparation: the five PNGs were uploaded and saved in both existing store listings. Chrome 1.3.0 is uploaded as an unpublished draft; Firefox 1.3.0 passed AMO upload validation with no errors or warnings and is at its final submission form. Final package submission in both stores is left to the user. The user deferred video hosting and store video links; no video was uploaded.

This is an interface walkthrough: the actual Layout and Settings controls change in the recordings. It does not claim to show native browser-tab movement or a Firefox acceptance run. Text carries the story; the clip is intentionally silent for muted playback. This is the completed alternative to the earlier Recordly-based native-action concept, not a claim that that concept was filmed.

`scripts/store-media/penguin-capture.mjs` captures the unmodified, freshly built extension in an isolated Chrome profile. `penguin-build.mjs` creates the five cards, trims the recordings, and writes an editable HyperFrames 0.8.191 composition. Both accept an optional output directory and require `PLAYWRIGHT_MODULE` and `CHROME_EXECUTABLE` to point to the local media toolchain. Build with `scripts/build-chrome-dev.sh` before capturing; FFmpeg must be installed. Run capture, build, then the generated composition's check and render scripts. The working composition and visual review sheets are retained under ignored `.scratch/store-media-penguin/`.

Capture lesson: Playwright video uses CSS viewport pixels independently of screenshot device-pixel ratio. Match its recording canvas to the viewport and inspect decoded video frames; checking only the high-DPI PNGs misses padded video. The capture and normalization scripts now enforce the 400 × 560 viewport.

Render lesson: HyperFrames preview/check snapshots and MP4 capture can differ in their handling of scene-only styles. Keep the shared film stylesheet in the root composition and inspect frames decoded from the delivery MP4 before handoff. This caught and fixed a layout failure that preview checks did not catch.

Store handoff lesson: AMO final-form notes are not persisted before submission. Keep that populated tab open for the user; reopening the details URL requires refilling the release and reviewer notes. Chrome accepts these screenshot files one at a time; save the listing and navigate away and back to confirm all five persisted.

## Local launch spot, 2026-10-24

The new `store-assets/penguin/v1.3.0-de/push-my-tabs-werbespot.mp4` is a 24-second local review cut with music, mascot motion and directional transitions. The gallery retains the earlier silent walkthrough. Native Chrome switching is an editorial sequence of previously captured genuine before/after frames; TabLoop uses the existing 1.3.0 UI recording. Continuous native TabLoop/move footage is not claimed. No new browser windows or uploads were needed for this final cut. Editable composition, source notes and checks are retained under ignored `.scratch/brag-ad-2026-10-24-final/`. The bundled music's exact redistribution terms must be established before any public video release.

Composition regression lesson: initialize the root with `window.__timelines ||= {}` instead of replacing the map. Replacing it can erase mounted scene timelines and leave entrances frozen; inspect one settled frame per scene and decoded final MP4 frames after initialization.

The English local edition is `store-assets/penguin/v1.3.0-de/push-my-tabs-ad-en.mp4`, linked beside the German cut in the same gallery. It keeps the same transitions and identical delivered audio stream, with English marketing copy; the original German UI demo is explicitly labelled.
