// Who sings (js/features/who-sings.js, css/04-columns-rail.css; Satish, 2026-11-24): a text marked with [lead],
// [chorus] and [together] shows Solo | Group under its heading, and in the group view My part. Group: a stanza one
// centred block, a chorus line stepped in with a rule, together labelled, a screen reader told who sings where each turn
// starts; my part's lines full with a dot, the other part's muted. Solo: as one person sings it. A text without the
// marks has none of it. Solo leaves the chorus's lines out (Satish, 2026-11-26), except in वंदे गणपति, which has
// "solo: every-line" (Satish, 2026-12-10: that bhajan only).
import { test, expect } from "@playwright/test";
import { openSite, readText, SETUPS, axeEveryTheme, noViolations, PREFS_KEY } from "./helpers.mjs";
import { stubPrint } from "./print-helpers.mjs";

const VANDE = "bhajan-vande-ganapati";
const line = (page, who, n = 0, lang = "mr") => page.locator(`#${VANDE} .verse > .${lang} > p[data-who="${who}"]`).nth(n);
const style = (loc, prop, pseudo = null) => loc.evaluate((e, [p, ps]) => getComputedStyle(e, ps).getPropertyValue(p), [prop, pseudo]);

test("group by default: the switch, a chorus line stepped in with its rule, together labelled @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS["marathi-menus"]);
  await readText(page, VANDE);
  const sec = page.locator("#" + VANDE);
  await expect(sec).toHaveClass(/\bwho\b/);
  await expect(page.locator("html")).toHaveAttribute("data-sing", "group");
  await expect(sec.getByRole("group", { name: "गायन" }).getByRole("button", { name: "समूह" })).toHaveAttribute("aria-pressed", "true");
  await expect(sec.getByRole("button", { name: "सोलो" })).toHaveAttribute("aria-pressed", "false");
  await expect(sec.getByRole("group", { name: "माझा भाग" })).toBeVisible();
  // the chorus's lines with a rule just before their words, the lead's without
  expect(await style(line(page, "lead"), "border-inline-start-width")).toBe("0px");
  expect(await style(line(page, "chorus"), "border-inline-start-width")).toBe("3px");
  // every line centred, as in every bhajan (Satish, 2026-11-26): each as wide as its words, as far from both sides
  expect(await style(sec.locator(".items .verse").first(), "text-align")).toBe("center");
  for (const who of ["lead", "chorus"]) {
    const [l, box] = await Promise.all([line(page, who).boundingBox(), sec.locator(".items .verse").first().boundingBox()]);
    expect(Math.abs(l.x - box.x - (box.x + box.width - l.x - l.width))).toBeLessThan(2);
  }
  // where a turn starts, a screen reader hears who sings; together's label shows
  expect(await style(line(page, "lead"), "content", "::before")).toBe('"गायक: "');
  expect(await style(line(page, "chorus"), "content", "::before")).toBe('"कोरस: "');
  const together = line(page, "together");
  expect(await style(together, "content", "::before")).toBe('"सर्व"');
  expect(await style(together, "display", "::before")).toBe("inline-block");
  // the English lines carry no second label
  expect(await style(line(page, "lead", 0, "en"), "content", "::before")).toBe("none");
  // only the words of the text are in the line (search, Follow, copying and print read them)
  await expect(line(page, "lead")).toHaveText("वंदे गणपति विघ्नविनाशन, ​हे लंबोदर गजानना ।");
});

test("my part: its lines with a dot and named so, the other part's muted; tapped again, no part @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS["marathi-menus"]);
  await readText(page, VANDE);
  const sec = page.locator("#" + VANDE);
  const lead = sec.getByRole("button", { name: "गायक" });
  await lead.click();
  await expect(lead).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveAttribute("data-part", "lead");
  expect(await style(line(page, "lead"), "content", "::before")).toBe('"गायक, माझा भाग: "');
  expect(await style(line(page, "lead", 1), "content", "::after")).toBe('""');
  expect(await style(line(page, "chorus"), "content", "::after")).toBe("none");
  const muted = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--muted").trim());
  const rgb = await page.evaluate((c) => {
    const d = document.createElement("i");
    d.style.color = c;
    document.body.append(d);
    const v = getComputedStyle(d).color;
    d.remove();
    return v;
  }, muted);
  expect(await style(line(page, "chorus"), "color")).toBe(rgb);
  expect(await style(line(page, "lead"), "color")).not.toBe(rgb);
  // kept with this person's settings
  expect(await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).part, PREFS_KEY)).toBe("lead");
  await lead.click();
  await expect(lead).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("html")).not.toHaveAttribute("data-part", /./);
});

test("solo: every line as written, the chorus's too, with no marks and no part to choose @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS["marathi-menus"]);
  await readText(page, VANDE);
  const sec = page.locator("#" + VANDE);
  await sec.getByRole("button", { name: "सोलो" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-sing", "solo");
  await expect(sec.getByRole("button", { name: "सोलो" })).toHaveAttribute("aria-pressed", "true");
  await expect(sec.getByRole("group", { name: "माझा भाग" })).toBeHidden();
  // every line shown, the chorus's too (solo: every-line; Satish, 2026-12-10: the text reads the same as in Group), and
  // none marked: no label, no rule
  await expect(line(page, "chorus")).toBeVisible();
  await expect(line(page, "lead")).toBeVisible();
  await expect(line(page, "together")).toBeVisible();
  const lines = sec.locator(".verse > .mr > p");
  expect(await lines.evaluateAll((ps) => ps.filter((p) => getComputedStyle(p).display === "none").length)).toBe(0);
  for (const who of ["lead", "chorus", "together"]) expect(await style(line(page, who), "content", "::before"), who).toBe("none");
  expect(await style(line(page, "chorus"), "border-inline-start-style")).toBe("none");
  // back to Group: the chorus's lines again
  await sec.getByRole("button", { name: "समूह" }).click();
  await expect(line(page, "chorus")).toBeVisible();
  expect(await style(sec.locator(".items .verse").first(), "text-align")).toBe("center");
});

// No other bhajan here has chorus lines today (Satish, 2026-12-11: Bappa Morya and Gaiye Ganapati each line once), so
// वंदे गणपति is read as one without "solo: every-line" would be
test("solo in a marked bhajan without solo: every-line: the chorus's lines left out, the lead's and together's shown @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS["marathi-menus"]);
  await readText(page, VANDE);
  const sec = page.locator("#" + VANDE);
  await expect(sec).toHaveClass(/solo-all/);
  await sec.evaluate((e) => e.classList.remove("solo-all"));
  await sec.getByRole("button", { name: "सोलो" }).click();
  await expect(line(page, "chorus")).toBeHidden();
  await expect(line(page, "chorus", 0, "en")).toBeHidden();
  await expect(line(page, "lead")).toBeVisible();
  await expect(line(page, "together")).toBeVisible();
  await sec.getByRole("button", { name: "समूह" }).click();
  await expect(line(page, "chorus")).toBeVisible();
});

// The switch's words are the menu's (Satish, 2026-11-26: under English menus they read Marathi, the text's language):
// a Marathi text read with English menus says Group, and the turns' labels stay the text's
test("Marathi lines, English menus: the switch in English, the turns' labels in Marathi @chromium-only", async ({ page }) => {
  await openSite(page, { ...SETUPS.marathi, ui: "en" });
  await readText(page, VANDE);
  const sec = page.locator("#" + VANDE);
  await expect(sec.getByRole("group", { name: "Singing" }).getByRole("button", { name: "Group" })).toHaveAttribute("aria-pressed", "true");
  await expect(sec.getByRole("group", { name: "My part" }).getByRole("button", { name: "Lead" })).toBeVisible();
  await expect(sec.locator(".sing [data-who-word]").first()).toHaveAttribute("lang", "en");
  expect(await style(line(page, "chorus"), "content", "::before")).toBe('"कोरस: "');
});

// The lead's icon is one person singing, sound beside them (Satish, 2026-11-26: the group with its middle person filled
// in read as a group), under the heading and in the pill: one head, not the chorus's three
test("the lead's icon: one person with sound, the chorus's three people @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS["marathi-menus"]);
  await readText(page, VANDE);
  for (const where of ["#" + VANDE + " .sing", "#tks"]) {
    expect(await page.locator(where + ' [data-part="lead"] svg circle').count()).toBe(1);
    expect(await page.locator(where + ' [data-part="chorus"] svg circle').count()).toBe(3);
  }
});

test("English menus and lines: the switch and the turns in English; a text without marks has no switch @chromium-only", async ({ page }) => {
  await openSite(page, { ...SETUPS.english, ui: "en" });
  await readText(page, VANDE);
  const sec = page.locator("#" + VANDE);
  await expect(sec.getByRole("group", { name: "Singing" }).getByRole("button", { name: "Group" })).toHaveAttribute("aria-pressed", "true");
  expect(await style(line(page, "chorus", 0, "en"), "content", "::before")).toBe('"Chorus: "');
  expect(await style(line(page, "chorus", 0, "en"), "border-inline-start-width")).toBe("3px");
  await readText(page, "a1");
  await expect(page.locator("#a1 .sing")).toHaveCount(0);
  await expect(page.locator("#a1")).not.toHaveClass(/\bwho\b/);
});

test("in Kannada letters the turns are Kannada's own words @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS.kannada);
  await readText(page, VANDE);
  expect(await style(line(page, "chorus"), "content", "::before")).toBe('"ಕೋರಸ್: "');
});

test("both languages side by side on a computer: the chorus steps away from the middle on both sides @chromium-only", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openSite(page, { ...SETUPS.both, cols: 2 });
  await readText(page, VANDE);
  await expect(page.locator("html")).toHaveAttribute("data-cols", "2");
  expect(await style(line(page, "chorus"), "border-right-width")).toBe("3px");
  expect(await style(line(page, "chorus"), "border-left-width")).toBe("0px");
  expect(await style(line(page, "chorus", 0, "en"), "border-left-width")).toBe("3px");
});

test("accessible in every theme, group view with a part chosen @chromium-only", async ({ page }) => {
  // (no fade-in: contrast is measured on the colours as they end, not half-way)
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openSite(page, { ...SETUPS.both, part: "chorus" });
  await readText(page, VANDE);
  expect(await axeEveryTheme(page, ["#" + VANDE])).toEqual(noViolations());
  // the switch's buttons are at least 44 px tall
  for (const b of await page.locator(`#${VANDE} .sing button`).all()) expect((await b.boundingBox()).height).toBeGreaterThanOrEqual(44);
});

// While the page scrolls (the bars tucked away) the pill at the top is the singing choices in a marked text: one tap
// switches; another text's pill is its name, as before
test("while the page scrolls, the pill is the singing choices: one tap to switch; another text keeps its name @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS.marathi);
  await readText(page, VANDE);
  await page.evaluate(() => scrollBy(0, 700));
  await page.evaluate(() => document.documentElement.setAttribute("data-tuck", "1"));
  const pill = page.locator("#tks");
  await expect(pill).toBeVisible();
  await expect(page.locator("#tkb")).toBeHidden();
  // the chosen one shows its word, the others are named for screen readers
  await expect(pill.getByRole("button", { name: "Group" })).toHaveAttribute("aria-pressed", "true");
  expect(await style(pill.getByRole("button", { name: "Group" }).locator(".sw"), "position")).toBe("static");
  expect(await style(pill.getByRole("button", { name: "Solo" }).locator(".sw"), "position")).toBe("absolute");
  await pill.getByRole("button", { name: "Chorus" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-part", "chorus");
  // a tap on a choice leaves the bars tucked
  await expect(page.locator("html")).toHaveAttribute("data-tuck", "1");
  await pill.getByRole("button", { name: "Solo" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-sing", "solo");
  await expect(pill.getByRole("group", { name: "My part" })).toBeHidden();
  // the pill sits on a band of the page's colour, so the lines don't show round it
  const band = await page.evaluate(() => {
    const b = getComputedStyle(document.getElementById("tuck"), "::before");
    return { bg: b.backgroundColor, page: getComputedStyle(document.body).backgroundColor, top: document.getElementById("tuck").getBoundingClientRect().top };
  });
  expect(band.bg).toBe(band.page);
  // every choice is a 44 px target
  for (const b of await pill.getByRole("button").all()) if (await b.isVisible()) expect((await b.boundingBox()).height).toBeGreaterThanOrEqual(44);
  // a text without the marks: its name, as before
  await page.evaluate(() => document.documentElement.removeAttribute("data-tuck"));
  await readText(page, "a1");
  await page.evaluate(() => scrollBy(0, 700));
  await page.evaluate(() => document.documentElement.setAttribute("data-tuck", "1"));
  await expect(page.locator("#tks")).toBeHidden();
  await expect(page.locator("#tkb")).toBeVisible();
});

// The bars tucked while the heading is still on screen (Satish, 2026-12-12, an iPhone): the choices under the heading
// are in sight, so the pill is the text's name, as in any text, not the choices a second time; once they have gone
// under the pill, the pill is the choices
test("the singing choices are never on the screen twice: the pill shows them only once the heading's have gone under it @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS.marathi);
  await readText(page, VANDE);
  const own = page.locator(`#${VANDE} > .sing`);
  // the text's own choices a little under the pill's place
  await page.evaluate((id) => {
    const s = document.querySelector("#" + id + " > .sing");
    scrollBy(0, s.getBoundingClientRect().top - 150);
  }, VANDE);
  await page.evaluate(() => document.documentElement.setAttribute("data-tuck", "1"));
  await expect(own).toBeInViewport();
  await expect(page.locator("html")).not.toHaveAttribute("data-who-pin", "");
  await expect(page.locator("#tks")).toBeHidden();
  await expect(page.locator("#tkb")).toBeVisible();
  // scrolled on, the text's own under the pill: the pill is the choices
  await page.evaluate(() => scrollBy(0, 200));
  await expect(page.locator("html")).toHaveAttribute("data-who-pin", "");
  await expect(page.locator("#tks")).toBeVisible();
  await expect(page.locator("#tkb")).toBeHidden();
  // and back: the choices once more
  await page.evaluate(() => scrollBy(0, -200));
  await expect(page.locator("html")).not.toHaveAttribute("data-who-pin", "");
  await expect(page.locator("#tks")).toBeHidden();
});

// A computer's bars never tuck: once the heading has gone under the top bar, the singing pill shows under it, over the
// text's column
test("on a computer the singing pill shows under the top bar once the heading has scrolled away @chromium-only", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openSite(page, SETUPS.marathi);
  await readText(page, VANDE);
  await expect(page.locator("html")).toHaveAttribute("data-rail", "1");
  await page.locator(`#${VANDE} header`).scrollIntoViewIfNeeded();
  await page.evaluate(() => scrollTo(0, 0));
  await page.evaluate((id) => document.getElementById(id).scrollIntoView(), VANDE);
  await expect(page.locator("#tks")).toBeHidden();
  await page.evaluate(() => scrollBy(0, 700));
  await expect(page.locator("html")).toHaveAttribute("data-who-pin", "");
  const pill = page.locator("#tks");
  await expect(pill).toBeVisible();
  await expect(page.locator("#tkb")).toBeHidden();
  const [p, col, bar] = await page.evaluate(
    (id) => [
      document.getElementById("tks").getBoundingClientRect().toJSON(),
      document.getElementById(id).getBoundingClientRect().toJSON(),
      document.querySelector("body > .bar").getBoundingClientRect().toJSON(),
    ],
    VANDE,
  );
  // under the top bar, and centred over the text, not the whole screen
  expect(p.top).toBeGreaterThanOrEqual(bar.bottom - 1);
  expect(Math.abs(p.left + p.width / 2 - (col.left + col.width / 2))).toBeLessThan(40);
  await pill.getByRole("button", { name: "Solo" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-sing", "solo");
  if (process.env.WHO_SHOTS) await page.screenshot({ path: `${process.env.WHO_SHOTS}/computer-pinned.png` });
});

test("the Reading sheet has the singing choices in a marked text only @chromium-only", async ({ page }) => {
  await openSite(page, SETUPS.marathi);
  await readText(page, VANDE);
  await page.evaluate(() => document.getElementById("rsb").click());
  const sheet = page.locator("#rsh");
  await expect(sheet.getByRole("group", { name: "Singing" })).toBeVisible();
  await sheet.getByRole("group", { name: "My part" }).getByRole("button", { name: "Lead" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-part", "lead");
  await expect(page.locator(`#${VANDE} .sing button[data-part="lead"]`)).toHaveAttribute("aria-pressed", "true");
  await sheet.getByRole("group", { name: "Singing" }).getByRole("button", { name: "Solo" }).click();
  await expect(sheet.getByRole("group", { name: "My part" })).toBeHidden();
});

/** The printout of Vande Ganapati alone, as a print link makes it (layout: as, one language; side, both) */
async function printVande(page, prefs, layout = "as") {
  await stubPrint(page);
  await openSite(page, prefs, { hash: `?print=${layout}&t=${VANDE}` });
  await page.waitForFunction(() => window.__printed > 0, null, { timeout: 20_000 });
  await page.emulateMedia({ media: "print" });
}

// On paper a bhajan prints whole, as its solo singer sings it (Satish, 2026-12-11; js/text/printed-solo.js): every verse
// as written, numbered, no one named, no refrain box and no cues, the lines everyone sings red; in whichever view the
// page is. वंदे गणपति has "solo: every-line", so every line of its file prints.
for (const sing of ["group", "solo"])
  test(`printed in the ${sing} view: whole, as the solo sings it, numbered, everyone's lines red @chromium-only`, async ({ page }) => {
    await printVande(page, { ...SETUPS.marathi, sing });
    const pv = page.locator("#pv .pvs");
    await expect(pv).toHaveCount(1);
    // no key, no labels, no chorus line stepped in, no refrain box, no cues
    await expect(page.locator("#pv .pvwkey, #pv .pvtog, #pv [class*='pvw-'], #pv .pvwcell, #pv .pvref, #pv .pvnote")).toHaveCount(0);
    const lines = (await pv.locator(".pvl").allTextContents()).map((l) =>
      l
        .replace(/\u200b/g, "")
        .replace(/\s+/g, " ")
        .trim(),
    );
    expect(lines[0]).toBe("वंदे गणपति विघ्नविनाशन, हे लंबोदर गजानना ।");
    // the file's every line (solo: every-line), its verses numbered in order
    expect(lines.length).toBe(17);
    expect(lines.filter((l) => /॥ [१-९] ॥$/.test(l)).map((l) => l.slice(-3, -2))).toEqual(["१", "२", "३"]);
    // (the ending, the last two lines everyone sings, is no verse: no number)
    // everyone's lines (and the chorus's, kept here) red, the lead's not
    const red = await pv.locator(".pvl.pvall").count();
    expect(red).toBeGreaterThan(0);
    expect(red).toBeLessThan(lines.length);
  });

test("printed side by side: whole beside its English, no one named @chromium-only", async ({ page }) => {
  await printVande(page, SETUPS.both, "side");
  await expect(page.locator("#pv .pvwkey, #pv .pvtog, #pv [class*='pvw-'], #pv .pvwcell")).toHaveCount(0);
  const rows = await page.locator("#pv .pvs tr.pvrow").evaluateAll((rs) => rs.map((r) => r.textContent.replace(/\s+/g, " ").trim()));
  expect(rows).toHaveLength(17);
  expect(rows[0]).toContain("Vande Ganapati Vighnavinashan, He Lambodar Gajanana");
});

// Pictures for a person to look at (not compared): WHO_SHOTS=<folder> npx playwright test who-sings
test("pictures: phone, iPad and computer @chromium-only", async ({ browser }) => {
  test.skip(!process.env.WHO_SHOTS, "only when WHO_SHOTS names a folder");
  for (const [name, w, h, prefs] of [
    ["phone", 390, 844, { ...SETUPS.marathi, part: "chorus" }],
    ["ipad", 834, 1194, { ...SETUPS.both, part: "chorus" }],
    ["computer", 1440, 900, { ...SETUPS.both, cols: 2, part: "lead" }],
    ["phone-dark", 390, 844, { ...SETUPS.both, th: "dark", part: "lead" }],
  ]) {
    // each in a browser of its own: a page keeps the settings it saved
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce", serviceWorkers: "block" });
    const page = await ctx.newPage();
    await openSite(page, prefs);
    await readText(page, VANDE);
    await page.locator(`#${VANDE} header`).scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${process.env.WHO_SHOTS}/${name}.png` });
    // and scrolled on, the bars tucked away: the pill
    await page.evaluate(() => scrollBy(0, 700));
    await page.evaluate(() => document.documentElement.setAttribute("data-tuck", "1"));
    await page.screenshot({ path: `${process.env.WHO_SHOTS}/${name}-scrolled.png` });
    await ctx.close();
  }
  // and the printout, one page of it
  const ctx = await browser.newContext({ viewport: { width: 816, height: 1056 }, serviceWorkers: "block" });
  const page = await ctx.newPage();
  await printVande(page, SETUPS.marathi);
  await page.locator("#pv").screenshot({ path: `${process.env.WHO_SHOTS}/print.png` });
  await ctx.close();
});
