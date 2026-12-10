// Every text in Kannada, Telugu and Gujarati letters (Settings → Main language): the text is written once, in Devanagari,
// and js/render.js (SCR) moves each letter across as the page loads. These tests run that very code over every line of
// every text: each letter lands on a real letter of the chosen script, comes back to the same Devanagari (for the
// English spelling and search), and is in every font the site sets that script in (fonts/). The same for the Devanagari
// itself, in its fonts. And a few spellings found wrong in the texts (2026-12-10) stay put right.
import { describe, expect, test } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { brotliDecompressSync } from "node:zlib";
import vm from "node:vm";

const ROOT = new URL("../../", import.meta.url);
const TEXTS = new URL("content/texts/", ROOT);
const texts = readdirSync(TEXTS)
  .filter((f) => f.endsWith(".txt"))
  .map((f) => {
    const [head, body] = readFileSync(new URL(f, TEXTS), "utf8").split("\n---\n");
    const lines = body.split("\n").filter((l) => /[ऀ-ॿ]/.test(l) && !l.startsWith("["));
    return { id: f.replace(/\.txt$/, ""), vedic: f.startsWith("vedic-"), head, lines: lines.map((l) => l.replace(/¦/g, "")) };
  });

// js/render.js as the page runs it, with the script chosen in the saved settings
function scrFor(ind) {
  const store = { "aarti2-prefs": JSON.stringify({ ind }) };
  const ctx = {
    localStorage: { getItem: (k) => store[k] ?? null, setItem() {} },
    location: { search: "", pathname: "/", hash: "" },
    history: { replaceState() {} },
    document: { documentElement: { setAttribute() {} }, querySelectorAll: () => [] },
    NodeFilter: {},
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(readFileSync(new URL("js/render.js", ROOT), "utf8"), ctx);
  return ctx.SCR;
}

// The characters a font maps (its cmap), read from the .woff2 file: the tables are one Brotli stream, and the cmap is
// never transformed (https://www.w3.org/TR/WOFF2/), so no font library is needed.
function cmapOf(file) {
  const b = readFileSync(new URL("fonts/" + file, ROOT));
  const n = b.readUInt16BE(12);
  let p = 48;
  const base128 = () => {
    let v = 0;
    for (let i = 0; i < 5; i++) {
      const x = b[p++];
      v = v * 128 + (x & 0x7f);
      if (!(x & 0x80)) return v;
    }
    throw new Error("bad UIntBase128");
  };
  const tables = [];
  for (let i = 0; i < n; i++) {
    const flags = b[p++],
      tag = flags & 0x3f,
      version = flags >> 6;
    if (tag === 63) p += 4;
    const orig = base128();
    // glyf and loca (10, 11) are transformed unless version 3; any other table only when version is not 0
    const transformed = tag === 10 || tag === 11 ? version !== 3 : version !== 0;
    tables.push({ tag, length: transformed ? base128() : orig });
  }
  const data = brotliDecompressSync(b.subarray(p, p + b.readUInt32BE(20)));
  let at = 0,
    cmap = null;
  for (const t of tables) {
    if (t.tag === 0) cmap = data.subarray(at, at + t.length);
    at += t.length;
  }
  const has = new Set();
  const subs = cmap.readUInt16BE(2);
  for (let i = 0; i < subs; i++) {
    const plat = cmap.readUInt16BE(4 + i * 8),
      enc = cmap.readUInt16BE(6 + i * 8),
      s = cmap.subarray(cmap.readUInt32BE(8 + i * 8));
    if (!(plat === 0 || (plat === 3 && (enc === 1 || enc === 10)))) continue;
    const format = s.readUInt16BE(0);
    if (format === 4) {
      const segs = s.readUInt16BE(6) / 2;
      for (let k = 0; k < segs; k++) {
        const end = s.readUInt16BE(14 + k * 2),
          start = s.readUInt16BE(16 + segs * 2 + k * 2),
          delta = s.readUInt16BE(16 + segs * 4 + k * 2),
          roAt = 16 + segs * 6 + k * 2,
          ro = s.readUInt16BE(roAt);
        for (let c = start; c <= end && c !== 0xffff; c++) {
          const g = ro ? s.readUInt16BE(roAt + ro + (c - start) * 2) : c;
          if (g && (ro ? (g + delta) & 0xffff : (c + delta) & 0xffff)) has.add(c);
        }
      }
    } else if (format === 12) {
      const groups = s.readUInt32BE(12);
      for (let k = 0; k < groups; k++) {
        const start = s.readUInt32BE(16 + k * 12),
          end = s.readUInt32BE(20 + k * 12);
        for (let c = start; c <= end; c++) has.add(c);
      }
    }
  }
  return has;
}

// the letters a line needs from a script's font: its own letters and the marks kept as they are (dandas, svaras);
// spaces, Latin and digits come from the site's other faces
const needs = (s) => [...s].filter((c) => /[ऀ-෿᳐-᳿]/.test(c));

const SCRIPTS = {
  kn: { block: [0x0c80, 0x0cff], fonts: /kannada\.woff2$/ },
  te: { block: [0x0c00, 0x0c7f], fonts: /telugu\.woff2$/ },
  gu: { block: [0x0a80, 0x0aff], fonts: /gujarati\.woff2$/ },
};
const KEPT = new Set([..."।॥॒॑᳚"]);
const FONTS = readdirSync(new URL("fonts/", ROOT));

describe("the texts in Kannada, Telugu and Gujarati letters", () => {
  test("there are texts and fonts to check", () => {
    expect(texts.length).toBeGreaterThan(15);
    for (const k of Object.keys(SCRIPTS)) expect(FONTS.filter((f) => SCRIPTS[k].fonts.test(f)).length, k).toBeGreaterThan(1);
  });
  for (const [k, S] of Object.entries(SCRIPTS))
    describe(k, () => {
      const SCR = scrFor(k);
      const fonts = FONTS.filter((f) => S.fonts.test(f)).map((f) => [f, cmapOf(f)]);
      test("every letter lands on a letter of the script (or a danda or svara mark kept as it is)", () => {
        const wrong = new Set();
        for (const t of texts)
          for (const l of t.lines)
            for (const c of needs(SCR.to(l))) {
              const n = c.codePointAt(0);
              if (!(n >= S.block[0] && n <= S.block[1]) && !KEPT.has(c)) wrong.add(`${c} (U+${n.toString(16)}) in ${t.id}`);
            }
        expect([...wrong]).toEqual([]);
      });
      test("and comes back to the same Devanagari (the English spelling and search read it so)", () => {
        const wrong = [];
        for (const t of texts)
          for (const l of t.lines) {
            // in Kannada and Telugu ॐ is written ಓಂ / ఓం, so a bare ओं comes back as ॐ, which looks the same (the Pavamana
            // Suktam's हरिः ओं)
            const back = k === "gu" ? l : l.replace(/ओं(?![ऀ-ॿ])/g, "ॐ");
            if (SCR.from(SCR.to(l)) !== back) wrong.push(`${t.id}: ${l}`);
          }
        expect(wrong).toEqual([]);
      });
      for (const [f, has] of fonts)
        test(`every letter is in ${f}`, () => {
          const missing = new Set();
          for (const t of texts) for (const l of t.lines) for (const c of needs(SCR.to(l))) if (!has.has(c.codePointAt(0))) missing.add(`${c} in ${t.id}`);
          expect([...missing]).toEqual([]);
        });
    });
});

describe("the texts in Devanagari", () => {
  // Tiro Devanagari Marathi sets the texts in Traditional, Tiro Devanagari Sanskrit the Vedic chants; the Noto faces both
  const DEVA = [
    ["noto-sans-deva-devanagari.woff2", () => true],
    ["noto-serif-deva-devanagari.woff2", () => true],
    ["tiro-marathi-devanagari.woff2", (t) => !t.vedic],
    ["tiro-sanskrit-devanagari.woff2", (t) => t.vedic],
  ];
  for (const [f, used] of DEVA)
    test(`every letter is in ${f}`, () => {
      const has = cmapOf(f),
        missing = new Set();
      for (const t of texts.filter(used)) for (const l of t.lines) for (const c of needs(l)) if (!has.has(c.codePointAt(0))) missing.add(`${c} in ${t.id}`);
      expect([...missing]).toEqual([]);
    });
  test("no Latin letter or keyboard colon inside a word (a visarga is ः, not :)", () => {
    const wrong = [];
    for (const t of texts) for (const l of t.lines) if (/[ऀ-ॿ][:A-Za-z]|[:A-Za-z][ऀ-ॿ]/.test(l.replace(/[॒॑]/g, ""))) wrong.push(`${t.id}: ${l}`);
    expect(wrong).toEqual([]);
  });
  // checked against the metre, the meaning and the usual printed texts (2026-12-10)
  const FIXED = [
    ["मर्नीं", "मनीं (the metre and the word)"],
    ["दिन-वत्सला", "दीन-वत्सला (kind to the humble)"],
    ["किर्ती", "कीर्ती"],
    ["पिताम्बर", "पीताम्बर (पीत, yellow)"],
    ["विष्णुपत्नी च धीमही", "विष्णुपत्न्यै च धीमहि"],
  ];
  test("spellings put right stay right", () => {
    const wrong = [];
    for (const t of texts)
      for (const l of t.lines) {
        for (const [bad, good] of FIXED) if (l.includes(bad)) wrong.push(`${t.id}: ${bad} → ${good}`);
        // रूप and its compounds have a long ū; निरुपम (nir-upama) and गुरुपद (guru-pada) are other words
        for (const w of l.match(/[ऀ-ॿ]*रुप[ऀ-ॿ]*/g) || []) if (!/निरुप|गुरुप|रुपरि/.test(w)) wrong.push(`${t.id}: ${w} → ${w.replace("रुप", "रूप")}`);
      }
    expect(wrong).toEqual([]);
  });
});
