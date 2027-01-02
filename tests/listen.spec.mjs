// Listen (js/features/listen.js): the ear in the bottom bar. In Chromium, under the site's own security policy
// (tests/serve.mjs), with Chromium's fake microphone (a beep): the question before the one-time download, the download
// kept in its own cache, listening and Stop, and what the model would write found in the texts, the text opened and
// its line marked. (No real chanting here: the family's recordings stay private; the model's own tests, in the
// shravan-model repository, hear real chanting.)
import { test, expect } from "@playwright/test";
import { axeEveryTheme, buildAll, noViolations, openSite, settle, SETUPS } from "./helpers.mjs";

// (launchOptions here replace the config's, so the pre-installed Chromium, PW_CHROMIUM_PATH, is named again)
test.use({
  launchOptions: {
    args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"],
    ...(process.env.PW_CHROMIUM_PATH ? { executablePath: process.env.PW_CHROMIUM_PATH } : {}),
  },
  permissions: ["microphone"],
});

test("Listen asks before its one-time download; Not now leaves the page as it was @chromium-only", async ({ page }) => {
  const errors = [];
  await openSite(page, SETUPS.english, { errors });
  const ear = page.locator("#lsb");
  await expect(ear).toBeVisible();
  await expect(ear).toHaveAccessibleName("Follow");
  await ear.click();
  const panel = page.locator("#lsn");
  await expect(panel.getByRole("status")).toContainText("122 MB");
  await expect(ear).toHaveAttribute("aria-pressed", "true");
  await panel.getByRole("button", { name: "Not now" }).click();
  await expect(panel).toBeHidden();
  await expect(ear).toHaveAttribute("aria-pressed", "false");
  expect(errors).toEqual([]);
});

test("Download, then listening to the microphone until Stop; the second time it starts without asking @chromium-only", async ({ page }) => {
  test.setTimeout(240_000);
  const errors = [];
  // (the dhrupad shown once: while listening it is shown after every stanza, so the mark can go to it, and after Stop
  // once again; the reader's setting itself never changes, Satish, 2026-11-11)
  await openSite(page, { ...SETUPS.english, ref: 1 }, { errors });
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-ref", "1");
  const panel = page.locator("#lsn");
  await page.locator("#lsb").click();
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 180_000 });
  await expect(html).toHaveAttribute("data-ref", "0");
  // the pill (Satish, 2026-11-11): its wave follows the microphone (the fake one beeps), and its round button is named Stop
  await expect(panel).toHaveClass(/\bon\b/);
  await expect.poll(() => panel.evaluate((e) => Number(e.style.getPropertyValue("--lsnlv")) > 0)).toBe(true);
  await expect(panel.getByRole("button", { name: "Stop" })).toHaveJSProperty("textContent", "");
  // kept in its own cache, which a new version of the site leaves alone (sw.js)
  const kept = await page.evaluate(async () => (await (await caches.open("nitya-listen")).keys()).map((k) => new URL(k.url).pathname));
  expect(kept).toEqual(
    expect.arrayContaining([
      "/models/chant-v7/model.onnx",
      "/models/chant-v7/model.onnx.6",
      "/models/chant-v7/letters.json",
      "/vendor/onnxruntime/ort.wasm.bundle.min.mjs",
      "/vendor/onnxruntime/ort-wasm-simd-threaded.wasm",
    ]),
  );
  // the model, run by ONNX Runtime Web here, scores the check sound as the model's Python side did (check.json): the
  // same choice at every step, and scores within 0.4 of its own, which run from about -14 to 11 (the int8 arithmetic
  // rounds a little differently in WebAssembly: chant-v3 up to 0.18 apart, chant-v4 0.31, 2026-11-09; at every step
  // of the check sound the first choice is at least 7 above the second, so this never changes what is heard)
  const got = await page.evaluate(async () => {
    const check = await (await fetch("models/chant-v7/check.json")).json();
    const a = new Float32Array(48000);
    for (let i = 0; i < a.length; i++) {
      const t = i / 16000;
      a[i] = 0.3 * Math.sin(2 * Math.PI * (220 + 60 * t) * t) + 0.2 * Math.sin(2 * Math.PI * 440 * t) * Math.cos(2 * Math.PI * 0.5 * t);
    }
    const [m, h] = await Promise.all(["js/features/listen.js", "js/core/hearing.js"].map((f) => import(new URL(f, document.baseURI).href)));
    const out = await m.scores(a);
    const n = out.dims[2];
    let far = 0;
    for (const [step, row] of Object.entries(check.scores)) row.forEach((v, o) => (far = Math.max(far, Math.abs(out.data[Number(step) * n + o] - v))));
    // each output's mean over every step: a difference at a step the three above leave out shows here. Averaged, the
    // rounding of 8-bit arithmetic mostly cancels out: 0.1 apart in WebAssembly on chant-v4 (2026-11-10)
    const sum = new Float64Array(n);
    out.data.forEach((v, at) => (sum[at % n] += v));
    const offMean = Math.max(...check.means.map((v, o) => Math.abs((sum[o] * n) / out.data.length - v)));
    return { same: JSON.stringify(h.choices(out.data, n)) === JSON.stringify(check.ids), far, offMean };
  });
  expect(got.same).toBe(true);
  expect(got.far).toBeLessThan(0.4);
  expect(got.offMean).toBeLessThan(0.15);
  await panel.getByRole("button", { name: "Stop" }).click();
  await expect(panel).toBeHidden();
  await expect(html).toHaveAttribute("data-ref", "1");
  await expect(page.locator(".lsn, .lsn-text")).toHaveCount(0);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("aarti2-prefs") || "{}").ref)).toBe(1);
  await page.locator("#lsb").click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 60_000 });
  await page.locator("#lsb").click();
  await expect(panel).toBeHidden();
  expect(errors).toEqual([]);
});

test("what the model heard is found: from Home, the text opens with the line being chanted marked @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS.english);
  const marked = await page.evaluate(async () => {
    const C = window.CONTENT;
    const p = C.categories.flatMap((c) => c.pieces).find((x) => x.text === "vedic-chant-pavamana-suktam");
    const lines = p.items.flatMap((i) => i.lines || []);
    const at = lines.findIndex((l) => l.mr.includes("९.००१.०२"));
    // the two lines of the verse, as the model writes them: no svara marks, no verse number
    const heard = (lines[at - 1].mr + " " + lines[at].mr).replace(/<[^>]*>/g, "").replace(/[॑-॔᳐-᳿।॥०-९.]/g, "");
    const m = await import(new URL("js/features/listen.js", document.baseURI).href);
    // (heard as ending a little later than now: the mark moves on at the chanting's pace from when the sound ended, and
    // what was heard ends on the verse's last letter, so a slow machine could carry it into the next line meanwhile)
    m.follow(heard, performance.now() + 5000);
    await new Promise((r) => setTimeout(r, 300));
    const el = document.querySelector(".verse .mr p.lsn");
    return { id: el && el.closest(".ash").id, text: el && el.textContent, home: document.documentElement.hasAttribute("data-hv"), want: p.id };
  });
  expect(marked.id).toBe(marked.want);
  expect(marked.text).toContain("९.००१.०२");
  expect(marked.home).toBe(false);
  // (read in English, the English line is the one shown, marked with it)
  await expect(page.locator(".verse p.lsn:visible")).toHaveCount(1);
  await expect(page.locator(".verse p.lsn:visible")).toBeInViewport();
});

test("the model's delay is made up for: what was heard 10 seconds ago marks a line further on @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS.marathi);
  const r = await page.evaluate(async () => {
    const p = window.CONTENT.categories.flatMap((c) => c.pieces).find((x) => x.text === "vedic-chant-pavamana-suktam");
    const lines = p.items.flatMap((i) => i.lines || []);
    const at = lines.findIndex((l) => l.mr.includes("९.००१.०२"));
    const heard = (lines[at - 1].mr + " " + lines[at].mr).replace(/<[^>]*>/g, "").replace(/[\u0951-\u0954\u1CD0-\u1CFF।॥०-९.]/g, "");
    const m = await import(new URL("js/features/listen.js", document.baseURI).href);
    m.follow(heard, performance.now() - 10_000);
    const el = document.querySelector(".verse .mr p.lsn");
    return { heardLine: lines[at].l, marked: el && el.getAttribute("data-l") };
  });
  const n = (id) => Number(id.split(".").pop());
  // at the starting pace (7 letters a second), 10 seconds is 70 letters: a verse and a half on
  expect(n(r.marked)).toBeGreaterThan(n(r.heardLine));
  expect(n(r.marked)).toBeLessThan(n(r.heardLine) + 6);
});

test("an aarti's dhrupad sung after a stanza: the mark goes to the dhrupad shown right after it @chromium-only", async ({ page }) => {
  // (Satish, 2026-11-11: the mark stayed on the stanza's last line while the dhrupad was sung)
  // (the dhrupad after every stanza, as Follow shows it while it listens: tested above)
  await openSite(page, SETUPS["marathi-every-verse"], { hash: "#aarti-sukhkarta" });
  // (counted from before the first line is marked: the lines that fade, checked at the end)
  await page.evaluate(() => {
    window.faded = 0;
    document.addEventListener("transitionrun", (e) => e.propertyName === "opacity" && e.target.matches(".verse p") && window.faded++);
  });
  const r = await page.evaluate(async () => {
    const p = window.CONTENT.categories.flatMap((c) => c.pieces).find((x) => x.text === "aarti-sukhkarta");
    const lines = p.items.flatMap((i) => i.lines || []);
    const at = lines.findIndex((l) => l.mr.includes("मुक्ताफळांची"));
    const said = (l) => l.mr.replace(/<[^>]*>/g, "").replace(/[।॥०-९.,]/g, "");
    const m = await import(new URL("js/features/listen.js", document.baseURI).href);
    m.follow(said(lines[at - 1]) + " " + said(lines[at]));
    m.follow(p.refrain.lines.map(said).join(" "));
    await new Promise((r) => setTimeout(r, 300));
    const el = document.querySelector(".verse .mr p.lsn");
    return { inRefrain: !!(el && (el.classList.contains("rf") || el.closest(".item.rf"))), text: el && el.textContent };
  });
  expect(r.inRefrain, r.text).toBe(true);
  await expect(page.locator(".verse .mr p.lsn")).toBeInViewport();
  // Spotlight: the line in the accent colour, the text's other lines stepping back (Satish, 2026-11-11)
  const look = await page.evaluate(() => {
    const on = document.querySelector(".verse .mr p.lsn");
    const other = on.closest(".ash").querySelector(".verse .mr p:not(.lsn)");
    const accent = getComputedStyle(document.body).getPropertyValue("--accent").trim();
    const probe = document.createElement("i");
    probe.style.color = accent;
    document.body.append(probe);
    const want = getComputedStyle(probe).color;
    probe.remove();
    return { color: getComputedStyle(on).color, want, on: getComputedStyle(on).opacity, other: getComputedStyle(other).opacity };
  });
  expect(look.color).toBe(look.want);
  // the panel shows the text's name as its heading does, and says the whole sentence to screen readers
  const said = await page.evaluate(() => {
    const h = [...document.querySelector("#a1 header h2").children].find((x) => !x.classList.contains("no") && x.getClientRects().length);
    return { shown: document.querySelector("#lsnm .lsn-name").textContent, heading: h.textContent, sr: document.querySelector("#lsnm .sr").textContent };
  });
  expect(said.shown).toBe(said.heading);
  // (in the menu language, English here, with the name in it as before)
  expect(said.sr).toMatch(/^Following \S/);
  expect(Number(look.on)).toBe(1);
  expect(Number(look.other)).toBeLessThan(0.7);
  // at once, never faded: every line of a text fading together was too much to draw beside the model on an iPhone,
  // which showed lines blank (2026-12-27)
  expect(await page.evaluate(() => window.faded)).toBe(0);
});

test("every text's lines, as Listen counts them, are the lines the page shows, in order @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS.marathi);
  await buildAll(page);
  const wrong = await page.evaluate(async () => {
    const f = await import(new URL("js/core/follow.js", document.baseURI).href);
    return window.CONTENT.categories
      .flatMap((c) => c.pieces)
      .filter((p) => {
        const want = f.pieceLines(p).map((l) => f.letters(l.text));
        const shown = [...document.querySelectorAll("#" + p.id + " .verse .mr p")].map((x) => f.letters(x.textContent));
        return want.length !== shown.length || want.some((w, i) => w && !shown[i].includes(w.slice(0, 6)));
      })
      .map((p) => p.id);
  });
  expect(wrong).toEqual([]);
});

test("another text heard while reading one: its text unfolds and the page goes to the line being chanted @chromium-only", async ({ page }) => {
  // (Satish, 2026-11-09: the panel said Following and named the right text, but a folded text on the page stayed
  // folded and the screen stayed where it was)
  await openSite(page, { ...SETUPS.marathi, af: ["vedic-chant-pavamana-suktam"] }, { hash: "#aarti-sukhkarta" });
  const r = await page.evaluate(async () => {
    const p = window.CONTENT.categories.flatMap((c) => c.pieces).find((x) => x.text === "vedic-chant-pavamana-suktam");
    const lines = p.items.flatMap((i) => i.lines || []);
    const at = lines.findIndex((l) => l.mr.includes("९.००१.०२"));
    const heard = (lines[at - 1].mr + " " + lines[at].mr).replace(/<[^>]*>/g, "").replace(/[॑-॔᳐-᳿।॥०-९.]/g, "");
    const m = await import(new URL("js/features/listen.js", document.baseURI).href);
    m.follow(heard, performance.now() + 5000);
    return p.id;
  });
  const line = page.locator(".verse .mr p.lsn");
  await expect(line).toHaveCount(1);
  await expect(line).toBeVisible();
  await expect(line).toBeInViewport();
  await expect(line).toContainText("९.००१.०२");
  // as if the reader had gone to it: the address names it, so Back returns to the text before
  expect(new URL(page.url()).hash).toBe("#" + r);
});

test("a Library text heard while the day's routine is read: the session is left and the text shown, its line marked @chromium-only", async ({ page }) => {
  // (Satish, 2026-11-09: in the routine, chanting a text from the Library, the panel said Following and named it, but
  // the page showed only the session's texts, so the text stayed hidden and the screen stuck)
  await page.setViewportSize({ width: 390, height: 844 });
  await openSite(page, SETUPS.marathi);
  await page.locator("a.tgo:visible").first().click();
  await expect(page.locator("html")).toHaveAttribute("data-run", "1");
  const inRun = await page.evaluate(() => [...document.querySelectorAll(".ash.inrun")].map((x) => x.id));
  expect(inRun).not.toContain("vedic-chant-pavamana-suktam");
  await page.evaluate(async () => {
    const p = window.CONTENT.categories.flatMap((c) => c.pieces).find((x) => x.text === "vedic-chant-pavamana-suktam");
    const lines = p.items.flatMap((i) => i.lines || []);
    const at = lines.findIndex((l) => l.mr.includes("९.००१.०२"));
    const heard = (lines[at - 1].mr + " " + lines[at].mr).replace(/<[^>]*>/g, "").replace(/[॑-॔᳐-᳿।॥०-९.]/g, "");
    const m = await import(new URL("js/features/listen.js", document.baseURI).href);
    m.follow(heard, performance.now() + 5000);
  });
  const line = page.locator(".verse .mr p.lsn");
  await expect(line).toBeVisible();
  await expect(line).toBeInViewport();
  await expect(line).toContainText("९.००१.०२");
  await expect(page.locator("html")).not.toHaveAttribute("data-run", "1");
});

test("Listen started on Home: a text of the session Home shows starts that session there, the next texts below it @chromium-only", async ({ page }) => {
  // (Satish, 2026-11-10: opened on its own, the page ended with the first aarti and the next one could not be scrolled to)
  await page.setViewportSize({ width: 390, height: 844 });
  await openSite(page, SETUPS.marathi);
  await expect(page.locator("html")).toHaveAttribute("data-hv", "1");
  const ids = await page.locator("#tsl a.tgo").evaluateAll((a) => a.map((x) => x.dataset.t));
  expect(ids.length).toBeGreaterThan(1);
  const sec = await page.evaluate(async (id) => {
    const p = window.CONTENT.categories.flatMap((c) => c.pieces).find((x) => x.text === id);
    const lines = p.items.flatMap((i) => i.lines || []);
    const heard = (lines[0].mr + " " + lines[1].mr).replace(/<[^>]*>/g, "").replace(/[॑-॔᳐-᳿।॥०-९.]/g, "");
    const m = await import(new URL("js/features/listen.js", document.baseURI).href);
    m.follow(heard, performance.now() + 2000);
    return p.id;
  }, ids[0]);
  await expect(page.locator("html")).toHaveAttribute("data-run", "1");
  await expect(page.locator("#" + sec + " .verse .mr p.lsn")).toBeInViewport();
  // the session's next text is on the page, below the one being chanted
  const below = await page.evaluate(
    ([a, b]) => {
      const x = document.querySelector("#main > .ash.inrun[style*='order: 2']");
      return { next: x && x.id, after: x ? x.getBoundingClientRect().top > document.getElementById(a).getBoundingClientRect().bottom - 1 : false, b };
    },
    [sec, ids[1]],
  );
  expect(below.next).toBeTruthy();
  expect(below.after).toBe(true);
});

test("after 5 minutes with no chanting followed, Listen stops by itself and says so @chromium-only", async ({ page }) => {
  // (Satish, 2026-11-09: a phone left listening runs its battery down; the fake microphone's beep is not chanting)
  test.setTimeout(240_000);
  const errors = [];
  await openSite(page, SETUPS.english, { errors, running: true });
  const panel = page.locator("#lsn");
  await page.locator("#lsb").click();
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 180_000 });
  await page.clock.fastForward("04:30");
  await expect(panel.getByRole("status")).toHaveText("Listening…");
  await page.clock.fastForward("01:00");
  await expect(panel.getByRole("status")).toHaveText("Follow stopped: no chanting heard for 5 minutes. Tap Follow to start again.");
  await expect(page.locator("#lsb")).toHaveAttribute("aria-pressed", "false");
  await panel.getByRole("button", { name: "Close" }).click();
  await expect(panel).toBeHidden();
  expect(errors).toEqual([]);
});

test("follow() says whether what was heard was found, so the newest letters alone are tried before the whole window @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS.marathi);
  const r = await page.evaluate(async () => {
    const p = window.CONTENT.categories.flatMap((c) => c.pieces).find((x) => x.text === "vedic-chant-pavamana-suktam");
    const lines = p.items.flatMap((i) => i.lines || []);
    const at = lines.findIndex((l) => l.mr.includes("९.००१.०२"));
    const heard = (lines[at - 1].mr + " " + lines[at].mr).replace(/<[^>]*>/g, "").replace(/[॑-॔᳐-᳿।॥०-९.]/g, "");
    const m = await import(new URL("js/features/listen.js", document.baseURI).href);
    return { found: m.follow(heard, performance.now()), nothing: m.follow("क्ष्क्ष्क्ष्क्ष्क्ष्क्ष्क्ष्क्ष्क्ष्क्ष्", performance.now()) };
  });
  expect(r).toEqual({ found: true, nothing: false });
});

test("while listening, the page's own thread stays free: the model runs in a worker @chromium-only", async ({ page }) => {
  // (Satish, 2026-11-09: scrolling felt stuck while Listen was on; each hearing held the page for up to half a second)
  test.setTimeout(240_000);
  await openSite(page, SETUPS.english);
  const panel = page.locator("#lsn");
  await page.locator("#lsb").click();
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 180_000 });
  const long = await page.evaluate(
    () =>
      new Promise((done) => {
        const seen = [];
        const o = new PerformanceObserver((l) => l.getEntries().forEach((e) => seen.push(Math.round(e.duration))));
        o.observe({ type: "longtask" });
        setTimeout(() => (o.disconnect(), done(seen)), 5000);
      }),
  );
  expect(long.filter((ms) => ms > 100)).toEqual([]);
  await page.locator("#lsb").click();
});

test("Settings → About says where Listen runs its model: the CPU here, the GPU where the browser gives one @chromium-only", async ({ page }) => {
  const errors = [];
  // the GPU is asked for only when Settings opens: never on opening the page
  await page.addInitScript(() => {
    // (a GPU that has no adapter to give, as headless Chromium: counted)
    window.__gpuAsked = 0;
    const requestAdapter = () => (window.__gpuAsked++, Promise.resolve(null));
    Object.defineProperty(navigator, "gpu", { value: { requestAdapter }, configurable: true });
  });
  await openSite(page, SETUPS.english, { errors });
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => window.__gpuAsked)).toBe(0);
  await expect(page.locator("#lswr")).toHaveAttribute("hidden", "");
  await page.locator("#aa").click();
  await page.locator('#spv [data-v="about"]').click();
  // (no GPU adapter: the CPU)
  await expect(page.locator("#lswr")).not.toHaveAttribute("hidden", "");
  expect(await page.evaluate(() => window.__gpuAsked)).toBe(1);
  await expect(page.locator("#lswr")).toHaveAttribute("data-way", "cpu");
  await expect(page.locator("#lsw")).toHaveText("Follow: standard mode");
  await expect(page.locator("#lswn")).toHaveText("Works on every phone, uses more battery");
  await expect(page.locator("#lswb")).toHaveText("Standard");
  // About's Follow group: the Listen line, the model on this phone (Keep on this phone; Using memory now, hidden while it
  // isn't loaded), the check of this phone (hidden until unlocked), fast mode's report row and How Follow went (both
  // hidden here), in that order
  await expect(page.locator(".sp-follow")).toBeVisible();
  await expect(page.locator(".sp-follow .sp-h")).toHaveText("Follow");
  expect(await page.locator(".sp-follow .sp-card > *").evaluateAll((es) => es.map((e) => e.id))).toEqual([
    "lswr",
    "follow-model-download",
    "follow-model-memory",
    "follow-check",
    "lswf",
    "follow-report",
  ]);
  await expect(page.locator("#follow-check")).toBeHidden();
  await expect(page.locator("#follow-model-download")).toBeVisible();
  await expect(page.locator("#follow-model-memory")).toBeHidden();
  await expect(page.locator("#lswf")).toBeHidden();
  await expect(page.locator("#follow-report")).toBeHidden();
  // the Standard badge reads at 4.5:1 in every theme (a11y.spec scans Settings too, but never sees the GPU line)
  expect(await axeEveryTheme(page, "#lswr")).toEqual(noViolations());
  expect(errors).toEqual([]);
});

test("Settings → About says the GPU when the browser has WebGPU and an adapter @chromium-only", async ({ page }) => {
  const errors = [];
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "gpu", { value: { requestAdapter: () => Promise.resolve({}) }, configurable: true });
  });
  await openSite(page, SETUPS.english, { errors });
  await page.locator("#aa").click();
  await page.locator('#spv [data-v="about"]').click();
  await expect(page.locator("#lswr")).toHaveAttribute("data-way", "gpu");
  await expect(page.locator("#lsw")).toHaveText("Follow: fast mode");
  await expect(page.locator("#lswn")).toHaveText("About 3× faster, lighter on battery");
  await expect(page.locator("#lswb")).toHaveText("Fast");
  // only the GPU's icon (the chip with a bolt) shows
  await expect(page.locator("#lswr .lsw-gpu")).not.toHaveCSS("display", "none");
  await expect(page.locator("#lswr .lsw-cpu")).toHaveCSS("display", "none");
  expect(await axeEveryTheme(page, "#lswr")).toEqual(noViolations());
  expect(errors).toEqual([]);
});

test("with the site's offline copy (the service worker), Follow starts the first time and again after a relaunch @chromium-only", async ({ browser }) => {
  // (a Galaxy S24 Ultra, 2026-11-20: the service worker gave the library from Listen's cache without the page's
  // cross-origin headers, so Chrome refused the workers it starts from that file, and Follow could not start; the
  // other tests run with no service worker, so none saw it)
  test.setTimeout(300_000);
  const context = await browser.newContext({ serviceWorkers: "allow", permissions: ["microphone"] });
  const page = await context.newPage();
  const errors = [];
  await openSite(page, SETUPS.english, { errors });
  await page.evaluate(() => navigator.serviceWorker.ready);
  const panel = page.locator("#lsn");
  for (const round of ["first", "after a relaunch"]) {
    if (round !== "first") {
      await page.reload();
      await page.waitForFunction(() => document.documentElement.hasAttribute("data-ready"));
      expect(await page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
    }
    await page.locator("#lsb").click();
    if (round === "first") await panel.getByRole("button", { name: "Download" }).click();
    await expect(panel.getByRole("status"), round).toHaveText("Listening…", { timeout: 240_000 });
    await panel.getByRole("button", { name: "Stop" }).click();
    await expect(panel).toBeHidden();
  }
  // the library as the service worker gives it from Listen's cache: with the page's cross-origin headers
  const h = await page.evaluate(async () => {
    const r = await fetch("vendor/onnxruntime/ort.wasm.bundle.min.mjs");
    return [r.headers.get("Cross-Origin-Embedder-Policy"), r.headers.get("Cross-Origin-Resource-Policy")];
  });
  expect(h).toEqual(["require-corp", "same-origin"]);
  expect(errors).toEqual([]);
  await context.close();
});

test("fast mode that fails on this phone: Follow restarts the app for the CPU, and About shares a report of why @chromium-only", async ({ page }) => {
  // (Satish, 2026-11-20: a Galaxy S24 Ultra far away whose GPU failed with nothing kept to say why.) A browser that says
  // it has a GPU and gives one that can't run anything: ONNX Runtime fails to start the model on it
  test.setTimeout(400_000);
  const errors = [];
  await page.addInitScript(() => {
    const adapter = {
      info: { vendor: "testvendor", architecture: "testarch", description: "Test GPU 1" },
      limits: { maxBufferSize: 268435456, maxComputeWorkgroupStorageSize: 16384 },
      features: new Set(["shader-f16"]),
      requestDevice: () => Promise.reject(new Error("this test GPU gives no device")),
    };
    Object.defineProperty(navigator, "gpu", {
      value: { requestAdapter: () => Promise.resolve(adapter), getPreferredCanvasFormat: () => "rgba8unorm" },
      configurable: true,
    });
    // what Share report hands the phone's share sheet
    Object.defineProperty(navigator, "share", { value: (d) => ((window.__shared = d), Promise.resolve()), configurable: true });
  });
  await openSite(page, SETUPS.english, { errors });
  // the GPU's failure as kept before this report: let go on the next opening, so the GPU is tried once more
  await page.evaluate(() => localStorage.setItem("nitya-listen-cpu", "1"));
  await page.reload();
  await settle(page);
  expect(await page.evaluate(() => localStorage.getItem("nitya-listen-cpu"))).toBeNull();
  const panel = page.locator("#lsn");
  await page.locator("#lsb").click();
  // the GPU's download is asked about first
  await expect(panel.getByRole("status")).toContainText("117 MB");
  await panel.getByRole("button", { name: "Download" }).click();
  // the GPU fails: the library that tried it stays in this page with what it holds, so the CPU's is not loaded beside
  // it; Follow offers to open the app again (2026-11-20)
  await expect(panel.getByRole("status")).toHaveText("Fast mode did not work on this phone. Restart the app to carry on in standard mode.", {
    timeout: 360_000,
  });
  const failed = await page.evaluate(() => JSON.parse(localStorage.getItem("nitya-fast-mode")));
  expect(failed.status).toBe("failed");
  expect(failed.step).toBe("starting the model");
  await expect(page.locator("#lsb")).toHaveAttribute("aria-pressed", "false");
  // Restart: the app opens again and Follow offers its own download, the CPU's, asking first (it is another 122 MB)
  await Promise.all([page.waitForEvent("load"), panel.getByRole("button", { name: "Restart" }).click()]);
  await settle(page);
  await expect(panel.getByRole("status")).toContainText("122 MB");
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 360_000 });
  const report = await page.evaluate(() => JSON.parse(localStorage.getItem("nitya-fast-mode")));
  expect(report.status).toBe("failed");
  expect(report.step).toBe("starting the model");
  expect(report.cpu).toBe("standard mode (CPU) started and works");
  // (the GPU's download let go before the CPU's came: never both on the phone)
  const kept = await page.evaluate(async () => (await (await caches.open("nitya-listen")).keys()).map((k) => new URL(k.url).pathname));
  expect(kept.some((k) => k.includes("chant-v7-q4"))).toBe(false);
  await panel.getByRole("button", { name: "Stop" }).click();
  // About: standard mode, and the row with Share report
  await page.locator("#aa").click();
  await page.locator('#spv [data-v="about"]').click();
  await expect(page.locator("#lswr")).toHaveAttribute("data-way", "cpu");
  const row = page.locator("#lswf");
  await expect(row).toBeVisible();
  await expect(row).toContainText("Fast mode did not work on this phone");
  await row.getByRole("button", { name: "Share report" }).click();
  const shared = await page.waitForFunction(() => window.__shared).then((h) => h.jsonValue());
  for (const want of [
    "Follow fast mode report",
    "What happened: fast mode failed while starting the model",
    "Error: ",
    "Model: chant-v7-q4, ONNX Runtime 1.",
    "GPU: testvendor · testarch · Test GPU 1",
    "maxBufferSize 256 MB",
    "Features: shader-f16",
    "Then: standard mode (CPU) started and works",
  ])
    expect(shared.text).toContain(want);
  expect(await axeEveryTheme(page, "#lswf")).toEqual(noViolations());
  // (the GPU's failure is warned of in the console, as meant: not an error)
  expect(errors).toEqual([]);
});

test("fast mode that fails with an Apple GPU's subgroups is tried once more without them, then the CPU, each after a restart; the report tells both @chromium-only", async ({
  page,
}) => {
  // (the cross-device test of chant-v6-q4, 2026-11-20: ONNX Runtime's 4-bit kernel takes a subgroup path that some
  // Android drivers get wrong; without subgroups it takes another kernel. Since 2026-11-21 only Apple's GPUs use them)
  test.setTimeout(400_000);
  await page.addInitScript(() => {
    window.__asked = [];
    const adapter = {
      info: { vendor: "apple", architecture: "testarch", description: "Test GPU 2", subgroupMinSize: 32, subgroupMaxSize: 32 },
      limits: { maxBufferSize: 268435456 },
      features: new Set(["subgroups", "shader-f16"]),
      requestDevice: (d) => (window.__asked.push((d && d.requiredFeatures) || []), Promise.reject(new Error("this test GPU gives no device"))),
    };
    Object.defineProperty(navigator, "gpu", {
      value: { requestAdapter: () => Promise.resolve(adapter), getPreferredCanvasFormat: () => "rgba8unorm" },
      configurable: true,
    });
  });
  await openSite(page, SETUPS.english);
  const panel = page.locator("#lsn");
  const restartSays = "Fast mode did not work on this phone. Restart the app to carry on in standard mode.";
  await page.locator("#lsb").click();
  await panel.getByRole("button", { name: "Download" }).click();
  // the GPU asked for with its subgroups fails: the app opens again to try it without them
  await expect(panel.getByRole("status")).toHaveText(restartSays, { timeout: 360_000 });
  expect((await page.evaluate(() => window.__asked))[0]).toContain("subgroups");
  await Promise.all([page.waitForEvent("load"), panel.getByRole("button", { name: "Restart" }).click()]);
  await settle(page);
  // back in the app: the GPU's download is here, so Follow offers Start (sound starts only in a tap)
  await expect(panel.getByRole("status")).toHaveText("Follow is ready to start.");
  await panel.getByRole("button", { name: "Start" }).click();
  await expect(panel.getByRole("status")).toHaveText(restartSays, { timeout: 360_000 });
  const asked = await page.evaluate(() => window.__asked);
  expect(asked.at(-1)).not.toContain("subgroups");
  // then the CPU, after the app opens once more
  await Promise.all([page.waitForEvent("load"), panel.getByRole("button", { name: "Restart" }).click()]);
  await settle(page);
  await expect(panel.getByRole("status")).toContainText("122 MB");
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 360_000 });
  const report = await page.evaluate(() => JSON.parse(localStorage.getItem("nitya-fast-mode")));
  expect(report.status).toBe("failed");
  expect(report.subgroups).toBe("off");
  expect(report.before).toContain("Subgroups: used");
  expect(report.before).toContain("subgroup size 32 to 32");
  expect(report.cpu).toBe("standard mode (CPU) started and works");
  // (a GPU that never worked here: nothing remembered about its subgroups)
  expect(await page.evaluate(() => localStorage.getItem("nitya-gpu-no-subgroups"))).toBeNull();
  await panel.getByRole("button", { name: "Stop" }).click();
});

test("a GPU that isn't Apple's (a Galaxy's Adreno) is asked for without its subgroups from the first try, and a failure goes straight to the CPU @chromium-only", async ({
  page,
}) => {
  test.setTimeout(400_000);
  await page.addInitScript(() => {
    window.__asked = [];
    const adapter = {
      info: { vendor: "qualcomm", architecture: "adreno-7xx", description: "Adreno (TM) 750", subgroupMinSize: 64, subgroupMaxSize: 128 },
      limits: { maxBufferSize: 268435456 },
      features: new Set(["subgroups", "shader-f16"]),
      requestDevice: (d) => (window.__asked.push((d && d.requiredFeatures) || []), Promise.reject(new Error("this test GPU gives no device"))),
    };
    Object.defineProperty(navigator, "gpu", {
      value: { requestAdapter: () => Promise.resolve(adapter), getPreferredCanvasFormat: () => "rgba8unorm" },
      configurable: true,
    });
  });
  await openSite(page, SETUPS.english);
  const panel = page.locator("#lsn");
  await page.locator("#lsb").click();
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toHaveText("Fast mode did not work on this phone. Restart the app to carry on in standard mode.", {
    timeout: 360_000,
  });
  const asked = await page.evaluate(() => window.__asked);
  expect(asked.length).toBeGreaterThan(0);
  for (const a of asked) expect(a).not.toContain("subgroups");
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("nitya-fast-mode")).subgroups)).toBe("off");
  // the next opening: the CPU's download, not the GPU once more
  await Promise.all([page.waitForEvent("load"), panel.getByRole("button", { name: "Restart" }).click()]);
  await settle(page);
  await expect(panel.getByRole("status")).toContainText("122 MB");
});

test("the app closed while fast mode was tried: found out on the next opening, Follow keeps to the CPU, and About says so @chromium-only", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "gpu", { value: { requestAdapter: () => Promise.resolve({}) }, configurable: true });
    Object.defineProperty(navigator, "share", { value: (d) => ((window.__shared = d), Promise.resolve()), configurable: true });
  });
  await openSite(page, SETUPS.english);
  // (as a page that died while the GPU heard the check sound left it)
  await page.evaluate(() =>
    localStorage.setItem(
      "nitya-fast-mode",
      JSON.stringify({
        status: "trying",
        step: "hearing the check sound",
        at: "x",
        tz: "",
        app: "1.78.6",
        model: "chant-v7-q4",
        ort: "",
        log: ["+0 ms fast mode tried"],
      }),
    ),
  );
  await page.reload();
  await settle(page);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("nitya-fast-mode")).status)).toBe("closed");
  await page.locator("#aa").click();
  await page.locator('#spv [data-v="about"]').click();
  await expect(page.locator("#lswr")).toHaveAttribute("data-way", "cpu");
  await page.locator("#lswfs").click();
  const shared = await page.waitForFunction(() => window.__shared).then((h) => h.jsonValue());
  expect(shared.text).toContain("What happened: the app closed (crashed) while fast mode was hearing the check sound");
});

test("fast mode left while still downloading is not a failure: the GPU is tried again @chromium-only", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "gpu", { value: { requestAdapter: () => Promise.resolve({}) }, configurable: true });
  });
  await openSite(page, SETUPS.english);
  await page.evaluate(() =>
    localStorage.setItem("nitya-fast-mode", JSON.stringify({ status: "trying", step: "downloading", at: "x", tz: "", app: "1", model: "m", ort: "", log: [] })),
  );
  await page.reload();
  await settle(page);
  expect(await page.evaluate(() => localStorage.getItem("nitya-fast-mode"))).toBeNull();
  await page.locator("#aa").click();
  await page.locator('#spv [data-v="about"]').click();
  await expect(page.locator("#lswr")).toHaveAttribute("data-way", "gpu");
  await expect(page.locator("#lswf")).toBeHidden();
});

// Follow's report (Satish, 2026-11-20): each time Follow listens half a minute or more, its account is kept on this
// device, the last 6; About's Follow group then shows How Follow went, whose link hands the phone's share
// sheet the text. Counted here through the part itself (a real time would need a chanting voice)
test("Follow's report: a time counted and kept, About shows it, and its title link sends it", async ({ page }) => {
  const errors = [];
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "share", { value: (d) => ((window.__shared = d), Promise.resolve()), configurable: true });
  });
  await openSite(page, SETUPS.english, { errors, running: true });
  const count = (fn) => page.evaluate(fn);
  await count(async () => {
    const r = await import("./js/features/follow-report.js");
    window.__r = r;
    r.start("cpu", "chant-v7-q4", false);
    r.library("1.30.0");
    r.ready();
    r.found("search", "aarti-sukhkarta", 0, false);
    for (let i = 0; i < 9; i++) {
      r.hearing(100 + i, 0.04, "aarti-sukhkarta");
      if (i < 7) r.found("near", "aarti-sukhkarta", 20, false);
      r.pace(7.5);
    }
    r.quiet();
    r.lost("aarti-sukhkarta", 6);
    r.hand();
  });
  // too short to keep: under half a minute
  await page.clock.runFor(10_000);
  await count(() => window.__r.end("Stop"));
  expect(await page.evaluate(() => localStorage.getItem("nitya-follow-report"))).toBeNull();
  await count(() => {
    const r = window.__r;
    r.start("gpu", "chant-v7-q4", true);
    r.ready();
    r.hearing(80, 0.05, "");
    r.found("search", "aarti-devi", 0, false);
    r.hearing(90, 0.05, "aarti-devi");
    r.found("near", "aarti-devi", -100, false);
    r.found("search", "aarti-sukhkarta", 0, true);
  });
  await page.clock.runFor(45_000);
  await count(() => window.__r.end("the app put away"));
  const kept = await page.evaluate(() => JSON.parse(localStorage.getItem("nitya-follow-report")));
  expect(kept).toHaveLength(1);
  expect(kept[0]).toMatchObject({ mode: "gpu", downloaded: true, n: 2, near: 1, search: 2, toText: 1, back: 1, end: "the app put away" });
  expect(JSON.stringify(kept[0]).length, "small: about 600 bytes a time").toBeLessThan(1200);
  // About's Follow group: How Follow went, its title the link that shares
  await page.locator("#aa").click();
  await page.locator('#spv [data-v="about"]').click();
  const row = page.locator("#follow-report");
  await expect(row).toBeVisible();
  await expect(row).toContainText("How Follow went");
  await page.waitForTimeout(300);
  // (the row's title is the link: seen as How Follow went, heard as Share: How Follow went)
  await row.getByRole("button", { name: "Share: How Follow went" }).click();
  const shared = await page.waitForFunction(() => window.__shared).then((h) => h.jsonValue());
  expect(shared.title).toBe("Nitya Upasana: Follow report");
  for (const want of [
    "Follow report (last 1 time)",
    "Phone: ",
    "fast mode (GPU)",
    "(downloaded first)",
    "Speed: 2 hearings",
    "Jumps: 1 to another text, 1 back",
    "ended with the app put away",
  ])
    expect(shared.text).toContain(want);
  expect(await axeEveryTheme(page, "#follow-report")).toEqual(noViolations());
  expect(errors).toEqual([]);
});

// ==== Follow's runs, its time limits and its model's memory (2026-11-20) ====

// The microphone streams and sound contexts the page made, kept where the test can read them
const COUNT_SOUND = () => {
  window.__streams = [];
  window.__contexts = [];
  const gum = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
  navigator.mediaDevices.getUserMedia = (c) => gum(c).then((s) => (window.__streams.push(s), s));
  const AC = window.AudioContext;
  window.AudioContext = class extends AC {
    constructor(...a) {
      super(...a);
      window.__contexts.push(this);
    }
  };
};

test("Stop and Follow again while it starts: one run listens, and after Stop no microphone or sound is left on @chromium-only", async ({ page }) => {
  test.setTimeout(300_000);
  const errors = [];
  await page.addInitScript(COUNT_SOUND);
  await openSite(page, SETUPS.english, { errors });
  const panel = page.locator("#lsn"),
    ear = page.locator("#lsb");
  await ear.click();
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toHaveText("Downloading Follow…");
  // Stop in the middle of the download, and Follow again at once: the same download is taken up, not a second one
  await ear.click();
  await expect(ear).toHaveAttribute("aria-pressed", "false");
  await ear.click();
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 240_000 });
  // one microphone live and one sound context running: the first run's were let go when it ended
  const live = await page.evaluate(() => ({
    streams: window.__streams.filter((s) => s.getTracks().some((t) => t.readyState === "live")).length,
    contexts: window.__contexts.filter((c) => c.state !== "closed").length,
  }));
  expect(live).toEqual({ streams: 1, contexts: 1 });
  await ear.click();
  await expect(panel).toBeHidden();
  await expect
    .poll(() =>
      page.evaluate(() => ({
        streams: window.__streams.filter((s) => s.getTracks().some((t) => t.readyState === "live")).length,
        contexts: window.__contexts.filter((c) => c.state !== "closed").length,
      })),
    )
    .toEqual({ streams: 0, contexts: 0 });
  expect(errors).toEqual([]);
});

test("a model that stops answering: Follow stops, lets go of the microphone and offers to restart the app @chromium-only", async ({ page }) => {
  test.setTimeout(300_000);
  await page.addInitScript(COUNT_SOUND);
  await openSite(page, SETUPS.english);
  const panel = page.locator("#lsn");
  await page.locator("#lsb").click();
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 240_000 });
  // the model hangs from now on (as a GPU or a worker that stopped answering): its hearings never come back
  await page.evaluate(async () => {
    const m = await import(new URL("js/features/follow-model.js", document.baseURI).href);
    m.current().session.run = () => new Promise(() => {});
  });
  await expect(panel.getByRole("status")).toHaveText("Follow stopped answering. Restart the app to start it again.", { timeout: 90_000 });
  await expect(page.locator("#lsb")).toHaveAttribute("aria-pressed", "false");
  await expect(panel.getByRole("button", { name: "Restart" })).toBeVisible();
  expect(await page.evaluate(() => window.__streams.filter((s) => s.getTracks().some((t) => t.readyState === "live")).length)).toBe(0);
  // Follow again in this page: the same offer, never the hung model
  await panel.getByRole("button", { name: "Close" }).click();
  await page.locator("#lsb").click();
  await expect(panel.getByRole("status")).toHaveText("Follow stopped answering. Restart the app to start it again.");
  // Restart: the app opens again, and Follow is ready to start with a tap
  await Promise.all([page.waitForEvent("load"), panel.getByRole("button", { name: "Restart" }).click()]);
  await settle(page);
  await expect(panel.getByRole("status")).toHaveText("Follow is ready to start.");
  await panel.getByRole("button", { name: "Start" }).click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 120_000 });
  await panel.getByRole("button", { name: "Stop" }).click();
});

test("a download that stops coming in is given up and says so; a phone too full is told before downloading @chromium-only", async ({ page }) => {
  test.setTimeout(240_000);
  await openSite(page, SETUPS.english);
  const panel = page.locator("#lsn");
  // too full: the room left is checked against what is still to download
  await page.evaluate(() => {
    navigator.storage.estimate = () => Promise.resolve({ quota: 50e6, usage: 40e6 });
  });
  await page.locator("#lsb").click();
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toContainText("Not enough space on this phone: Follow needs about");
  await expect(page.locator("#lsb")).toHaveAttribute("aria-pressed", "false");
  await panel.getByRole("button", { name: "Close" }).click();
  // a piece that never answers (the connection dropped without saying so): given up after its time limit
  await page.evaluate(() => {
    delete navigator.storage.estimate;
  });
  await page.route("**/models/chant-v7/model.onnx.2", () => {});
  await page.locator("#lsb").click();
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toHaveText("The download stopped coming in. Check the internet and try again; what came in is kept.", {
    timeout: 120_000,
  });
  // what came in is kept: the first piece is in the cache for the next try
  const kept = await page.evaluate(async () => (await (await caches.open("nitya-listen")).keys()).map((k) => new URL(k.url).pathname));
  expect(kept).toContain("/models/chant-v7/model.onnx");
});

test("About → Follow: Keep on this phone and Free memory ask first, and the memory is let go by itself after Follow stops @chromium-only", async ({ page }) => {
  test.setTimeout(400_000);
  const errors = [];
  await openSite(page, SETUPS.english, { errors, running: true });
  const about = async () => {
    await page.locator("#aa").click();
    await page.locator('#spv [data-v="about"]').click();
  };
  const sw = page.getByRole("switch", { name: "Keep on this phone" }),
    note = page.locator("#follow-model-download-note"),
    memory = page.locator("#follow-model-memory"),
    ask = page.locator("#follow-model-ask");
  // nothing downloaded yet: the switch is off, and Using memory now isn't shown
  await about();
  await expect(sw).toHaveAttribute("aria-checked", "false");
  await expect(note).toHaveText("Not downloaded · 122 MB");
  await expect(memory).toBeHidden();
  // on: asks first, then downloads without starting Follow
  await sw.click();
  await expect(ask).toBeVisible();
  await expect(ask.getByRole("heading")).toHaveText("Download Follow now?");
  expect(await axeEveryTheme(page, "#follow-model-ask")).toEqual(noViolations());
  await ask.getByRole("button", { name: "Download" }).click();
  await expect(ask).toBeHidden();
  await expect(note).toHaveText("Downloaded · 122 MB", { timeout: 240_000 });
  await expect(sw).toHaveAttribute("aria-checked", "true");
  await expect(memory).toBeHidden();
  await page.locator("#xc").click();
  // Follow, then Stop: the model stays in memory a while, and About shows Using memory now with Free memory
  const panel = page.locator("#lsn");
  await page.locator("#lsb").click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 120_000 });
  await page.locator("#lsb").click();
  await about();
  await expect(memory).toBeVisible();
  await expect(memory).toContainText("In use now. Frees itself after 2 min.");
  // its title is the link (the plain Using memory now only while Follow listens), readable in every theme
  await expect(memory.getByText("Using memory now")).toBeHidden();
  expect(await axeEveryTheme(page, "#follow-model-memory")).toEqual(noViolations());
  // Free memory: asks, Cancel leaves it, then Free memory lets it go and the row goes
  await memory.getByRole("button", { name: "Free memory" }).click();
  await expect(ask.getByRole("heading")).toHaveText("Free Follow's memory?");
  await ask.getByRole("button", { name: "Cancel" }).click();
  await expect(ask).toBeHidden();
  await expect(memory).toBeVisible();
  await memory.getByRole("button", { name: "Free memory" }).click();
  await ask.getByRole("button", { name: "Free memory" }).click();
  await expect(memory).toBeHidden();
  expect(await page.evaluate(async () => !!(await import(new URL("js/features/follow-model.js", document.baseURI).href)).current())).toBe(false);
  // by itself: two minutes after Follow stops
  await page.locator("#xc").click();
  await page.locator("#lsb").click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 120_000 });
  await page.locator("#lsb").click();
  const loaded = () => page.evaluate(async () => !!(await import(new URL("js/features/follow-model.js", document.baseURI).href)).current());
  expect(await loaded()).toBe(true);
  await page.clock.fastForward("02:05");
  await expect.poll(loaded).toBe(false);
  // off: asks, then takes the download off the phone
  await about();
  await sw.click();
  await expect(ask.getByRole("heading")).toHaveText("Remove Follow's download?");
  await expect(ask).toContainText("This frees 122 MB on this phone.");
  await ask.getByRole("button", { name: "Remove" }).click();
  await expect(sw).toHaveAttribute("aria-checked", "false");
  await expect(note).toHaveText("Not downloaded · 122 MB");
  expect(await page.evaluate(() => caches.has("nitya-listen"))).toBe(false);
  expect(errors).toEqual([]);
});

// ==== A microphone that is on but sends no sound (Satish, 2027-01-01) ====

// The first `n` microphones the page opens send only silence (as an iPhone's did, its orange dot on, after the app was
// put away while Follow listened); after that, Chromium's fake one (a beep), slow to open. Each opened is kept for the
// test to read
const SILENT_MIC = (n) => {
  window.__streams = [];
  window.__asked = [];
  const gum = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
  navigator.mediaDevices.getUserMedia = (c) => {
    window.__asked.push(c.audio === true ? "phone's way" : "as it is");
    if (window.__streams.length < n) {
      const s = new AudioContext().createMediaStreamDestination().stream;
      window.__streams.push(s);
      return Promise.resolve(s);
    }
    // (slow to open, as an iPhone's is: the hearing must wait for it, not give up)
    return new Promise((ok) => setTimeout(ok, 600)).then(() => gum(c)).then((s) => (window.__streams.push(s), s));
  };
};

const liveMics = (page) => page.evaluate(() => window.__streams.filter((s) => s.getTracks().some((t) => t.readyState === "live")).length);

test("a microphone that sends no sound is opened again by itself, and Follow goes on listening to the new one @chromium-only", async ({ page }) => {
  test.setTimeout(300_000);
  const errors = [];
  await page.addInitScript(SILENT_MIC, 1);
  await openSite(page, SETUPS.english, { errors });
  const panel = page.locator("#lsn");
  await page.locator("#lsb").click();
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 240_000 });
  // opened a second time within a few seconds, the silent one let go; the wave moves with the new one's beep
  await expect.poll(() => page.evaluate(() => window.__streams.length), { timeout: 15_000 }).toBe(2);
  await expect.poll(() => liveMics(page)).toBe(1);
  await expect.poll(() => panel.evaluate((e) => Number(e.style.getPropertyValue("--lsnlv")) > 0), { timeout: 15_000 }).toBe(true);
  await page.waitForTimeout(6000);
  await expect(panel.getByRole("status")).toHaveText("Listening…");
  expect(await page.evaluate(() => window.__streams.length)).toBe(2);
  // (Satish's iPhone, 2027-01-01: the microphone asked for as it is sent only silence, Voice Memos heard it) opened
  // again the phone's way, with echo and noise taken out, and, as that one sends sound, asked for so next time too
  expect(await page.evaluate(() => window.__asked)).toEqual(["as it is", "phone's way"]);
  await panel.getByRole("button", { name: "Stop" }).click();
  await expect(panel).toBeHidden();
  expect(await liveMics(page)).toBe(0);
  await page.locator("#lsb").click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 60_000 });
  expect(await page.evaluate(() => window.__asked)).toEqual(["as it is", "phone's way", "phone's way"]);
  await panel.getByRole("button", { name: "Stop" }).click();
  // Follow's report tells how the microphone was when it sent nothing, and that the new one brought the sound back
  const kept = JSON.parse(await page.evaluate(() => localStorage.getItem("nitya-follow-report") || "[]"));
  const deafTime = kept.find((a) => a.reopened);
  expect(deafTime.deaf).toContain("as it is");
  expect(deafTime.deaf).toContain("analyser's largest sample 0");
  expect(deafTime.revived).toBe(true);
  // and it is heard: the hearing goes on with the microphone opened again (in 1.92.9 it had ended, never to hear it)
  expect(deafTime.n).toBeGreaterThan(0);
  expect(deafTime.mic).toContain("asked for the phone's way");
  expect(errors).toEqual([]);
});

test("a microphone that still sends no sound once opened again: Follow stops, says so and offers to restart the app @chromium-only", async ({ page }) => {
  test.setTimeout(300_000);
  const errors = [];
  await page.addInitScript(SILENT_MIC, 99);
  await openSite(page, SETUPS.english, { errors });
  const panel = page.locator("#lsn");
  await page.locator("#lsb").click();
  await panel.getByRole("button", { name: "Download" }).click();
  await expect(panel.getByRole("status")).toHaveText("Listening…", { timeout: 240_000 });
  await expect(panel.getByRole("status")).toHaveText(
    "The microphone is sending no sound. Tap Restart. If it happens again, close the app fully (swipe it away) and open it again.",
    { timeout: 20_000 },
  );
  await expect(page.locator("#lsb")).toHaveAttribute("aria-pressed", "false");
  await expect(panel.getByRole("button", { name: "Restart" })).toBeVisible();
  expect(await page.evaluate(() => window.__streams.length)).toBe(2);
  expect(await liveMics(page)).toBe(0);
  // (the phone's way didn't help either: the next start asks for it as it is again)
  expect(await page.evaluate(() => localStorage.getItem("nitya-mic-plain"))).toBe(null);
  // kept in Follow's report though it lasted only seconds: how the microphone was, the first time and after it was
  // opened again (the report is what tells why)
  const kept = JSON.parse(await page.evaluate(() => localStorage.getItem("nitya-follow-report") || "[]"));
  expect(kept[0]).toMatchObject({ reopened: 1, revived: false, end: "the microphone sending no sound", peak: 0 });
  expect(kept[0].after).toContain("analyser's largest sample 0");
  await panel.getByRole("button", { name: "Close" }).click();
  await expect(panel).toBeHidden();
  expect(errors).toEqual([]);
});
