// The file list in js/parts.js is shared by the page ("Check for updates") and the service worker (the
// offline copy), but the page itself loads files from its own <link> and <script> tags. These checks keep
// the two in step, so a new style or script file is never missing from the offline copy.
// Also the size budget: what a first visit downloads.
import { firstDownload, mb } from "./tools/download-size.mjs";
import { test, expect } from "@playwright/test";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { siteParts } from "./helpers.mjs";
import { IDS, VERSION_IDS } from "./content-files.mjs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const parts = siteParts();

test("index.html loads the styles listed in js/parts.js, in the same order", () => {
  const links = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map((m) => m[1]);
  expect(links).toEqual(parts.css);
});

test("index.html loads the scripts listed in js/parts.js, in the same order", () => {
  const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);
  expect(scripts).toEqual(parts.scripts);
  const modules = [...html.matchAll(/<script type="module" src="([^"]+)"><\/script>/g)].map((m) => m[1]);
  expect(modules).toEqual(["js/main.js"]);
  const preload = [...html.matchAll(/<link rel="modulepreload" href="([^"]+)">/g)].map((m) => m[1]);
  expect(preload, "modulepreload links").toEqual(parts.modules);
});

test("js/parts.js lists every part of the site script, and main.js imports each one", () => {
  const files = ["core", "text", "features", "print", "store", "strings"].flatMap((d) =>
    readdirSync(new URL(`../js/${d}/`, import.meta.url))
      .filter((f) => f.endsWith(".js"))
      .map((f) => `js/${d}/${f}`),
  );
  expect([...parts.modules].sort()).toEqual(["js/main.js", ...files].sort());
  const main = readFileSync(new URL("../js/main.js", import.meta.url), "utf8");
  const imported = [...main.matchAll(/from "\.\/([^"]+)"/g)].map((m) => "js/" + m[1]);
  // every part with start-up work is imported by main.js (the others are imported by the parts that use them)
  for (const f of imported) expect(parts.modules).toContain(f);
});

test("every file in js/parts.js exists", () => {
  const missing = [...parts.css, ...parts.scripts, ...parts.modules, ...parts.content, ...parts.fonts, ...parts.images].filter(
    (f) => !existsSync(new URL("../" + f, import.meta.url)),
  );
  expect(missing).toEqual([]);
});

test("js/parts.js lists the texts in content/library.json, so every text is kept for offline use", () => {
  // the routine (content/routines.json) is kept too: the Today card shows it offline; and the festival rules
  // (content/festivals.json) and the holidays (content/holidays.json), which the Vedic calendar uses offline; and the
  // list of the Library's PDFs (content/pdfs.json), not the PDFs themselves (each is kept once opened)
  expect(parts.content).toEqual([
    "content/library.json",
    "content/timing.json",
    "content/wiki.json",
    "content/credits.json",
    "content/routines.json",
    "content/festivals.json",
    "content/holidays.json",
    "content/pdfs.json",
    ...IDS.concat(VERSION_IDS).map((id) => "content/texts/" + id + ".txt"),
  ]);
  for (const f of parts.content) expect(parts.all).toContain(f);
});

test("js/parts.js keeps every picture the page shows, at every time of day, for offline use", () => {
  // the pictures and icons named in index.html (link previews' https addresses aside)
  const named = [...html.matchAll(/(?:src|href|data-src)="([^":]+\.(?:png|webp))"/g)].map((m) => m[1]);
  expect(named.length).toBeGreaterThan(3);
  for (const f of named) expect(parts.images).toContain(f);
  for (const t of ["sunrise", "midday", "sunset"]) {
    expect(parts.images).toContain(`picture-${t}-360.webp`);
    expect(parts.images).toContain(`picture-${t}.webp`);
  }
  // the manifest's app icons exist (the installed icon is the sunrise picture)
  const manifest = JSON.parse(readFileSync(new URL("../manifest.json", import.meta.url), "utf8"));
  for (const i of manifest.icons) expect(existsSync(new URL("../" + i.src, import.meta.url)), i.src).toBe(true);
});

// What a first visit downloads, compressed as a server sends it (gzip, file by file). Each limit is a little above the
// size when it was set, so the site can't grow by much unnoticed: when a change needs more, raise the limit in the same
// change and say why. (Set 2026-10-29: scripts 247 KB, styles 63 KB, index.html 27 KB. Scripts raised 2026-10-30
// to 275 KB for js/strings/kn.js, the Kannada menus: 265 KB then; to 295 KB for te.js and gu.js, the Telugu and
// Gujarati menus: 284 KB then; to 305 KB for js/core/fest-icons.js, a drawing for every festival: 296 KB then; on
// 2026-10-31 to 315 KB for the Print pop-up's hints and page count in five languages, js/print/pages.js: 306.6 KB
// then. Styles raised 2026-10-30 to 70 KB for the drawings' colours in each theme, css/12-calendar.css: 66.5 KB then.)
test("the scripts, styles and page stay within their size budget", () => {
  const parts = siteParts();
  const gz = (files) => files.reduce((n, f) => n + gzipSync(readFileSync(new URL("../" + f, import.meta.url))).length, 0);
  // (320 KB since 2026-11-02: the ready-made routines, the welcome card and the print Routine list; 330 KB since
  // 2026-11-05: the chanting model's arithmetic and the Listen lab; 336 KB since 2026-11-06: Listen in place of the lab,
  // js/core/follow.js and Listen's words in five languages: 333 KB then; 338 KB since 2026-11-07: js/core/align.js,
  // the sound lined up with the text: 336.4 KB then; 340 KB since 2026-11-09: Listen stopping by itself in five
  // languages, quicker after a jump, and on the GPU where there is one: 338.5 KB then; 341 KB since 2026-11-09: a
  // session in the page's own order, numbered by the session, and Coming up folded on phones: 340.1 KB then; 345 KB
  // since 2026-11-10: the JSDoc types the type checks need, in every script: 341.3 KB then; 347 KB since 2026-11-10:
  // Home's place hint and "Your routine" in five languages: 345.7 KB then; 348 KB since 2026-11-10: Listen started on
  // Home opening the session, and room for its panel at the page's end: 347.3 KB then; 350 KB since 2026-11-11: the
  // Library's Book order | A–Z in five languages, about 1.6 KB, 349.6 KB with it on a Mac; 351 KB since 2026-11-11: a
  // text's recordings on YouTube under its credit, 350.15 KB with them on a Mac; 352 KB since 2026-11-11: Follow
  // following the dhrupad and showing it after every stanza, and its Spotlight, 351.4 KB then; 353 KB since 2026-11-11:
  // Follow's pill, its wave following the microphone, 352.1 KB then; 365 KB since 2026-11-14: Go to, each long text's
  // outline from its own headings, parts and verses (js/text/outline.js) and the title saying where the reading is
  // (js/features/where.js), its words in five languages, 364.1 KB with them on a Mac; 366 KB since 2026-11-14: the
  // tucked bars' pill saying where the reading is and opening Go to, 365.05 KB with it on a Mac; 377 KB since
  // 2026-11-15: how long a text or a session takes, js/core/timing.js and js/features/routine-time.js (6 KB with their
  // notes), the Settings row and the times in five languages, 376 KB with them on a Mac; 380 KB since 2026-11-15: Wikipedia links
  // in every language, js/core/wiki.js and Wikipedia's names in five languages, 379.85 KB then; 384 KB since 2026-11-15:
  // the credits written from content/credits.json, and the site's words around a text in each language's own words, in
  // five languages, 383.4 KB then; 388 KB since 2026-11-15: a text sung in more than one way, js/features/versions.js
  // and the switch under its heading, 387.2 KB with it on a Mac; 389 KB since 2026-11-15: the dhrupad's label in two parts
  // in five languages (one line where both languages show) and the Library's count of texts, 388.15 KB then; 391 KB since 2026-11-15: a
  // keyboard's / and ← →, and on computers Home, Library, Reading and Follow moved into the top bar, 390.1 KB then; 397 KB
  // since 2026-11-18: the printout as a book, its cover, contents with each text's time and closing page, the ornaments,
  // and their words in five languages, js/print/write.js, 395.65 KB with them on a Mac; 399 KB since 2026-11-18: Check for
  // updates waiting for the new version and saying why one could not be saved, in five languages, 397.2 KB then; 406 KB
  // since 2026-11-19: the install page, js/core/install-kind.js and js/features/install-page.js, and its steps for each
  // browser in five languages, 404.7 KB then; 407 KB since 2026-11-19: the label beside the install arrow, 406.13 KB then;
  // 411 KB since 2026-11-19: the launch animation, js/features/launch.js and the splash's part, 409.3 KB then; 414 KB
  // since 2026-11-19: the launch animation played again from the top bar's picture, in five languages, 412.6 KB then; 421 KB
  // since 2026-11-20: fast mode's report, js/core/gpu-report.js and js/features/fast-mode-report.js, and About's row in
  // five languages, 419.2 KB then; since 2026-11-20 too: Follow's report, js/core/follow-report.js and
  // js/features/follow-report.js, and the About tab, 427.5 KB then; 429.5 KB since 2026-11-20: Terms of use,
  // js/features/terms.js, in five languages, 428.5 KB then; 444 KB since 2026-11-20: Follow's model in a part of its own,
  // js/features/follow-model.js and About's Keep on this phone and Free memory, js/features/follow-model-rows.js, every
  // wait given a limit, js/core/net.js, and their words in five languages, 442.3 KB then; 451 KB since 2026-11-21:
  // About's Check Follow on this phone, js/features/follow-check.js, in five languages, 450 KB then; 454 KB since
  // 2026-11-21: the welcome as two steps, the first reading language and the routines' times, in five languages, 452.2 KB
  // then; 458 KB since 2026-11-24: who sings, js/features/who-sings.js, the switch and the turns' words in five
  // languages, 456.3 KB then; 459 KB since 2026-11-24: Follow finding an aarti's opening dhrupad in the copy it shows,
  // 458.05 KB then; 462 KB since 2026-11-26: the welcome's two full-screen steps and the splash, and the Listen card at
  // the top of a text with a recording, its word in five languages, 459.89 KB then on a Mac; 471 KB since 2026-11-26: Play
  // mode, a recording played here, js/features/play.js, js/features/youtube.js and js/core/play-queue.js, and its words
  // in five languages, 469.8 KB then; 472.5 KB since 2026-11-27: Play in the app as a setting, off unless turned on, its
  // words in five languages, and pinch keeping a letter rather than a space, 471.35 KB then; 476 KB since 2026-12-09: a
  // bhajan printed each line once, js/text/printed-once.js then, as in Sankathara Chaturthi, 474.73 KB then on a Mac; 477 KB
  // since 2026-12-11: the printout as the printed book, the dhrupad's opening words after each verse, 476.09 KB then)
  expect(gz([...parts.scripts, ...parts.modules]), "scripts, gzip bytes").toBeLessThanOrEqual(477_000);
  // (71 KB since 2026-11-02: every size of the menus and labels named, from one scale in css/01-theme.css; 72 KB since
  // 2026-11-05: layout: lines, a Vedic chant line by line on screen and paper; 73 KB since 2026-11-06: Listen's button,
  // panel and marked line, 72.03 KB then; 73.5 KB since 2026-11-11: the Library's Book order | A–Z, 73.3 KB with it on a
  // Mac, where Node's gzip gives a little more than GitHub's; 74 KB since 2026-11-11: Traditional's English face at
  // each weight and its bold lines in Noto Serif Devanagari, 73.75 KB with them on a Mac; 75 KB since 2026-11-11: the
  // symbols' face and the chosen script's at the head of every font list, 74.55 KB with them on a Mac; 76 KB since
  // 2026-11-12: the month on a phone, a drawing alone in a day and the names in the list under it, 75.67 KB then; 78 KB since
  // 2026-11-13: the bars as floating pills, css/16-floating-bars.css, 77.8 KB then; 79 KB since 2026-11-13: a
  // routine's rows on a phone, the title on a line of its own, and the hint under Nothing found, 78.25 KB then; 80 KB since
  // 2026-11-14: Go to, the top bar's title saying where and its sheet, 79.6 KB with them on a Mac; 81 KB since 2026-11-14:
  // the tucked bars' pill, Go to's card from the top and its title in the middle of a tablet's bar, 80.5 KB then; 82 KB
  // since 2026-11-15: how long texts take, on Home, in the Library, the builder's weekday bars, the time left in the
  // title and Settings → Chanting pace, 81.7 KB with them on a Mac; 82.5 KB since 2026-11-15: the switch between a
  // text's versions under its heading, 82.15 KB with it on a Mac; 83 KB since 2026-11-15: Settings: the text behind
  // the top pill covered while a page is open, About under both columns, the preview centred, a sideways phone's rows on
  // one line and the fade under Back, 82.77 KB with them on a Mac; 85.5 KB since 2026-11-15: the phone and iPad review's
  // nine screens: the bottom bar's words, a sideways phone's Library, calendar and Home, the builder's rows, the
  // Library's count and order in one row, the centred two-language title, 85 KB with them on a Mac; 86.5 KB since 2026-11-15: a computer's top
  // bar holding Home, Library, Reading and Follow and the search box's stand-in, Prev and Next at the text's sides, 86.1 KB
  // then; 89.5 KB since 2026-11-18: the printout as a book, css/15-print.css: its ornaments, headings, cover and closing
  // page, the English in EB Garamond, and the print pop-up's Cover switch, 88.71 KB with them on a Mac; 90.5 KB since
  // 2026-11-19: the install page, its steps and the arrow at the browser's button, 89.8 KB then; 92 KB since 2026-11-19:
  // the launch animation, 91.3 KB then; 92.5 KB since 2026-11-20: About's fast mode report row, 92.2 KB then; 93.5 KB since 2026-11-20:
  // About's Keep on this phone switch, Using memory now and the pop-up that asks first, 92.9 KB then; 94.5 KB since
  // 2026-11-21: the welcome as two full-screen steps, 94.1 KB then; 96 KB since 2026-11-24: who sings, the switch under
  // the heading and the group view's turns on phone, tablet and side by side, and their printout, 95.8 KB with them on a
  // Mac, 96.25 KB on GitHub's: 96.5 KB; 98 KB since 2026-11-24 too: the pill shown while the page scrolls as the singing
  // choices, the Reading sheet's rows and one row of icons under the heading, 97.07 KB then on a Mac;
  // 99 KB since 2026-11-26: the Listen card at the top of a text with a recording, 98.03 KB then on GitHub's; 99.5 KB
  // since 2026-12-11: Solo leaving the chorus's lines out again except in a text with "solo: every-line", 99.02 KB
  // then on a Mac; 100.5 KB since 2026-12-11: the printout as the printed book, its dhrupad box, cue and page numerals,
  // 99.81 KB then)
  expect(gz(parts.css), "styles, gzip bytes").toBeLessThanOrEqual(100_500);
  // (31 KB since 2026-11-09: About's Listen line with its chip icon and badge, and Help saying where it runs: 29.96 KB
  // then; 31.5 KB since 2026-11-12: Print in the Share menu on a phone beside its button in the top bar, and Help
  // saying so: 31.06 KB then; 32 KB since 2026-11-14: Go to's button and sheet, and Help on it: 31.56 KB then; 33 KB since
  // 2026-11-15: Settings → Chanting pace, the builder's weekday line, and Help on how long things take: 32.47 KB then; 33.5 KB
  // since 2026-11-15: the computer's top bar (#bar-nav, #bar-find) and Help on it and on the keys, 32.92 KB then on a Mac,
  // about 33 KB on GitHub's runners, whose gzip gives a little more; 34 KB since 2026-11-19: Help on the launch
  // animation, its replay and the download size, 33.69 KB then; 34.5 KB since 2026-11-20: About's fast mode report row
  // and Help on it, 34.16 KB then; 35 KB since 2026-11-20: the About tab, How Follow went, and the copyright line,
  // 34.54 KB then; 35.5 KB since 2026-11-20: the maker's line with Contact and Terms of use, and the Terms dialog,
  // 35.05 KB then; 36 KB since 2026-11-20: About's Keep on this phone and Using memory now rows, and the pop-up that asks
  // first, 35.59 KB then; 36.5 KB since 2026-11-21: the welcome's two steps and Help on them, 36.2 KB then; 37.5 KB since
  // 2026-11-24: who sings, the pill's singing choices with their drawings and the Reading sheet's rows, 36.65 KB then;
  // 38 KB since 2026-12-13: Help brought up to date, recordings, who sings and the printout, 37.7 KB then)
  expect(gz(["index.html"]), "index.html, gzip bytes").toBeLessThanOrEqual(38_000);
});

// The Content-Security-Policy in _headers (Cloudflare Pages sends it; tests/serve.mjs too, so every test runs under it):
// files from this site only, and never an inline script; WebAssembly may be compiled, for the chanting model
// (vendor/onnxruntime/, CLAUDE.md), and beside 'self' only YouTube's player for Play mode (Satish, 2026-11-26:
// js/features/youtube.js), its script from www.youtube.com and the player on youtube-nocookie.com, and Cloudflare Web
// Analytics, which counts visits (2026-12-26)
test("every file carries the Content-Security-Policy: this site only, no inline scripts", async ({ request }) => {
  for (const path of ["./", "sw.js", "js/main.js"]) {
    const csp = (await request.get(path)).headers()["content-security-policy"] || "";
    expect(csp, path).toContain("default-src 'self'");
    expect(csp, path).toMatch(/script-src 'self' 'wasm-unsafe-eval' https:\/\/www\.youtube\.com https:\/\/static\.cloudflareinsights\.com(;|$)/);
    expect(csp, path).toMatch(/connect-src 'self' https:\/\/cloudflareinsights\.com(;|$)/);
    expect(csp, path).toMatch(/frame-src 'self' blob: https:\/\/www\.youtube-nocookie\.com(;|$)/);
  }
});

// Type checks (npm run types) cover only the files that start with "// @ts-check" (tests/tsconfig.json). Every script
// has it now; a new file starts with it too (CLAUDE.md). The list of files waiting for it stays empty.
const UNCHECKED = [];

test("every script is type-checked", () => {
  const all = readdirSync(new URL("../js/", import.meta.url), { recursive: true })
    .map(String)
    .filter((f) => f.endsWith(".js"))
    .map((f) => "js/" + f.split("\\").join("/"));
  const unchecked = all.filter((f) => !readFileSync(new URL("../" + f, import.meta.url), "utf8").startsWith("// @ts-check")).sort();
  expect(unchecked, "files without // @ts-check on their first line").toEqual(UNCHECKED);
});

// The layers (js/README.md): core, text and store are the ground the features stand on, so they never import a feature
// or the printout; a feature that needs to know is told through a page event ("nitya-fold"). The parts that only
// start things up or show things are features.
test("core, text and store import no feature", () => {
  const low = readdirSync(new URL("../js/", import.meta.url), { recursive: true })
    .map((f) => String(f).split("\\").join("/"))
    .filter((f) => /^(core|text|store)\/.*\.js$/.test(f));
  const up = low.flatMap((f) =>
    [...readFileSync(new URL("../js/" + f, import.meta.url), "utf8").matchAll(/^import [^;]*? from "([^"]+)";/gms)]
      .map((m) => m[1])
      .filter((m) => /\/(features|print)\//.test(m))
      .map((m) => f + " → " + m),
  );
  expect(up).toEqual([]);
});

// Every script, style file and test suite is described in its README (2026-11-11: a test suite had gone undescribed),
// so a new file comes with its line there (CLAUDE.md: "When a part or a file changes, update js/README.md or
// css/README.md in the same change")
test("every script, style file and test suite is named in its README", () => {
  const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
  // (the test suites sit at the top of tests/, which the test runner also writes into while it runs: no deeper there)
  const list = (dir, re) =>
    readdirSync(new URL("../" + dir, import.meta.url), { recursive: dir !== "tests/" })
      .map(String)
      .filter((f) => re.test(f));
  const missing = (doc, dir, re) => list(dir, re).filter((f) => !read(doc).includes(f.replace(/\\/g, "/")));
  expect(missing("js/README.md", "js/", /^(?!strings\/).*\.js$/), "js/README.md").toEqual([]);
  expect(missing("css/README.md", "css/", /\.css$/), "css/README.md").toEqual([]);
  expect(missing("tests/README.md", "tests/", /^[^/]+\.spec\.mjs$/), "tests/README.md").toEqual([]);
});

// The suites the other engines run are named in playwright.config.mjs (ENGINE, FLOWS): a suite renamed there would
// quietly stop running outside Chromium, so every name must be a suite that exists (2026-11-11)
test("every suite the other engines are given exists", () => {
  const config = readFileSync(new URL("./playwright.config.mjs", import.meta.url), "utf8");
  const names = [...config.matchAll(/\/\(([a-z|-]+)\)\\\.spec/g)].flatMap((m) => m[1].split("|"));
  expect(names.length).toBeGreaterThan(10);
  const suites = readdirSync(new URL("./", import.meta.url)).filter((f) => f.endsWith(".spec.mjs"));
  expect(names.filter((n) => !suites.includes(n + ".spec.mjs"))).toEqual([]);
});

// CI's jobs all run at once only while there are at most 20 (a free account's limit, .github/workflows/tests.yml);
// each browser's shards numbered 1/n … n/n, none left out, so every test still runs
test("CI's test jobs fit in the jobs run at once, and each browser's shards cover all its tests", () => {
  const ci = readFileSync(new URL("../.github/workflows/tests.yml", import.meta.url), "utf8");
  const shards = [...ci.matchAll(/projects: "?([a-z,]+)"?, shard: (\d+)\/(\d+)/g)].map((m) => [m[1], +m[2], +m[3]]);
  const others = [...ci.matchAll(/^ {2}[a-z-]+:\n {4}runs-on/gm)].length - 1;
  expect(shards.length + others).toBeLessThanOrEqual(20);
  for (const [p, , n] of shards)
    expect(
      shards
        .filter((s) => s[0] === p)
        .map((s) => s[1])
        .sort((a, b) => a - b),
      p,
    ).toEqual(Array.from({ length: n }, (_, i) => i + 1));
});

// DOWNLOAD-SIZE.md and Help say how much a phone downloads (tests/tools/download-size.mjs, npm run sizes): still true,
// within 5%, so a change that makes the site much bigger or smaller says so there too
test("DOWNLOAD-SIZE.md and Help still give the download size", () => {
  const { total } = firstDownload();
  const written = readFileSync(new URL("../DOWNLOAD-SIZE.md", import.meta.url), "utf8");
  const md = Number((/## The first time: about ([\d.]+) MB/.exec(written) || [])[1]);
  expect(Math.abs(md * 1e6 - total) / total, "DOWNLOAD-SIZE.md is out of date: cd tests && npm run sizes").toBeLessThan(0.05);
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const help = Number((/<span data-size="first">([\d.]+)<\/span>/.exec(html) || [])[1]);
  expect(Math.abs(help * 1e6 - total) / total, "Help's download size (index.html, data-size) is out of date: " + mb(total) + " MB").toBeLessThan(0.05);
});

// The developer files are not handed out by the site (Satish, 2026-11-20): Cloudflare Pages serves every file in the
// repository, so each document, dotfile and test is sent to the app by _redirects, and nothing the app loads is
const repoFiles = (dir = "") =>
  readdirSync(new URL("../" + dir, import.meta.url), { withFileTypes: true }).flatMap((e) => {
    const p = dir + e.name;
    if (e.name === ".git" || e.name === ".DS_Store" || p === "tests") return p === "tests" ? ["tests/"] : [];
    return e.isDirectory() ? repoFiles(p + "/") : [p];
  });
test("_redirects keeps the documents, dotfiles and tests off the site, and nothing the app uses", () => {
  const rules = readFileSync(new URL("../_redirects", import.meta.url), "utf8")
    .split("\n")
    .filter((l) => l.trim() && !l.startsWith("#"))
    .map((l) => l.trim().split(/\s+/));
  for (const r of rules) expect(r.slice(1), r[0]).toEqual(["/", "301"]);
  const covered = (p) => rules.some(([from]) => (from.endsWith("/*") ? p.startsWith(from.slice(1, -1)) : p === from.slice(1)));
  const files = repoFiles();
  const dev = files.filter((f) => f.endsWith(".md") || /(^|\/)\./.test(f) || f === "tests/");
  expect(
    dev.filter((f) => !covered(f)),
    "not in _redirects",
  ).toEqual([]);
  expect(
    files.filter((f) => covered(f) && !dev.includes(f)),
    "the app's own files",
  ).toEqual([]);
});
