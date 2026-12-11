// The printout in every engine. Only Chromium can make a PDF (print.spec.mjs reads those back), so in Firefox and
// WebKit (Safari's engine) this checks what the printer is given: after the site's Print button, styled as the printer
// sees it (print media), only the print view (#pv) shows, it holds every text with its contents, and the page rules
// of css/15-print.css (a new page for each text, no block split) are the ones the engine uses.
import { test, expect } from "@playwright/test";
import { openSite, SETUPS, TEXT_COUNT } from "./helpers.mjs";
import { stubPrint, printFromButton, readPrintView } from "./print-helpers.mjs";

for (const W of [
  { name: "one language", prefs: SETUPS.marathi, choice: "pr1", mode: "one" },
  { name: "both side by side", prefs: SETUPS.both, choice: "pr2", mode: "side" },
]) {
  test(`the print view in this engine · ${W.name}`, async ({ page }) => {
    await stubPrint(page);
    await openSite(page, W.prefs);
    await printFromButton(page, W.choice);
    const pv = await readPrintView(page);
    expect(pv.mode).toBe(W.mode);
    expect(pv.pieces).toHaveLength(TEXT_COUNT);
    expect(pv.toc.map((t) => t.id)).toEqual(pv.pieces);
    expect(pv.blocks).toBeGreaterThan(TEXT_COUNT);
    // side by side, each line has its English beside it
    if (W.mode === "side") expect(pv.english.length).toBeGreaterThan(0);
    const got = await page.evaluate(() => {
      const pv = document.getElementById("pv");
      const css = (e) => getComputedStyle(e);
      return {
        shown: css(pv).display !== "none" && pv.getBoundingClientRect().height > 0,
        // nothing but the print view reaches the paper
        others: [...document.body.children].filter((e) => e !== pv && css(e).display !== "none").map((e) => e.id || e.tagName),
        // every text after the contents starts a new page, but a short one (an aarti), which may follow on the same page:
        // then it is one inline box, which Safari never splits (js/print/write.js SHORT)
        newPage: [...pv.querySelectorAll(":scope > section + section:not(.pvshort)")].filter(
          (s) => !/page|always/.test(css(s).breakBefore || css(s).pageBreakBefore),
        ).length,
        wholes: [...pv.querySelectorAll(".pvs.pvshort > .pvwhole")].filter((k) => css(k).display === "inline-block").length,
        shorts: pv.querySelectorAll(".pvs.pvshort").length,
        // and no block is split (a Vedic paragraph, pvflow, may run on)
        split: [...pv.querySelectorAll(".pvk:not(.pvflow), .pvt tr")].filter((k) => !/avoid/.test(css(k).breakInside || css(k).pageBreakInside)).length,
        // in one language each stanza is one inline box, which Safari never splits (a table row it does)
        boxes: [...pv.querySelectorAll(".pvcol > .pvst")].filter((k) => css(k).display !== "inline-block").length,
        // side by side, the dhrupad's cue after a verse: a cell per language, each centred in its own column and in
        // its own language (Satish, 2026-12-11)
        cues: [...pv.querySelectorAll(".pvt tr.pvcuerow")].map((tr) =>
          [...tr.cells]
            .map((td) => (css(td).textAlign === "center" ? "" : "not centred ") + (/…|॥|\|\|/.test(td.textContent || "") ? "" : "no words"))
            .join(""),
        ),
      };
    });
    expect(got.shown, "the print view shows").toBe(true);
    expect(got.others, "screen-only parts printed").toEqual([]);
    expect(got.newPage, "texts not starting a new page").toBe(0);
    expect(got.wholes, "short texts kept as one inline box").toBe(got.shorts);
    expect(got.split, "blocks that may be split").toBe(0);
    expect(got.boxes, "stanzas Safari may split").toBe(0);
    if (W.mode === "side") {
      expect(got.cues.length, "dhrupad cues side by side").toBeGreaterThan(0);
      expect(
        got.cues.filter((c) => c !== ""),
        "cues not centred in each column",
      ).toEqual([]);
    }
  });
}

// What a text prints around its stanzas: the author line with its second line apart, no "3 times" after lines already
// written out three times, and no "↻ dhrupad" between the dhrupad at the top and the first stanza
for (const W of [
  { name: "the dhrupad once", pref: 1 },
  { name: "the dhrupad after every verse", pref: 0 },
]) {
  test(`the notes around a text's stanzas · ${W.name}`, async ({ page }) => {
    await stubPrint(page);
    await openSite(page, { ...SETUPS.english, pref: W.pref });
    await printFromButton(page, "pr1");
    const got = await page.evaluate(() => {
      const sec = (id) => document.querySelector('#pv .pvs[data-sid="' + id + '"]');
      // (the blocks of its stanzas: a short text is also one block around them all, .pvwhole)
      const ks = (id) => [...sec(id).querySelectorAll(".pvk:not(.pvwhole)")].map((k) => k.textContent.replace(/\s+/g, " ").trim());
      return {
        credit: sec("a7").querySelector(".pvcr").textContent,
        ghalinEnd: ks("a8").slice(-1)[0],
        vitthalFirst: ks("a7")[0],
      };
    });
    expect(got.credit).toContain("Nama (16th century) (also credited");
    if (W.pref === 0) expect(got.ghalinEnd).not.toContain("3 times");
    else expect(got.ghalinEnd).toContain("3 times");
    // the first block: the dhrupad at the top, the first stanza and, with the dhrupad once, the one cue after it: the
    // dhrupad's opening words between dandas, as the printed book has it (Satish, 2026-12-11), no "Refrain" label
    expect(got.vitthalFirst.match(/\|\| Yei O Vitthale Majhi Maauli Ye … \|\|/g) || []).toHaveLength(W.pref === 1 ? 1 : 0);
    expect(got.vitthalFirst).not.toMatch(/↻|Refrain|sung after every verse/);
    // and the dhrupad's box ends with a plain danda, no "|| Dhr. ||" (Satish, 2026-12-11)
    expect(got.vitthalFirst).toContain("Yei O Vitthale Majhi Maauli Ye ||");
    expect(got.vitthalFirst).not.toMatch(/Dhr\./);
  });
}
