// @ts-check
// A bhajan marked with who sings ([lead], [chorus], [together]), as it is printed (Satish, 2026-12-10): on paper, as in
// every printed bhajan book (Sai, ISKCON, Gita Press, a भजनी मालिका), each line once and no one named: the group knows
// that the chorus repeats the lead. The refrain once at the top, the verses numbered, and after each verse the refrain's
// cue, as an aarti prints; so the text is given back as an aarti is written (refrain: every-verse, a [dhrupad] block,
// then the stanzas), and the app's printout (js/text/content.js, js/print/compose.js) and the printed book
// (tests/tools/book/build.mjs) print it as they print an aarti. One rule for both, so they never differ.
//
// The rule, phrase by phrase (a phrase: the words between commas, or between dandas inside a line):
// - the refrain is the first block, or the first n with "refrain-blocks: n", or the first block's first n lines with
//   "refrain-lines: n", the rest of that block being the first verse (वंदे गणपति विघ्नविनाशन, then रिद्धि सिद्धि के
//   दाता तुम हो in the same block); [once] blocks before it are an opening,
//   printed once above the refrain (गाइये गणपति जगवंदन, before its dhrupad शंकर सुवन भवानी नंदन, गाइये गणपति जगवंदन);
// - a line already sung (by the lead, then the chorus, then everyone, or a line that leads back to the refrain) is
//   printed once, where it is first sung: a line whose phrases have all been sung before is left out, and a line that
//   starts with phrases sung before and goes on with new ones (रिद्धि सिद्धि के दाता तुम हो, हे शशिशेखर नंदना after
//   रिद्धि सिद्धि के दाता तुम हो) keeps its new part only. Once a line's new words start, the rest of it is printed as
//   written, a phrase heard before included (मंगल मूर्ती मोरया । गणपती बाप्पा मोरया): nothing is cut from inside a line.
//   The English line keeps the same phrases (every line of such a text has as many phrases in English as in the
//   original, which parseText checks);
// - a block with nothing new is left out, and the verses are numbered from 1;
// - each line ends with a danda, a block's last with a double one (। ॥, | || in English).
// No word is changed or moved: tests/unit/printed-once.test.mjs checks that every phrase of the text is printed, once,
// in the order it is first sung.

/**
 * @typedef {import("./format.js").Text} Text
 * @typedef {import("./format.js").TextLine} TextLine
 * @typedef {import("./format.js").Block} Block
 */

// a line's end marks, and the marks between its phrases (a comma, or a danda with spaces round it inside the line)
var END = { orig: /\s*[।॥]+\s*$/, en: /\s*\|+\s*$/ };
var BETWEEN = { orig: /(,\s*|\s+[।॥]+\s+)/, en: /(,\s*|\s+\|+\s+)/ };

/**
 * A line's phrases, as written (its ¦ break marks kept), without its end marks.
 * @param {string} s @param {"orig" | "en"} side @returns {string[]}
 */
export function phrases(s, side) {
  var parts = s.replace(END[side], "").split(BETWEEN[side]);
  /** @type {string[]} */
  var out = [];
  for (var i = 0; i < parts.length; i += 2) if (parts[i].replace(/¦/g, "").trim()) out.push(parts[i].trim());
  return out;
}

/** a phrase as it is compared: its words only @param {string} p */
function key(p) {
  return p.replace(/¦/g, "").replace(/\s+/g, " ").trim();
}

/** whether a text is marked with who sings @param {Text} t */
export function marked(t) {
  return t.blocks.some(function (b) {
    return b.lines.some(function (l) {
      return !!l.who;
    });
  });
}

/**
 * The text as it is printed: a bhajan marked with who sings as an aarti is written; any other text as it is.
 * @param {Text} t
 * @returns {Text}
 */
export function printedOnce(t) {
  if (!marked(t)) return t;
  var n = t.refrainBlocks || 1,
    /** @type {Record<string, boolean>} */
    seen = {};
  /** the lines of some blocks, each phrase printed once @param {Block[]} bs @returns {TextLine[]} */
  function once(bs) {
    /** @type {TextLine[]} */
    var out = [];
    bs.forEach(function (b) {
      b.lines.forEach(function (l) {
        var o = phrases(l.orig, "orig"),
          e = phrases(l.en, "en"),
          // the line from its first phrase not sung before
          from = o.findIndex(function (p) {
            return !seen[key(p)];
          }),
          keep = o.map(function (_, i) {
            return from >= 0 && i >= from;
          });
        o.forEach(function (p) {
          seen[key(p)] = true;
        });
        if (keep.indexOf(true) < 0) return;
        /** @param {string} s @param {string[]} ps @param {"orig" | "en"} side */
        var write = function (s, ps, side) {
          // a whole line as written; a part of one, its phrases joined as the text joins them (with a comma)
          if (keep.indexOf(false) < 0) return s.replace(END[side], "").trim().replace(/,$/, "");
          return ps
            .filter(function (_, i) {
              return keep[i];
            })
            .map(function (p) {
              return p.replace(/^¦/, "");
            })
            .join(", ");
        };
        out.push({ orig: write(l.orig, o, "orig"), en: write(l.en, e, "en"), rf: false });
      });
    });
    // a danda after each line, a double one after the last
    out.forEach(function (l, i) {
      var last = i === out.length - 1;
      l.orig += last ? " ॥" : " ।";
      l.en += last ? " ||" : " |";
    });
    return out;
  }
  // an opening sung once before the refrain ([once] blocks first in the file: गाइये गणपति जगवंदन before its dhrupad)
  var lead = 0;
  while (t.blocks[lead] && t.blocks[lead].kind === "once") lead++;
  /** @type {Block[]} */
  var blocks = [];
  t.blocks.slice(0, lead).forEach(function (b) {
    var ls = once([b]);
    // it leads into the refrain, so it ends with a single danda
    ls.forEach(function (l) {
      l.orig = l.orig.replace(/ ॥$/, " ।");
      l.en = l.en.replace(/ \|\|$/, " |");
    });
    if (ls.length) blocks.push({ kind: "once", lines: ls });
  });
  /** @type {Block[]} */
  var rest = t.blocks.slice(lead + n);
  if (t.refrainLines) {
    var b0 = t.blocks[lead];
    blocks.push({ kind: "dhrupad", lines: once([Object.assign({}, b0, { lines: b0.lines.slice(0, t.refrainLines) })]) });
    rest.unshift(Object.assign({}, b0, { lines: b0.lines.slice(t.refrainLines) }));
  } else blocks.push({ kind: "dhrupad", lines: once(t.blocks.slice(lead, lead + n)) });
  var v = 0;
  rest.forEach(function (b) {
    var ls = once([b]);
    if (ls.length) blocks.push({ kind: "stanza", n: ++v, lines: ls });
  });
  // the same text otherwise, numbered by the app (its own numbers are for the blocks as sung), its refrain every verse
  /** @type {any} */
  var out = Object.assign({}, t, { refrain: "every-verse", blocks: blocks });
  delete out.stanzaNumbers;
  delete out.refrainBlocks;
  delete out.refrainLines;
  return /** @type {Text} */ (out);
}
