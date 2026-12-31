<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/waddle-shift-dark.jpg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/waddle-shift-light.jpg">
  <img src="docs/assets/waddle-shift-light.jpg" alt="Waddle Shift — A penguin directs flying tabs with signal lights" width="100%">
</picture>

English · [Deutsch](docs/readme/README.de.md) · [简体中文](docs/readme/README.zh-CN.md) · [日本語](docs/readme/README.ja.md) · [Español](docs/readme/README.es.md) · [한국어](docs/readme/README.ko.md) · [Português (Brasil)](docs/readme/README.pt-BR.md) · [Français](docs/readme/README.fr.md)

# Waddle Shift

<p align="center"><strong>Switch and move tabs the way they appear.</strong><br>Navigate horizontal or vertical tabs with keyboard shortcuts in Chrome and Firefox.</p>

<p align="center"><a href="https://chromewebstore.google.com/detail/bagfcickffpfkgecknaepmfleikeojik"><strong>Install for Chrome ↗</strong></a> · <a href="https://addons.mozilla.org/firefox/addon/push-my-tabs/"><strong>Install for Firefox ↗</strong></a> · <a href="https://pengusto.github.io/waddle-shift/">Website</a></p>

<p align="center">Chrome 127+ · Firefox 142+ · <a href="#get-started">Get started</a></p>

## Find your flow

For keyboard-first browsing with horizontal or vertical tabs.

Horizontal tabs? Switch left and right. Vertical tabs? Switch up and down.
The adaptive preset maps the four direction commands to your tab layout, so switching and moving tabs stay easy to understand.

![Animated illustration: switch right with horizontal tabs, switch down with vertical tabs, then move the active horizontal tab forward.](docs/assets/penguin/tabs-demo.gif)

[View the static illustration](docs/assets/penguin/tabs-demo-poster.png).

*Function illustration of the adaptive preset, not a screen recording. Direction labels refer to extension commands; assign your preferred keyboard shortcuts in your browser.*

| With horizontal tabs | With vertical tabs |
| :--- | :--- |
| **Left / Right** → switch tabs | **Up / Down** → switch tabs |
| **Up / Down** → move the active tab | **Left / Right** → move the active tab |

## Small actions. Fewer interruptions.

- **Navigate by direction.** Switch tabs or move the active tab with the adaptive preset.
- **TabLoop.** Switch in last-used order, forward or backward. All windows remain the default; choose Current window in the TabLoop view to stay in the window where you started. Open **Choose recent tab** in the extension popup to browse candidates with ↑/↓, select with Enter or dismiss with Escape. Missing titles are shown as numbered choices; no browsing history is saved. Assign the normal cycle shortcut first; quick cycling is optional.
- **Keep quick actions close.** Duplicate, pin, mute, jump to the first or last tab, or move a tab to a new window.
- **Make it yours.** Choose your layout and shortcut assignments. Keep optional commands out of the way until you need them.

<p align="center"><img src="docs/assets/penguin/mascot.png" width="132" alt="A penguin waves while holding a browser tab"></p>

## Get started

1. Install from the Chrome Web Store or Firefox Add-ons using the links above.
2. Open **Navigation** to see the four direction actions and their current assignments. The sidebar also contains **TabLoop**, **Layout**, **Shortcut bindings**, and **Settings**.
3. Open **Shortcut bindings** to edit assignments directly in Firefox or open Chrome’s shortcut editor. Actual bindings use Mac symbols or Windows/Linux labels automatically.
4. Set or adjust your shortcuts in your browser. Start with the adaptive preset; choose a manual layout if automatic detection does not match your setup.

In Chromium, the popup counts the four directions, browser back and forward, and new tab after the current tab. Hover over the count to see missing actions or click it to open the browser shortcut editor. When switching from the store version to a local build, disable the old copy first. Check all seven bindings under Waddle Shift because the two installations have separate IDs.

The popup distinguishes **Natively detected**, **Automatically estimated**, and **Manually set** layouts. Chrome estimates from window geometry; an open side panel can affect the result. Firefox 142+ reads its vertical-tabs setting directly. Zen uses its own tab bar, so its inherited Firefox setting is ignored: confirm the estimated layout or choose a manual layout. Saved confirmations are shown as manually set.

In **Brave**, Automatic keeps exact saved confirmations. When Shift can identify Brave and there is no exact match, choose **Horizontal** or **Vertical** once to set a global layout. If you change Brave’s tab layout, update **Layout → Global mode** in Waddle Shift to match. If Brave hides its identity, Shift uses the standard Chromium estimate.

Use **Test shortcuts** in the full settings page to preview assigned Shift commands for 45 seconds. Keep that tab active. Shortcuts in other tabs and commands handled by the browser or other extensions still work normally. Press Escape to finish early.

In **Layout**, confirmations now default to **All sites with this browser layout**. Confirm horizontal and vertical arrangements as needed; Automatic mode reuses the matching confirmation on other tabs when a command runs or the popup opens. Small measurement changes are allowed, but conflicting nearby confirmations and measurements near the estimation thresholds require confirmation. Larger unknown changes may also require confirmation. This is a conservative geometry estimate, not Chrome's native orientation setting or a live orientation-change event. Existing site/path exceptions stay scoped and take precedence; they are not automatically made global. A new shared confirmation also updates any matching exception for the current site/path so it takes effect immediately.

## Your tabs stay yours

No accounts, analytics, advertising, or remote code. Settings stay in your browser.
Chrome uses temporary `activeTab` access after a shortcut or popup action for local layout profiles. Firefox uses `storage` and `browserSettings` without reading page data.

[Privacy](PRIVACY.md) · [Support](https://github.com/pengusto/waddle-shift/issues) · [Releases](https://github.com/pengusto/waddle-shift/releases) · [Changelog](CHANGELOG.md)

<details>
<summary><strong>Languages, development, testing & release details</strong></summary>

## Current status

Chrome and Firefox release packages share the same tested source. Firefox 142 or newer uses the browser's exact vertical-tabs setting and lets users edit supported command shortcuts directly in the settings page.

The Shift popup shows the current tab position, window number and available group count. Move the current tab one position along its strip or send it to a new window. These direct controls work independently of your keyboard preset and stop at pinned boundaries. The two shortcut rows keep their assigned actions. Expand More actions for the remaining directions and commands. Select the layout indicator in the header to change the tab arrangement.

In Rules, choose Playful or Premium Minimal and System, Light or Dark. Both preferences are stored locally. New installations start with Playful and follow the system color scheme.

In the popup, use the shortcut button in Navigation to jump directly to the direction keys. The equivalent button in TabLoop opens its own bindings. The options page also supports `#direction-shortcuts` and `#recent-shortcuts` links and moves keyboard focus to the selected group.

The popup and full settings page share the same five views. Navigation offers the four direction actions and additional tab/window commands. TabLoop cycles through recently used open tabs without a browsing-history list. Layout manages automatic/manual orientation and saved confirmations. Shortcut bindings contains all commands, presets, and custom mappings. Settings contains language, wrapping, close behavior, and private-window access.

**Shortcut bindings** shows each supported function's actual assignment, whether it is assigned, and a separately labelled recommendation or **No standard recommendation**. The count refreshes when you return from Chrome's shortcut editor. TabLoop bindings appear first and start expanded; directions and the remaining optional actions follow. Recommendations never change bindings merely by being displayed. The curated starting set is the four direction commands, TabLoop forward/reverse (`Option+S` / `Option+Shift+S` on Mac, `Alt+S` / `Alt+Shift+S` elsewhere), and new-tab-after (`Option+T` / `Alt+T`). Fast TabLoop, browser history and other less common actions deliberately have no standard suggestion. Firefox can apply individual suggestions directly; Chrome requires its browser-managed shortcut editor. Recommendations are not a guarantee against another extension, browser, system or website shortcut, and the extension cannot enumerate other extensions' assignments.

## Languages

Chrome and Firefox automatically select the extension language from the browser UI locale. The settings page also offers a manual language override. Waddle Shift includes English, German, Spanish, French, Brazilian Portuguese, Italian, Polish, Turkish, Japanese, Simplified Chinese, Arabic, Russian, Ukrainian, Kurdish (Kurmanji), and Dari Persian. Unsupported browser locales fall back to English.

## Local Chrome test

From the repository root, with Bun 1.4.5, Node.js 22, `zip`, and `unzip` available:

```sh
bun install --frozen-lockfile
./scripts/build-chrome-dev.sh
```

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked** and select `dist/chrome-dev`.
4. Confirm the four direction shortcuts, then assign any optional shortcut you want at `chrome://extensions/shortcuts`.
5. To use the extension in Incognito, open its details and enable **Allow in Incognito**. The popup explains this when the setting is missing. `⌘T` remains Chrome's native new-tab shortcut; use the assigned new-tab command (recommended: `⌥T`) for tab placement.

## Checks

```sh
node tests/layout.test.mjs
node tests/api.test.mjs
node tests/background.test.mjs
node tests/firefox.test.mjs
node tests/i18n.test.mjs
node tests/ui.test.mjs
node tests/ui-flow.test.mjs
node tests/shortcuts.test.mjs
jq empty manifests/chrome.json manifests/firefox.json
```

## Chrome release

Bun 1.4.5, Node.js 22, `zip`, and `unzip` are required. Run `bun install --frozen-lockfile` first. The build runs all checks and creates `dist/waddle-shift-chrome-<version>.zip`:

```sh
./scripts/build-chrome.sh
```

For a permanently loaded development copy, select `dist/chrome-dev` once in
`chrome://extensions` and refresh it after running `./scripts/build-chrome-dev.sh`.

## Firefox release

Firefox 142 or newer, Bun 1.4.5, Node.js 22, `zip`, and `unzip` are required. Run `bun install --frozen-lockfile` first. The build runs pinned Mozilla `web-ext` lint. The Firefox package requests only `storage` and `browserSettings`; it declares that no data is collected or transmitted.

```sh
./scripts/build-firefox.sh
```

## Automated release

Pushing a prepared version tag creates a GitHub release with both ZIPs. To submit to Chrome and Firefox, run **Actions → Create release** on `main`, enter the tag and explicitly select **Submit to Chrome Web Store and Firefox Add-ons**. This option is off by default. Pre-releases always skip stores.

Chrome uses API v2 and short-lived Google tokens; Firefox uses Mozilla's pinned client. Store reviews remain asynchronous. Missing access or rejected submissions stop explicitly. See [release setup and recovery](docs/releasing.md) and the [store media plan](docs/store-media.md).

Tagged releases and their matching Chrome and Firefox archives are available on the [GitHub Releases page](https://github.com/pengusto/waddle-shift/releases).

See [CONTRIBUTING.md](CONTRIBUTING.md) to work on Waddle Shift and [SECURITY.md](SECURITY.md) to report a vulnerability privately.

The extension uses no host permissions, content scripts, accounts, analytics, advertising, or remote code. Chrome's `activeTab` permission temporarily exposes only the current tab after a shortcut or popup action, allowing local geometry profiles for its origin or exact path. Firefox does not request that permission or read page data.

</details>

## Support development

If Waddle Shift makes browsing easier for you, you can [support my open-source work](https://github.com/sponsors/pengusto). Your support helps me maintain the extension, test browser compatibility, and improve documentation.

## Brand assets

[Logo kit and usage guide](docs/branding/README.md): SVG logos, app icons, favicons, and the purple Push P identity.

## License

[MIT](LICENSE). See [asset provenance](docs/assets/README.md) for the README illustrations.
