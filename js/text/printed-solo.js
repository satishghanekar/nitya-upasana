// @ts-check
// A bhajan marked with who sings ([lead], [chorus], [together]), as it is printed (Satish, 2026-12-11): whole, verse by
// verse as written, as the solo singer sings it ("there is no concept of dhrupad in a bhajan … it should just print the
// whole solo version"), the lines Solo leaves out on the screen left out on paper too: the chorus's own repeats
// (css/04-columns-rail.css, "Who sings"), unless the text has "solo: every-line" (वंदे गणपति), whose Solo keeps them.
// No one is named; the lines everyone sings (and, in a text keeping them, the chorus's) keep their who, so the
// printout (js/print/write.js) and the printed book (tests/tools/book/build.mjs, in Sankathara Chaturthi) print them in
// the refrain's red ("you can highlight the chorus part in red"). One rule for both, so they never differ.
// (Before, 2026-12-10, a bhajan printed as an aarti: each phrase once, its refrain in a box at the top.)

/**
 * @typedef {import("./format.js").Text} Text
 * @typedef {import("./format.js").Block} Block
 */

/** whether a text is marked with who sings @param {Text} t */
export function marked(t) {
  return t.blocks.some(function (b) {
    return b.lines.some(function (l) {
      return !!l.who;
    });
  });
}

/**
 * The text as it is printed: a bhajan marked with who sings as its solo singer sings it; any other text as it is.
 * @param {Text} t
 * @returns {Text}
 */
export function printedSolo(t) {
  if (!marked(t)) return t;
  var all = t.solo === "every-line";
  /** @type {any} */
  var out = Object.assign({}, t, {
    blocks: t.blocks
      .map(function (/** @type {Block} */ b) {
        return Object.assign({}, b, {
          lines: b.lines
            .filter(function (l) {
              return all || l.who !== "chorus";
            })
            .map(function (l) {
              // the lead's lines plain, the others with their who, printed red
              return l.who === "lead" ? { orig: l.orig, en: l.en, rf: l.rf } : l;
            }),
        });
      })
      .filter(function (/** @type {Block} */ b) {
        return b.lines.length;
      }),
  });
  // its verses numbered on paper, ॥ १ ॥ at the end of each, as an aarti's ("numbering is missing"); an ending is
  // written in the text as an unnumbered [once] block, ॥ line ॥, so the screen shows it as the paper does ("if you fix
  // the content it should look good everywhere", Satish, 2026-12-11)
  delete out.stanzaNumbers;
  return /** @type {Text} */ (out);
}
