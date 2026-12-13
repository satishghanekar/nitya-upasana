// @ts-check
// Help (index.html, template#hlpc) says what the site does today (Satish, 2026-12-13: "check if … app help is up to
// date"): recordings need Settings → Reading → Play in the app and play here; who sings (Solo, Group, My part); a bhajan
// prints whole as the solo singer sings it; the printout's refrain box and its cue after each verse.
import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";

const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
const help = (html.match(/<template id="hlpc">([\s\S]*?)<\/template>/) || ["", ""])[1].replace(/<[^>]+>/g, "");

describe("Help", () => {
  test("is there", () => {
    expect(help.length).toBeGreaterThan(5000);
  });
  test("recordings: the setting that shows them, and they play here", () => {
    expect(help).toContain("Settings → Reading → Play in the app");
    expect(help).toContain("the recording plays here, above the text");
    expect(help).not.toContain("A tap opens it in YouTube");
  });
  test("who sings: Solo, Group and My part", () => {
    expect(help).toMatch(/Who sings:.*Solo.*Group.*My part/);
  });
  test("the printout: a bhajan whole as sung solo, the refrain's box and its cue", () => {
    expect(help).toContain("A bhajan prints whole, as the solo singer sings it");
    expect(help).not.toContain("each line once, its refrain at the top");
    expect(help).toContain("The refrain (dhrupad) sits at the top in a box");
    // (a lotus in Nitya Upasana; in Sankathara Chaturthi the Home button's Ganesha, as in its printed book)
    expect(help).toMatch(/a small (lotus|Ganesha \(the Home button's\)) between two lines/);
  });
});
