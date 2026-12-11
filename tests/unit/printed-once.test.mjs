// A bhajan marked with who sings, as it is printed (js/text/printed-once.js): each line once, no one named, the refrain
// at the top and the verses numbered, as an aarti is written. The app's printout and the printed book are both built
// from it, so these tests are what keeps every word of a bhajan on paper.
import { describe, expect, test } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { parseText } from "../../js/text/format.js";
import { marked, phrases, printedOnce } from "../../js/text/printed-once.js";

const DIR = new URL("../../content/texts/", import.meta.url);
const texts = readdirSync(DIR)
  .filter((f) => f.endsWith(".txt"))
  .map((f) => parseText(readFileSync(new URL(f, DIR), "utf8"), f));
const bhajans = texts.filter(marked);

const words = (p) => p.replace(/¦/g, "").replace(/\s+/g, " ").trim();
/** a text's phrases in the order they are first sung, each once */
const firstSung = (t) => [...new Set(t.blocks.flatMap((b) => b.lines.flatMap((l) => phrases(l.orig, "orig").map(words))))];

const HEAD = "id: x\ntitle: क\ntitle-en: K\nlanguage: hi\n";
const parse = (body, head = "") => parseText(HEAD + head + "---\n" + body);

describe("every bhajan marked with who sings", () => {
  test("there are some (the rest of this suite checks each)", () => {
    expect(bhajans.length).toBeGreaterThan(0);
  });
  for (const t of bhajans)
    describe(t.id, () => {
      const p = printedOnce(t);
      test("is written as an aarti: the refrain, then the verses numbered from 1, its refrain after every verse", () => {
        expect(p.refrain).toBe("every-verse");
        // an opening sung once may come first ([once], गाइये गणपति जगवंदन)
        const d = p.blocks.findIndex((b) => b.kind !== "once");
        expect(p.blocks[d].kind).toBe("dhrupad");
        expect(p.blocks.slice(d + 1).map((b) => [b.kind, b.n])).toEqual(p.blocks.slice(d + 1).map((_, i) => ["stanza", i + 1]));
        expect(p.blocks.length).toBeGreaterThan(d + 1);
        expect(p.stanzaNumbers).toBeUndefined();
      });
      test("after its refrain, everyone sings together only the refrain's words (a new line is the lead's, then the chorus's)", () => {
        let d = 0;
        while (t.blocks[d].kind === "once") d++;
        const n = d + (t.refrainBlocks || 1);
        // its refrain: its first blocks, or the first block's first lines (refrain-lines)
        const ref = t.refrainLines ? t.blocks[d].lines.slice(0, t.refrainLines) : t.blocks.slice(d, n).flatMap((b) => b.lines);
        const after = t.refrainLines
          ? t.blocks
              .slice(d)
              .flatMap((b) => b.lines)
              .slice(t.refrainLines)
          : t.blocks.slice(n).flatMap((b) => b.lines);
        const refrain = new Set(ref.flatMap((l) => phrases(l.orig, "orig").map(words)));
        const wrong = after.filter((l) => l.who === "together" && phrases(l.orig, "orig").some((x) => !refrain.has(words(x)))).map((l) => l.orig);
        expect(wrong).toEqual([]);
      });
      test("names no one", () => {
        expect(marked(p)).toBe(false);
      });
      test("keeps every phrase, in the order it is first sung, and adds none", () => {
        expect(firstSung(p)).toEqual(firstSung(t));
      });
      test("prints no line twice", () => {
        const lines = p.blocks.flatMap((b) => b.lines.map((l) => words(l.orig.replace(/\s*[।॥]+\s*$/, ""))));
        expect(lines.length).toBe(new Set(lines).size);
      });
      test("keeps each line's English beside it, phrase for phrase", () => {
        for (const l of p.blocks.flatMap((b) => b.lines)) expect(phrases(l.en, "en").length, l.orig).toBe(phrases(l.orig, "orig").length);
      });
      test("ends each line with a danda and each block with a double one (an opening leads into the refrain: one)", () => {
        for (const b of p.blocks)
          b.lines.forEach((l, i) => {
            const last = i === b.lines.length - 1 && b.kind !== "once";
            expect(l.orig).toMatch(last ? / ॥$/ : / ।$/);
            expect(l.en).toMatch(last ? / \|\|$/ : / \|$/);
            expect(l.orig).not.toMatch(/,\s*[।॥]$/);
          });
      });
    });
});

describe("the rule", () => {
  test("refrain-lines: n makes the first block's first n lines the refrain, and the rest of it the first verse", () => {
    const t = parse(
      "[1]\n[lead]\nक ख\nKa Kha\nग घ\nGa Gha\n[chorus]\nग घ\nGa Gha\nक ख ॥\nKa Kha ||\n\n[2]\n[lead]\nच छ ॥\nCha Chha ||\n",
      "refrain-lines: 1\n",
    );
    const p = printedOnce(t);
    expect(p.blocks.map((b) => [b.kind, b.n, b.lines.map((l) => l.orig)])).toEqual([
      ["dhrupad", undefined, ["क ख ॥"]],
      ["stanza", 1, ["ग घ ॥"]],
      ["stanza", 2, ["च छ ॥"]],
    ]);
    expect(p.refrainLines).toBeUndefined();
  });
  test("[once] blocks first are an opening, printed once above the refrain, ending with a single danda", () => {
    const t = parse("[once]\n[together]\nक ख\nKa Kha\n\n[1]\n[together]\nग घ, ¦क ख ॥\nGa Gha, ¦Ka Kha ||\n\n[2]\n[lead]\nच छ ॥\nCha Chha ||\n");
    expect(printedOnce(t).blocks.map((b) => [b.kind, b.lines.map((l) => l.orig)])).toEqual([
      ["once", ["क ख ।"]],
      ["dhrupad", ["ग घ, ¦क ख ॥"]],
      ["stanza", ["च छ ॥"]],
    ]);
  });
  test("a line sung by the lead, the chorus and everyone prints once; a block with nothing new is left out", () => {
    const t = parse(
      "[1]\n[lead]\nक ख\nKa Kha\n[chorus]\nक ख ॥\nKa Kha ||\n\n" +
        "[2]\n[lead]\nग घ\nGa Gha\n[chorus]\nग घ\nGa Gha\n[together]\nक ख ॥\nKa Kha ||\n\n" +
        "[3]\n[together]\nक ख\nKa Kha\nग घ ॥\nGa Gha ||\n",
    );
    const p = printedOnce(t);
    expect(p.blocks.map((b) => b.lines.map((l) => l.orig))).toEqual([["क ख ॥"], ["ग घ ॥"]]);
    expect(p.blocks.map((b) => b.lines.map((l) => l.en))).toEqual([["Ka Kha ||"], ["Ga Gha ||"]]);
  });
  test("a line that starts with phrases sung before keeps its new part, its English likewise", () => {
    const t = parse("[1]\n[lead]\nक ख ॥\nKa Kha ||\n\n[2]\n[lead]\nग घ\nGa Gha\n[chorus]\nग घ, ¦च छ ॥\nGa Gha, ¦Cha Chha ||\n");
    expect(printedOnce(t).blocks[1].lines.map((l) => [l.orig, l.en])).toEqual([
      ["ग घ ।", "Ga Gha |"],
      ["च छ ॥", "Cha Chha ||"],
    ]);
  });
  test("once a line's new words start, the rest of it is printed as written, a phrase heard before included", () => {
    const t = parse("[1]\n[lead]\nक ख, ग घ\nKa Kha, Ga Gha\n[chorus]\nच छ । ग घ ॥\nCha Chha | Ga Gha ||\n\n[2]\n[lead]\nज झ ॥\nJa Jha ||\n");
    expect(printedOnce(t).blocks[0].lines.map((l) => l.orig)).toEqual(["क ख, ग घ ।", "च छ । ग घ ॥"]);
  });
  test("refrain-blocks: n makes the first n blocks the refrain", () => {
    const t = parse("[1]\n[lead]\nक ख ॥\nKa Kha ||\n\n[2]\n[lead]\nग घ ॥\nGa Gha ||\n\n[3]\n[lead]\nच छ ॥\nCha Chha ||\n", "refrain-blocks: 2\n");
    const p = printedOnce(t);
    expect(p.blocks.map((b) => [b.kind, b.lines.map((l) => l.orig)])).toEqual([
      ["dhrupad", ["क ख ।", "ग घ ॥"]],
      ["stanza", ["च छ ॥"]],
    ]);
    expect(p.refrainBlocks).toBeUndefined();
  });
  test("a line ending with a comma ends with its danda alone", () => {
    const t = parse("[1]\n[lead]\nक ख ॥\nKa Kha ||\n\n[2]\n[lead]\nग घ,\nGa Gha,\nच छ ॥\nCha Chha ||\n");
    expect(printedOnce(t).blocks[1].lines.map((l) => [l.orig, l.en])).toEqual([
      ["ग घ ।", "Ga Gha |"],
      ["च छ ॥", "Cha Chha ||"],
    ]);
  });
  test("a text not marked with who sings is printed as it is", () => {
    const t = texts.find((x) => !marked(x));
    expect(printedOnce(t)).toBe(t);
  });
});

describe("the text files it reads", () => {
  test("refrain-blocks is a whole number, for a text marked with who sings, leaving a verse after the refrain", () => {
    expect(() => parse("[1]\n[lead]\nक ॥\nKa ||\n\n[2]\n[lead]\nख ॥\nKha ||\n", "refrain-blocks: two\n")).toThrow(/whole number/);
    expect(() => parse("[1]\nक ॥\nKa ||\n\n[2]\nख ॥\nKha ||\n", "refrain-blocks: 1\n")).toThrow(/marked with who sings/);
    expect(() => parse("[1]\n[lead]\nक ॥\nKa ||\n\n[2]\n[lead]\nख ॥\nKha ||\n", "refrain-blocks: 2\n")).toThrow(/no verse/);
  });
  test("solo: every-line, only in a text marked with who sings", () => {
    expect(parse("[1]\n[lead]\nक ॥\nKa ||\n", "solo: every-line\n").solo).toBe("every-line");
    expect(() => parse("[1]\n[lead]\nक ॥\nKa ||\n", "solo: all\n")).toThrow(/every-line/);
    expect(() => parse("[1]\nक ॥\nKa ||\n", "solo: every-line\n")).toThrow(/marked with who sings/);
  });

  test("refrain-lines is a whole number, for a text marked with who sings, leaving a verse in the first block", () => {
    expect(() => parse("[1]\n[lead]\nक\nKa\nख ॥\nKha ||\n", "refrain-lines: one\n")).toThrow(/whole number/);
    expect(() => parse("[1]\nक\nKa\nख ॥\nKha ||\n", "refrain-lines: 1\n")).toThrow(/marked with who sings/);
    expect(() => parse("[1]\n[lead]\nक\nKa\nख ॥\nKha ||\n", "refrain-lines: 2\n")).toThrow(/no verse in the first block/);
    expect(() => parse("[1]\n[lead]\nक\nKa\nख ॥\nKha ||\n\n[2]\n[lead]\nग ॥\nGa ||\n", "refrain-lines: 1\nrefrain-blocks: 1\n")).toThrow(/cannot go together/);
  });
  test("a line of a text marked with who sings has as many phrases in English as in the original", () => {
    expect(() => parse("[1]\n[lead]\nक, ख ॥\nKa Kha ||\n")).toThrow(/as many phrases/);
  });
});
