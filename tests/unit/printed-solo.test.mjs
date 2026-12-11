// A bhajan marked with who sings, as it is printed (js/text/printed-solo.js): whole, verse by verse as written, as its
// solo singer sings it; the chorus's own lines left out as Solo leaves them out, unless the text has "solo:
// every-line"; the lines everyone sings kept marked, printed red; the verses numbered. The app's printout and the
// printed book are both built from it, so these tests are what keeps a bhajan's words on paper.
import { describe, expect, test } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { parseText } from "../../js/text/format.js";
import { marked, printedSolo } from "../../js/text/printed-solo.js";

const DIR = new URL("../../content/texts/", import.meta.url);
const texts = readdirSync(DIR)
  .filter((f) => f.endsWith(".txt"))
  .map((f) => parseText(readFileSync(new URL(f, DIR), "utf8"), f));
const bhajans = texts.filter(marked);

const HEAD = "id: x\ntitle: क\ntitle-en: K\nlanguage: hi\n";
const parse = (body, head = "") => parseText(HEAD + head + "---\n" + body);
const lines = (t) => t.blocks.flatMap((b) => b.lines.map((l) => l.orig));

describe("every bhajan marked with who sings", () => {
  test("there are some (the rest of this suite checks each)", () => {
    expect(bhajans.length).toBeGreaterThan(0);
  });
  for (const t of bhajans)
    describe(t.id, () => {
      const p = printedSolo(t);
      test("prints every line Solo shows, in order, as written: the chorus's own left out unless solo: every-line", () => {
        const shown = t.blocks.flatMap((b) => b.lines.filter((l) => t.solo === "every-line" || l.who !== "chorus").map((l) => l.orig));
        expect(lines(p)).toEqual(shown);
      });
      test("names no one, but keeps the lines everyone sings marked (printed red)", () => {
        const all = p.blocks.flatMap((b) => b.lines);
        expect(all.some((l) => l.who === "lead")).toBe(false);
        expect(all.filter((l) => l.who).length).toBe(
          t.blocks.flatMap((b) => b.lines).filter((l) => l.who && l.who !== "lead" && (t.solo === "every-line" || l.who !== "chorus")).length,
        );
      });
      test("has its verses numbered on paper (no stanza-numbers: as-written) and no refrain box", () => {
        expect(p.stanzaNumbers).toBeUndefined();
        expect(p.refrain).toBe(t.refrain);
      });
    });
});

describe("the rule", () => {
  test("the chorus's lines are left out; the lead's and everyone's kept, everyone's marked", () => {
    const t = parse("[1]\n[lead]\nक ।\nKa |\n[chorus]\nक ।\nKa |\n[together]\nख ॥\nKha ||\n");
    const p = printedSolo(t);
    expect(lines(p)).toEqual(["क ।", "ख ॥"]);
    expect(p.blocks[0].lines.map((l) => l.who)).toEqual([undefined, "together"]);
  });
  test("solo: every-line keeps the chorus's lines too", () => {
    const t = parse("[1]\n[lead]\nक ।\nKa |\n[chorus]\nक ॥\nKa ||\n", "solo: every-line\n");
    expect(lines(printedSolo(t))).toEqual(["क ।", "क ॥"]);
  });
  test("a block of the chorus's lines only is left out", () => {
    const t = parse("[1]\n[lead]\nक ॥\nKa ||\n\n[2]\n[chorus]\nक ॥\nKa ||\n");
    expect(printedSolo(t).blocks).toHaveLength(1);
  });
  test("an ending written as a [once] block stays unnumbered, its lines as written", () => {
    const t = parse("[1]\n[lead]\nक ॥\nKa ||\n\n[once]\n[together]\n॥ ख ॥\n|| Kha ||\n");
    const end = printedSolo(t).blocks[1];
    expect(end.kind).toBe("once");
    expect(end.lines.map((l) => [l.orig, l.en, l.who])).toEqual([["॥ ख ॥", "|| Kha ||", "together"]]);
  });
  test("a text not marked with who sings is printed as it is", () => {
    const t = texts.find((x) => !marked(x));
    expect(printedSolo(t)).toBe(t);
  });
});

describe("the text files it reads", () => {
  test("solo: every-line, only in a text marked with who sings", () => {
    expect(parse("[1]\n[lead]\nक ॥\nKa ||\n", "solo: every-line\n").solo).toBe("every-line");
    expect(() => parse("[1]\n[lead]\nक ॥\nKa ||\n", "solo: all\n")).toThrow(/every-line/);
    expect(() => parse("[1]\nक ॥\nKa ||\n", "solo: every-line\n")).toThrow(/marked with who sings/);
  });
  test("refrain-on-paper: after-verses, only with refrain: every-verse", () => {
    const body = "[dhrupad]\nक ॥\nKa ||\n\n[1]\nख ॥\nKha ||\n";
    expect(parse(body, "refrain: every-verse\nrefrain-on-paper: after-verses\n").refrainOnPaper).toBe("after-verses");
    expect(() => parse(body, "refrain: every-verse\nrefrain-on-paper: top\n")).toThrow(/after-verses/);
    expect(() => parse(body, "refrain-on-paper: after-verses\n")).toThrow(/every-verse/);
  });
  test("refrain-lines and refrain-blocks are no more (a bhajan prints whole)", () => {
    expect(() => parse("[1]\n[lead]\nक ॥\nKa ||\n", "refrain-lines: 1\n")).toThrow();
  });
});
