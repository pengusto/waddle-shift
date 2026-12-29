import { mkdir, copyFile, readFile, writeFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const destination = resolve(process.argv[2] || '.scratch/store-media-penguin');
const composition = `${destination}/composition`;
const { PLAYWRIGHT_MODULE, CHROME_EXECUTABLE } = process.env;
if (!PLAYWRIGHT_MODULE || !CHROME_EXECUTABLE) throw Error('Set PLAYWRIGHT_MODULE and CHROME_EXECUTABLE.');
const { chromium } = await import(pathToFileURL(PLAYWRIGHT_MODULE));
const evidence = JSON.parse(await readFile(`${destination}/evidence.json`));
const cards = [
  { view: 'navigation', title: 'Deine Tabs.\nDeine Richtung.', description: 'Wechseln und verschieben.\nMit vier Richtungstasten.', tag: '01 / NAVIGATION', foot: 'Horizontal oder vertikal', detail: 'Die Zuordnung folgt deiner Anordnung.' },
  { view: 'tabloop', title: 'Zurück im\nGedankenfluss.', description: 'Mit TabLoop durch zuletzt\nverwendete offene Tabs wechseln.', tag: '02 / TABLOOP', foot: 'Normal · Rückwärts · Schnell', detail: 'Zuletzt genutzte Tabs bleiben erreichbar.' },
  { view: 'layout', title: 'So angeordnet,\nwie du arbeitest.', description: 'Automatisch einschätzen oder\ndie Anordnung selbst festlegen.', tag: '03 / ANORDNUNG', foot: 'Automatisch oder manuell', detail: 'Chrome schätzt. Du kannst bestätigen.' },
  { view: 'shortcuts', title: 'Deine Tasten.\nDein Rhythmus.', description: 'Belegungen im Blick.\nIm Browser individuell ändern.', tag: '04 / TASTENBELEGUNG', foot: 'Mac · Windows · Linux', detail: 'Aufnahme: Chrome auf macOS.' },
  { view: 'settings', title: 'Passt sich\ndir an.', description: 'Sprache und Tab-Verhalten wählen.\nEinstellungen bleiben lokal.', tag: '05 / EINSTELLUNGEN', foot: 'Ohne Konto. Ohne Analytics.', detail: 'Deine Einstellungen. In deinem Browser.' },
];
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const lines = value => escape(value).replaceAll('\n', '<br>');
await mkdir(`${composition}/compositions`, { recursive: true });
await mkdir(`${destination}/images`, { recursive: true });
try { await access(`${composition}/assets/gsap.min.js`); }
catch {
  const response = await fetch('https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js');
  if (!response.ok) throw Error(`GSAP download failed: ${response.status}`);
  await writeFile(`${composition}/assets/gsap.min.js`, Buffer.from(await response.arrayBuffer()));
}
await copyFile('docs/assets/penguin/mascot.png', `${composition}/assets/penguin.png`);
await copyFile('src/assets/icons/icon-128.png', `${composition}/assets/logo.png`);
for (const card of cards) {
  const timing = evidence.views.find(view => view.view === card.view);
  // Playwright records CSS pixels, independently of screenshot DPR. Normalize
  // the actual viewport, not a larger recording canvas with empty padding.
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(timing.recordingTrimStart), '-i', `${composition}/assets/recordings/${card.view}.webm`, '-t', '4', '-vf', 'crop=400:560:0:0,scale=800:1120:flags=lanczos,fps=30,tpad=stop_mode=clone:stop_duration=1', '-c:v', 'libx264', '-crf', '17', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', `${composition}/assets/recordings/${card.view}.mp4`]);
  const html = `<!doctype html><html lang="de"><meta charset="utf-8"><title>${escape(card.tag)}</title><style>
*{box-sizing:border-box}html,body{margin:0;width:1280px;height:800px;overflow:hidden}body{font-family:Arial,sans-serif;color:#f4f2fa;background:#14131b}.accent{position:absolute;left:0;top:0;height:8px;width:1280px;background:#a394ff}.brand{position:absolute;left:62px;top:44px;font-size:25px;font-weight:700;display:flex;align-items:center;gap:12px}.brand img{width:38px;height:38px}.number{position:absolute;left:62px;top:124px;color:#b9aaff;letter-spacing:2px;font-size:17px;font-weight:700}.copy{position:absolute;left:62px;top:168px;width:670px}h1{font-size:67px;line-height:1.06;letter-spacing:-2.6px;margin:0 0 24px;font-weight:750}p{font-size:25px;line-height:1.48;color:#c8c3d7;margin:0}.penguin{position:absolute;left:54px;bottom:75px;width:285px;height:265px;object-fit:contain}.note{position:absolute;left:350px;bottom:135px;width:350px;border-left:3px solid #a394ff;padding:4px 0 4px 23px}.note strong{display:block;font-size:22px;line-height:1.35;margin-bottom:12px}.note span{color:#b4b0c4;display:block;font-size:18px;line-height:1.4}.screen{position:absolute;left:767px;top:64px;width:450px;height:630px;overflow:hidden;border:1px solid #75688d;border-radius:18px;box-shadow:13px 13px 0 #302946}.screen img{width:448px;height:628px;object-fit:fill;display:block}.screen-label{position:absolute;left:767px;top:720px;font-size:16px;color:#b4b0c4}.footer{position:absolute;left:62px;bottom:27px;font-size:15px;color:#b4b0c4;letter-spacing:.5px}
</style><div class="accent"></div><div class="brand"><img src="../composition/assets/logo.png" alt="">Push My Tabs</div><div class="number">${card.tag}</div><section class="copy"><h1>${lines(card.title)}</h1><p>${lines(card.description)}</p></section><img class="penguin" src="../composition/assets/penguin.png" alt="Pinguin mit Richtungspfeil"><div class="note"><strong>${escape(card.foot)}</strong><span>${escape(card.detail)}</span></div><div class="screen"><img src="../composition/assets/screens/${card.view}.png" alt="Aktuelle Erweiterungsoberfläche: ${card.view}"></div><div class="screen-label">Originalaufnahme · Chrome auf macOS</div><div class="footer">CHROME + FIREFOX · VERSION ${evidence.manifest}</div></html>`;
  await writeFile(`${destination}/images/${card.view}.html`, html);
}
const browser = await chromium.launch({ executablePath: CHROME_EXECUTABLE, headless: true });
const issues = [];
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  for (const card of cards) {
    await page.goto(pathToFileURL(`${destination}/images/${card.view}.html`).href);
    await page.evaluate(async () => { await Promise.all([...document.images].map(img => img.decode())); await document.fonts.ready; });
    const audit = await page.evaluate(() => {
      const boxes = [...document.querySelectorAll('h1,p,.note,.brand,.screen,.screen-label,.footer,.number')].map(e => ({ name: e.tagName + '.' + e.className, ...e.getBoundingClientRect().toJSON() }));
      return { boxes, brokenImages: [...document.images].filter(i => !i.naturalWidth).length, overflow: boxes.filter(b => b.left < 0 || b.right > 1280 || b.top < 0 || b.bottom > 800) };
    });
    if (audit.brokenImages || audit.overflow.length) throw Error(`Invalid image layout: ${card.view}`);
    issues.push({ view: card.view, ...audit });
    await page.screenshot({ path: `${destination}/images/${card.view}.png` });
  }
} finally { await browser.close(); }
await writeFile(`${destination}/image-layout-check.json`, JSON.stringify(issues, null, 2));
const css = `*{box-sizing:border-box}#root{position:absolute;inset:0;font-family:Arial,sans-serif;color:#f4f2fa;background:#14131b}.scene-inner{position:absolute;inset:0}.eyebrow{position:absolute;left:140px;top:130px;font-size:30px;letter-spacing:4px;color:#b9aaff;font-weight:700}.title{position:absolute;left:140px;top:220px;font-size:99px;font-weight:700;line-height:1.05;letter-spacing:-4px;width:940px;margin:0}.description{position:absolute;left:140px;top:470px;width:920px;font-size:38px;line-height:1.5;color:#c8c3d7;margin:0}.mascot{position:absolute;left:140px;top:665px;width:300px;height:280px;object-fit:contain}.note{position:absolute;left:480px;top:770px;width:570px;font-size:31px;line-height:1.4;color:#c8c3d7}.product{position:absolute;left:1150px;top:80px;width:640px;height:896px;object-fit:fill;border-radius:22px;border:1px solid #75688d;box-shadow:15px 15px 0 #302946}.foot{position:absolute;left:140px;top:985px;font-size:28px;color:#b4b0c4;margin:0}.intro-mascot{position:absolute;left:1150px;top:260px;width:640px;height:600px;object-fit:contain}.intro-logo{position:absolute;left:140px;top:145px;width:100px;height:100px}.intro-title{position:absolute;left:140px;top:325px;font-size:120px;font-weight:700;line-height:1.05;letter-spacing:-5px;margin:0}.intro-sub{position:absolute;left:145px;top:665px;font-size:43px;line-height:1.4;color:#c8c3d7}.intro-label{position:absolute;left:145px;top:900px;font-size:30px;color:#b9aaff}.end-logo{position:absolute;left:140px;top:240px;width:100px;height:100px}.end-title{position:absolute;left:140px;top:395px;font-size:110px;margin:0;letter-spacing:-4px}.end-sub{position:absolute;left:145px;top:565px;font-size:43px;color:#c8c3d7}.end-url{position:absolute;left:145px;top:720px;font-size:38px;color:#b9aaff}`;
const scenes = [{id:'intro', start:0, duration:3}, ...cards.map((c,i)=>({id:c.view,start:3+i*4,duration:4})), {id:'outro',start:23,duration:3}];
for (const scene of scenes) {
  let content;
  if (scene.id === 'intro') content = `<img class="intro-logo" src="assets/logo.png" alt="Push P"><h1 class="intro-title">Deine Tabs.<br>Im Fluss.</h1><p class="intro-sub">Push My Tabs</p><p class="intro-label">CHROME + FIREFOX</p><img class="intro-mascot" src="assets/penguin.png" alt="Pinguin">`;
  else if (scene.id === 'outro') content = `<img class="end-logo" src="assets/logo.png" alt="Push P"><h1 class="end-title">Push My Tabs</h1><p class="end-sub">Für Chrome und Firefox.</p><p class="end-url">pengusto.github.io/push-my-tabs</p><img class="intro-mascot" src="assets/penguin.png" alt="Pinguin">`;
  else {
    const c = cards.find(c => c.view === scene.id);
    content = `<div class="eyebrow">${c.tag}</div><h1 class="title">${lines(c.title)}</h1><p class="description">${lines(c.description)}</p><img class="mascot" src="assets/penguin.png" alt="Pinguin"><p class="note">${escape(c.foot)}</p><video id="${c.view}-video" class="product" src="assets/recordings/${c.view}.mp4" muted playsinline></video><p class="foot">Originalaufnahme der Oberfläche · Chrome auf macOS · v${evidence.manifest}</p>`;
  }
  // A video is timed alone; its graphics wrapper does not time the media twice.
  await writeFile(`${composition}/compositions/${scene.id}.html`, `<template><style>${css}</style><div id="root" data-composition-id="${scene.id}" data-width="1920" data-height="1080"><div id="${scene.id}-graphics" class="scene-inner clip" data-start="0" data-duration="${scene.duration}" data-track-index="1" data-hold><div id="${scene.id}-content">${content.replace(/<video[^>]*><\/video>/, '')}</div></div>${content.match(/<video[^>]*><\/video>/)?.[0].replace('class="product"', `class="product clip" data-start="0" data-duration="4" data-track-index="2"`) || ''}</div><script>const tl=gsap.timeline({paused:true});tl.fromTo('#${scene.id}-content',{opacity:.55},{opacity:1,duration:.35,ease:'power2.out'},0);window.__timelines['${scene.id}']=tl;</script></template>`);
}
await writeFile(`${composition}/index.html`, `<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=1920,height=1080"><title>Push My Tabs – Produktvideo</title><script src="assets/gsap.min.js"></script><style>html,body{margin:0;width:1920px;height:1080px;background:#14131b;overflow:hidden}.clip{position:absolute;inset:0}${css}</style><body><div id="root" data-composition-id="main" data-start="0" data-duration="26" data-width="1920" data-height="1080">${scenes.map(s=>`<div id="${s.id}" class="clip" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${s.start}" data-duration="${s.duration}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080" data-beat></div>`).join('')}</div><script>window.__timelines=window.__timelines||{};window.__timelines.main=gsap.timeline({paused:true});</script></body></html>`);
await writeFile(`${composition}/package.json`, JSON.stringify({name:'push-my-tabs-penguin-film',private:true,type:'module',scripts:{check:'npx --yes hyperframes@0.8.191 check',render:'npx --yes hyperframes@0.8.191 render --quality delivery --output ../push-my-tabs.mp4'}},null,2));
await writeFile(`${composition}/hyperframes.json`, JSON.stringify({paths:{blocks:'compositions',assets:'assets'},media:{autoProxy:true}},null,2));
await writeFile(`${composition}/SPEC.md`, `26-second, 1920×1080, 30 fps UI walkthrough. Five current packaged Chrome ${evidence.manifest} views; German text, native macOS bindings. Existing Push P and purple palette; approved penguin mascot. No invented UI or native-tab footage claims. Sound: intentionally silent for muted storefront playback; every benefit is readable on screen. Intro 0–3; Navigation 3–7; TabLoop 7–11; Layout 11–15; shortcuts 15–19; settings 19–23; destination 23–26. No store or video-host upload. Keep prior artwork and other video projects intact.\n`);
await writeFile(`${destination}/gallery.html`, `<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Push My Tabs – Store-Medien</title><style>*{box-sizing:border-box}body{margin:0;background:#14131b;color:#f4f2fa;font:18px/1.5 Arial;padding:32px;max-width:1500px;margin:auto}h1{font-size:clamp(30px,5vw,54px)}p{color:#c8c3d7}video{width:100%;max-height:78vh;background:#14131b;border-radius:16px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,500px),1fr));gap:24px}img{width:100%;border-radius:12px}a{color:#b9aaff}figure{margin:0}figcaption{padding:12px 0 30px}h2{margin-top:48px}</style><h1>Push My Tabs · Store-Medien</h1><p>Aktuelle Oberfläche v${evidence.manifest} · echter Chrome-Testbuild auf macOS · bestehendes Logo + Pinguin.<br>Lokale Vorschau. Keine Store-Uploads.</p><video controls preload="metadata" poster="poster.png" src="push-my-tabs.mp4"></video><p>26 Sekunden · 1920 × 1080 · 30 fps · ohne Ton für stumme Vorschau. <a href="push-my-tabs.mp4" download>MP4 herunterladen</a></p><h2>Die fünf Store-Bilder · 1280 × 800</h2><div class="grid">${cards.map(c=>`<figure><a href="images/${c.view}.png"><img src="images/${c.view}.png" alt="${escape(c.title)}"></a><figcaption>${escape(c.tag)} · <a href="images/${c.view}.png" download>PNG herunterladen</a></figcaption></figure>`).join('')}</div><p>Die UI wurde nicht generiert oder übermalt. Anordnung und Einstellungen im Clip werden in der echten Erweiterung bedient. Der Pinguin ist eine Illustration. Chrome-Aufnahmen sind kein Nachweis für Firefox oder native Browser-Tab-Aktionen.</p></html>`);
console.log(`Built five images, editable video composition and review gallery: ${destination}`);
