// @ts-check
// The text file format: one plain-text file per text in content/texts/ (see "How to add a text" in README.md).
// parseText() reads a file into a Text; formatText() writes one back (parseText(formatText(t)) gives t again).
// Pure functions only: no page, no fetch, so the unit tests (tests/unit/format.test.mjs) run them in Node.
//
// A file is a header, a line "---", then blocks separated by blank lines:
//
//   id: aarti-sukhkarta                 header: "name: value", one per line: everything about the text (where it
//   title: सुखकर्ता दुःखहर्ता              stands in the Library is content/library.json's)
//   …
//   ---
//   [dhrupad]                           a block starts with its name in brackets
//   जय देव जय देव, जय मंगल मूर्ती ।       then its lines: the original line,
//   Jai Dev Jai Dev, Jai Mangal Murti |   then its everyday English line
//
// The words are kept exactly as written: nothing is trimmed, normalised or corrected. In a line, "¦" marks a
// place where a long line may break (shown as a zero-width space) and " // " a place where it always breaks
// (shown as a line break); toHtml() makes that change and toMarks() undoes it.
//
// Who sings (Satish, 2026-11-24: the bhajans as recorded, lead and chorus taking turns): "[lead]", "[chorus]" or
// "[together]" between line pairs, like "[refrain]", says who sings the pairs after it, up to the next one. A text
// with one has them throughout: every line pair after one in its own block, so no line is left unsaid. The words come
// from viveka-model's checked words-as-sung (sung.json), written out with the site's own spelling.

/**
 * @typedef {"lead" | "chorus" | "together"} Who   who sings a line: the lead singer, the chorus, or all of them
 * @typedef {{ orig: string, en: string, rf: boolean, who?: Who }} TextLine
 *   one line pair as written in the file; rf: after [refrain] in its block (shown as a refrain line); who: in a text
 *   marked with who sings, after [lead], [chorus] or [together]
 * @typedef {{ mr: string, en: string }} Pair
 * @typedef {{ role: "author" | "attributed" | "compiled" | "source" | "traditional", who?: string, also?: string,
 *   detail?: Pair }} TextCredit
 *   who or what a text comes from (its header's "credit"): the role, the key of a person or a source in
 *   content/credits.json, another person it is also credited to, and what only this text says
 * @typedef {{ kind: "dhrupad" | "dhrupad-repeated" | "stanza" | "note" | "once", n?: number, para?: boolean, bold?: boolean,
 *   note?: Pair, lines: TextLine[] }} Block
 * @typedef {{
 *   id: string, title: string, titleEn: string, language: string, lines?: number, letters?: number,
 *   legacyId?: string, lineIds?: string, lineIdExceptions?: Record<string, string>,
 *   refrain: "every-verse" | "always" | "none", refrainFirst?: boolean, layout?: "prose" | "lines", stanzaNumbers?: "as-written", refrainBlocks?: number, refrainLines?: number, solo?: "every-line", partName?: string,
 *   credit?: TextCredit, versionName?: string, recording?: string,
 *   blocks: Block[]
 * }} Text
 */

import { phrases } from "./printed-once.js";

// Header fields: [name in the file, property of Text, required]. Also the order formatText() writes them in.
/** @type {[string, keyof Text, boolean][]} */
const FIELDS = [
  ["id", "id", true],
  ["title", "title", true],
  ["title-en", "titleEn", true],
  ["language", "language", true],
  ["legacy-id", "legacyId", false],
  ["line-ids", "lineIds", false],
  ["line-id-exceptions", "lineIdExceptions", false],
  ["refrain", "refrain", false],
  ["refrain-before-first", "refrainFirst", false],
  ["layout", "layout", false],
  ["stanza-numbers", "stanzaNumbers", false],
  // a text marked with who sings, printed (js/text/printed-once.js): its refrain is its first n blocks, not just the first
  ["refrain-blocks", "refrainBlocks", false],
  // or its first n lines, when the first block goes on with the first verse (वंदे गणपति विघ्नविनाशन)
  ["refrain-lines", "refrainLines", false],
  // a text marked with who sings whose Solo shows every line, the chorus's too (Satish, 2026-12-10: वंदे गणपति only)
  ["solo", "solo", false],
  ["part-name", "partName", false],
  // who or what it comes from (CREDIT below): "author samarth-ramdas", "source rigveda | मण्डल ९ | Mandala 9"
  ["credit", "credit", false],
  // a text sung in more than one way (content/library.json "versions"): what this one is called on the switch between
  // them, "name | English name", like "तुलसीदास | Tulsidas" and "प्रचलित | Popular"
  ["version-name", "versionName", false],
  ["recording", "recording", false],
  // written by npm run texts (tests/tools/texts.mjs), never by hand: the line pairs in the file, and the letters said
  // as it is chanted (js/core/timing.js chantedLetters), which a text's time is counted from; the unit tests check both
  ["lines", "lines", false],
  ["letters", "letters", false],
];
// A recording of the text to hear (Satish, 2026-11-11): YouTube only, a watch link with, when the text starts later
// in the video, its second (t=…), checked against the recording; two or more separated by ", "
export const RECORDING = /^\[([^\]]+)\]\((https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}(?:&t=\d+)?)\)$/;
// A text's credit (Satish, 2026-11-15: one line for all of it): its role; unless traditional, the key of a person
// (a source's, with source) in content/credits.json; with author, ", also" another person it is also credited to; and
// what only this text says, " | Marathi | English", in brackets after the name (in place of a person's time), or, in a
// compilation, going on from it. "author samarth-ramdas", "author vishnudas-nama, also namdev", "attributed
// adi-shankara", "source rigveda | मण्डल ९ | Mandala 9", "compiled namdev | व संस्कृत स्तोत्रे | and Sanskrit verses",
// "traditional". A key is lower case and hyphens, as in credits.json.
const KEY = "([a-z0-9]+(?:-[a-z0-9]+)*)";
export const CREDIT = new RegExp(
  "^(?:traditional|(author|attributed|compiled|source) " + KEY + "(?:, also " + KEY + ")?(?: \\| ([^|]*[^|\\s]) \\| (\\S[^|]*))?)$",
);
export const LANGUAGES = ["mr", "hi", "sa", "te", "kn", "ta"];
const REFRAINS = ["every-verse", "always", "none"];
// Letters of the Indian scripts (Devanagari to Malayalam, Vedic extensions): an original line has at least one,
// an English line none, so a missing or swapped line is caught
const INDIC = /[ऀ-෿᳐-᳿꣠-ꣿ]/;
const ZWSP = "​";
/** @type {Who[]} */
export const WHO = ["lead", "chorus", "together"];

/** "¦" → zero-width space, " // " → <br>, after & < > are written as HTML entities. */
export function toHtml(/** @type {string} */ s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/ \/\/ /g, "<br>")
    .replace(/¦/g, ZWSP);
}
/** The reverse of toHtml(). */
export function toMarks(/** @type {string} */ s) {
  return s.replace(/​/g, "¦").replace(/<br>/g, " // ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

/**
 * @param {string} where
 * @param {string} msg
 */
function fail(where, msg) {
  throw new Error(where + ": " + msg);
}

/**
 * Read one text file.
 * @param {string} raw  the file's contents
 * @param {string} [name]  for error messages (the file name)
 * @returns {Text}
 */
export function parseText(raw, name) {
  var file = name || "text";
  var rows = raw.replace(/^﻿/, "").split(/\r?\n/);
  /** @type {Record<string, any>} */
  var t = { refrain: "none", blocks: [] };
  var i = 0;
  /** @type {Record<string, boolean>} */
  var seen = {};
  for (; i < rows.length && rows[i] !== "---"; i++) {
    var at = file + " line " + (i + 1);
    if (rows[i] === "") continue;
    var m = /^([a-z-]+): (.*)$/.exec(rows[i]);
    if (!m) fail(at, 'expected "name: value" in the header, or "---" to end it');
    var key = /** @type {string} */ (m && m[1]),
      val = /** @type {string} */ (m && m[2]);
    var f = FIELDS.find(function (x) {
      return x[0] === key;
    });
    if (!f) fail(at, 'unknown header field "' + key + '"');
    if (seen[key]) fail(at, '"' + key + '" given twice');
    seen[key] = true;
    var prop = /** @type {[string, keyof Text, boolean]} */ (f)[1];
    if (key === "language" && LANGUAGES.indexOf(val) < 0) fail(at, "language must be one of " + LANGUAGES.join(", "));
    if (key === "refrain" && REFRAINS.indexOf(val) < 0) fail(at, "refrain must be one of " + REFRAINS.join(", "));
    if (key === "layout" && val !== "prose" && val !== "lines") fail(at, 'layout can only be "prose" or "lines"');
    if (key === "stanza-numbers" && val !== "as-written") fail(at, 'stanza-numbers can only be "as-written"');
    if (key === "solo" && val !== "every-line") fail(at, 'solo can only be "every-line"');
    // what the text's parts are called, in both languages, for Go to (js/text/outline.js): "अनुवाकः | Anuvaka"
    if (key === "version-name" && !/^[^|]*[^|\s] \| \S[^|]*$/.test(val)) fail(at, 'version-name is "name | English name", like "प्रचलित | Popular"');
    if (key === "part-name" && !/^[^|]*[^|\s] \| \S[^|]*$/.test(val)) fail(at, 'part-name is "name | English name", like "अनुवाकः | Anuvaka"');
    if (
      key === "recording" &&
      !val.split(", ").every(function (r) {
        return RECORDING.test(r);
      })
    )
      fail(at, 'recording is "[who](https://www.youtube.com/watch?v=…)", with "&t=" and the second it starts at if not at once');
    if (key === "credit") {
      var c = CREDIT.exec(val);
      if (!c) fail(at, 'credit is "author samarth-ramdas", "source rigveda | मण्डल ९ | Mandala 9" or "traditional" (README.md, "How to add a text")');
      else if (c[3] && c[1] !== "author") fail(at, '", also" another person goes with author');
      /** @type {TextCredit} */
      var cr = { role: c && c[1] ? /** @type {TextCredit["role"]} */ (c[1]) : "traditional" };
      if (c && c[2]) cr.who = c[2];
      if (c && c[3]) cr.also = c[3];
      if (c && c[4]) cr.detail = { mr: c[4], en: c[5] };
      t[prop] = cr;
    } else if (key === "lines" || key === "letters" || key === "refrain-blocks" || key === "refrain-lines") {
      if (!/^[1-9][0-9]*$/.test(val)) fail(at, /^refrain-/.test(key) ? key + " is a whole number" : key + " is a whole number (npm run texts writes it)");
      t[prop] = Number(val);
    } else if (key === "refrain-before-first") {
      if (val !== "yes") fail(at, 'refrain-before-first can only be "yes"');
      t[prop] = true;
    } else if (key === "line-id-exceptions") {
      /** @type {Record<string, string>} */
      var ex = {};
      val.split(", ").forEach(function (p) {
        var q = /^(\S+)=(\S+)$/.exec(p);
        if (!q) fail(at, 'line-id-exceptions is a list like "s7l4=s7l4r, s7l9=s7l9b"');
        else ex[q[1]] = q[2];
      });
      t[prop] = ex;
    } else t[prop] = val;
  }
  if (i >= rows.length) fail(file, 'no "---" line after the header');
  FIELDS.forEach(function (x) {
    if (x[2] && !seen[x[0]]) fail(file, 'header field "' + x[0] + '" is missing');
  });

  /** @type {Block | null} */
  var cur = null;
  var orig = /** @type {string | null} */ (null),
    origAt = 0,
    rf = false,
    /** @type {Who | null} */ who = null,
    marked = 0,
    unmarked = 0,
    stanzas = 0;
  /** @param {number} n */
  function close(n) {
    if (orig !== null) fail(file + " line " + origAt, "an original line with no English line after it");
    if (cur && cur.kind !== "note" && !cur.lines.length) fail(file + " line " + n, "a block with no lines");
  }
  for (i++; i < rows.length; i++) {
    var r = rows[i],
      where = file + " line " + (i + 1);
    if (r === "") {
      close(i);
      cur = null;
      continue;
    }
    var h = /^\[(.*)\]$/.exec(r);
    if (h && h[1] === "refrain") {
      if (!cur || cur.kind === "note" || orig !== null) fail(where, "[refrain] goes inside a block, between line pairs");
      rf = true;
      continue;
    }
    if (h && WHO.indexOf(/** @type {Who} */ (h[1])) >= 0) {
      if (!cur || cur.kind === "note" || orig !== null) fail(where, "[" + h[1] + "] goes inside a block, between line pairs");
      who = /** @type {Who} */ (h[1]);
      continue;
    }
    if (h) {
      close(i);
      var b = h[1],
        s;
      rf = false;
      who = null;
      if (b === "dhrupad") cur = { kind: "dhrupad", lines: [] };
      else if (b === "dhrupad bold") cur = { kind: "dhrupad", bold: true, lines: [] };
      else if (b === "dhrupad repeated") cur = { kind: "dhrupad-repeated", lines: [] };
      else if (b === "once") cur = { kind: "once", lines: [] };
      else if ((s = /^(para )?([1-9][0-9]*)$/.exec(b))) {
        stanzas++;
        if (+s[2] !== stanzas) fail(where, "stanza [" + s[2] + "] should be [" + stanzas + "]");
        cur = { kind: "stanza", n: stanzas, lines: [] };
        if (s[1]) cur.para = true;
      } else if ((s = /^note: (.+) \| (.+)$/.exec(b))) cur = { kind: "note", note: { mr: s[1], en: s[2] }, lines: [] };
      else fail(where, 'unknown block "[' + b + ']"');
      t.blocks.push(cur);
      continue;
    }
    if (!cur) fail(where, "a line outside a block (a block starts with a name in brackets, like [1])");
    else if (cur.kind === "note") fail(where, "a [note] block has no lines");
    else if (orig === null) {
      if (!INDIC.test(r)) fail(where, "expected an original line (in an Indian script) here");
      orig = r;
      origAt = i + 1;
    } else {
      if (INDIC.test(r)) fail(where, "expected the everyday English line here");
      /** @type {TextLine} */
      var tl = { orig: orig, en: r, rf: rf };
      if (who) {
        tl.who = who;
        marked++;
      } else unmarked++;
      cur.lines.push(tl);
      orig = null;
    }
  }
  close(rows.length);
  if (marked && unmarked) fail(file, "a text marked with who sings has [lead], [chorus] or [together] before the first line pair of every block");
  // printed each phrase once (js/text/printed-once.js), the English line keeping the same phrases as the original
  if (marked)
    t.blocks.forEach(function (/** @type {Block} */ b) {
      b.lines.forEach(function (l) {
        if (phrases(l.orig, "orig").length !== phrases(l.en, "en").length)
          fail(file, 'a line of a text marked with who sings has as many phrases (between commas) in English as in the original: "' + l.orig + '"');
      });
    });
  if (t.refrainBlocks && !marked) fail(file, "refrain-blocks is for a text marked with who sings");
  if (t.refrainBlocks && t.refrainBlocks >= t.blocks.length) fail(file, "refrain-blocks leaves no verse after the refrain");
  if (t.refrainLines && !marked) fail(file, "refrain-lines is for a text marked with who sings");
  if (t.solo && !marked) fail(file, "solo is for a text marked with who sings");
  if (t.refrainLines && t.refrainBlocks) fail(file, "refrain-lines and refrain-blocks cannot go together");
  if (t.refrainLines) {
    var first = t.blocks.find(function (/** @type {Block} */ b) {
      return b.kind !== "once";
    });
    if (!first || t.refrainLines >= first.lines.length) fail(file, "refrain-lines leaves no verse in the first block");
  }

  // How the blocks fit the refrain pattern
  /** @type {Block[]} */
  var bl = t.blocks;
  // with refrain: every-verse, the dhrupad is the first block that is not [once] lines or a [note]
  var d = 0;
  if (t.refrain === "every-verse") while (bl[d] && (bl[d].kind === "once" || bl[d].kind === "note")) d++;
  bl.forEach(function (b, k) {
    if (b.kind === "dhrupad-repeated" && !(t.refrain === "every-verse" && k === d + 1))
      fail(file, "[dhrupad repeated] comes right after the [dhrupad] of a text with refrain: every-verse");
  });
  if (t.refrain === "every-verse") {
    if (!bl[d] || bl[d].kind !== "dhrupad" || bl[d].bold)
      fail(file, "refrain: every-verse needs a [dhrupad] block first (only [once] lines and [note]s may come before it)");
    // (a later [dhrupad bold] is a closing line said once, as in a text without a dhrupad: ॥ जय जय रघुवीर समर्थ ॥)
    bl.slice(d + 1).forEach(function (b) {
      if (b.kind === "dhrupad" && !b.bold) fail(file, "refrain: every-verse has one [dhrupad] block, the first");
    });
    bl.slice(d, d + 2).forEach(function (b) {
      if (
        b.lines.some(function (l) {
          return l.rf;
        })
      )
        fail(file, "the [dhrupad] of refrain: every-verse is all refrain: no [refrain] inside it");
    });
    if (bl[d + 1] && bl[d + 1].kind === "dhrupad-repeated" && bl[d + 1].lines.length !== bl[d].lines.length)
      fail(file, "[dhrupad repeated] needs as many lines as [dhrupad]");
  } else if (t.refrainFirst) fail(file, "refrain-before-first needs refrain: every-verse");
  return /** @type {Text} */ (t);
}

/**
 * Write a text back as a file (the reverse of parseText).
 * @param {Text} t
 * @returns {string}
 */
export function formatText(t) {
  /** @type {Record<string, any>} */
  var o = t;
  var out = [];
  FIELDS.forEach(function (f) {
    var v = o[f[1]];
    if (v === undefined || (f[0] === "refrain" && v === "none")) return;
    if (f[0] === "refrain-before-first") v = "yes";
    if (f[0] === "credit")
      v = v.who ? v.role + " " + v.who + (v.also ? ", also " + v.also : "") + (v.detail ? " | " + v.detail.mr + " | " + v.detail.en : "") : v.role;
    if (f[0] === "line-id-exceptions")
      v = Object.keys(v)
        .map(function (k) {
          return k + "=" + v[k];
        })
        .join(", ");
    out.push(f[0] + ": " + v);
  });
  out.push("---");
  t.blocks.forEach(function (b, k) {
    if (k) out.push("");
    if (b.kind === "dhrupad") out.push(b.bold ? "[dhrupad bold]" : "[dhrupad]");
    else if (b.kind === "dhrupad-repeated") out.push("[dhrupad repeated]");
    else if (b.kind === "once") out.push("[once]");
    else if (b.kind === "note") out.push("[note: " + (b.note && b.note.mr) + " | " + (b.note && b.note.en) + "]");
    else out.push("[" + (b.para ? "para " : "") + b.n + "]");
    var inRf = false,
      who = "";
    b.lines.forEach(function (l) {
      if (l.rf && !inRf) out.push("[refrain]");
      if (!l.rf && inRf) throw new Error(t.id + ": a refrain line can only be followed by refrain lines in its block");
      inRf = l.rf;
      // who sings, where it changes (a block starts afresh)
      if (l.who && l.who !== who) out.push("[" + l.who + "]");
      who = l.who || "";
      out.push(l.orig, l.en);
    });
  });
  return out.join("\n") + "\n";
}
