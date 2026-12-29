import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile, rename } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

const { PLAYWRIGHT_MODULE, CHROME_EXECUTABLE } = process.env;
if (!PLAYWRIGHT_MODULE || !CHROME_EXECUTABLE) throw Error('Set PLAYWRIGHT_MODULE and CHROME_EXECUTABLE.');
const { chromium } = await import(pathToFileURL(PLAYWRIGHT_MODULE));
const output = resolve(process.argv[2] || '.scratch/store-media-penguin');
const extension = resolve('dist/chrome-dev');
const hashes = {};
for (const file of ['app.js', 'app.html', 'styles.css', 'background.js', 'shortcuts.js']) {
  const source = await readFile(`src/${file}`);
  assert.deepEqual(await readFile(`${extension}/${file}`), source, `Rebuild chrome-dev: ${file}`);
  hashes[file] = createHash('sha256').update(source).digest('hex');
}
await mkdir(`${output}/composition/assets/screens`, { recursive: true });
await mkdir(`${output}/composition/assets/recordings`, { recursive: true });
const profile = await mkdtemp(`${tmpdir()}/pmt-penguin-media-`);
let context;
try {
context = await chromium.launchPersistentContext(profile, {
  executablePath: CHROME_EXECUTABLE, headless: true,
  viewport: { width: 400, height: 560 }, deviceScaleFactor: 2,
  recordVideo: { dir: `${output}/composition/assets/recordings`, size: { width: 400, height: 560 } },
  args: [`--disable-extensions-except=${extension}`, `--load-extension=${extension}`],
});
  const worker = context.serviceWorkers()[0] || await context.waitForEvent('serviceworker');
  const base = worker.url().replace(/\/background.js$/, '');
  await worker.evaluate(() => chrome.storage.local.set({ locale: 'de', layoutMode: 'horizontal' }));
  const evidence = {
    manifest: await worker.evaluate(() => chrome.runtime.getManifest().version),
    browser: context.browser().version(), platform: await worker.evaluate(() => chrome.runtime.getPlatformInfo()),
    sourceHashes: hashes, commands: await worker.evaluate(() => chrome.commands.getAll()), views: [],
    scope: 'Unmodified packaged Chrome extension UI in an isolated test profile; UI walkthrough, not native browser-tab action footage.',
  };
  for (const view of ['navigation', 'tabloop', 'layout', 'shortcuts', 'settings']) {
    const page = await context.newPage();
    const video = page.video();
    const captureStart = Date.now();
    await page.goto(`${base}/popup.html`);
    await page.waitForSelector('#mapping-preview .action-row');
    await page.locator(`[data-view="${view}"]`).click();
    if (view === 'layout') await page.locator('[name="layout-mode"][value="auto"]').check();
    await page.mouse.move(399, 559);
    await page.evaluate(async () => {
      document.activeElement?.blur();
      document.querySelector('.workspace').scrollTop = 0;
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    });
    await page.screenshot({ path: `${output}/composition/assets/screens/${view}.png` });
    const trimStart = (Date.now() - captureStart) / 1000;
    const heading = await page.locator('#view-heading').textContent();
    await page.waitForTimeout(900);
    if (view === 'layout') {
      await page.locator('[name="layout-mode"][value="vertical"]').check();
      await page.waitForTimeout(1000);
      await page.locator('[name="layout-mode"][value="horizontal"]').check();
    } else if (view === 'shortcuts') {
      await page.locator('#recent-shortcuts summary').click();
      await page.locator('#recent-shortcuts').scrollIntoViewIfNeeded();
    } else if (view === 'settings') {
      await page.locator('#wrap').click();
      await page.waitForTimeout(1000);
      await page.locator('#wrap').click();
    } else {
      await page.locator(view === 'navigation' ? '#mapping-preview .action-row' : '#recent-actions .action-row').first().hover();
    }
    await page.waitForTimeout(2400);
    evidence.views.push({ view, heading, recordingTrimStart: trimStart, screenshot: `${view}.png` });
    await page.close();
    await rename(await video.path(), `${output}/composition/assets/recordings/${view}.webm`);
  }
  await writeFile(`${output}/evidence.json`, JSON.stringify(evidence, null, 2) + '\n');
  console.log(`Captured five current extension views and UI recordings, v${evidence.manifest}.`);
} finally {
  await context?.close();
  await rm(profile, { recursive: true, force: true });
}
