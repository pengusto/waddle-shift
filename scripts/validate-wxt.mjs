import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const [browser, output] = process.argv.slice(2);
const expected = JSON.parse(await readFile(`manifests/${browser}.json`, "utf8"));
const actual = JSON.parse(await readFile(join(output, "manifest.json"), "utf8"));
// WXT bundles the background into a classic script with no module imports.
delete expected.background.type;
assert.deepEqual(actual, expected, "WXT manifest must preserve the store and command contract");
for (const path of ["app.html", "_locales/en/messages.json", "assets/shift.svg"]) {
  assert.deepEqual(await readFile(join(output, path)), await readFile(join("src", path)), `${path} must retain its installed path`);
}
for (const path of ["popup.html", "options.html"]) {
  const html = await readFile(join(output, path), "utf8");
  const styles = [...html.matchAll(/href="([^"]+\.css)"/g)];
  const css = await Promise.all(styles.map(([, file]) => readFile(join(output, file), "utf8")));
  assert.match(css.join(""), /--waddle-radius/, `${path} must load Waddle UI`);
}
assert.notDeepEqual(await readFile(join(output, "background.js")), await readFile("src/background.js"), "background must be bundled");
console.log(`${browser} WXT output contract passed`);
