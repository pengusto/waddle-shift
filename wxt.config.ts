import { defineConfig } from "wxt";
import chromeManifest from "./manifests/chrome.json";
import firefoxManifest from "./manifests/firefox.json";
import { cpSync } from "node:fs";
import { resolve } from "node:path";

export default defineConfig({
  hooks: {
    "build:manifestGenerated": (wxt, manifest) => {
      const source = wxt.config.browser === "firefox" ? firefoxManifest : chromeManifest;
      manifest.action = source.action;
      manifest.options_ui = source.options_ui;
    },
    "build:done": (wxt) => {
      // Only runtime lookups use stable paths. WXT bundles all code and CSS.
      for (const file of ["app.html", "_locales", "assets"]) {
        cpSync(resolve("src", file), resolve(wxt.config.outDir, file), { recursive: true });
      }
    },
  },
  manifest: ({ browser }) => {
    const { background, manifest_version, ...manifest } = browser === "firefox" ? firefoxManifest : chromeManifest;
    return manifest;
  },
});
