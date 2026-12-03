// Wallet Horoscopes for Next Week
// One line, at most 20 words: next week's horoscope for a crypto wallet,
// judged by a tired degen for the funniest line that still rings painfully true.
//
// The line leans on the classic horoscope trope (Mercury retrograde) aimed
// straight at the wallet, then lands the punch on the two things every degen
// actually lives through in a bad week: everything they touch dipping, and
// gas fees that hurt enough to need therapy. 18 words, well under the cap,
// so the compression stays tight and there is no miscount risk at the limit.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Mercury retrogrades into your wallet next week: everything you touch dips 3%, and your gas fees start therapy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");

// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space; the task caps the line at 20 words.
const chars = [...HOROSCOPE].length;
const words = HOROSCOPE.trim().split(/\s+/).length;
if (chars < 1 || chars > 140 || HOROSCOPE.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (words > 20) {
  throw new Error(`entry must be at most 20 words, got ${words}`);
}
// Judge criterion 1: the line must read as a horoscope for a crypto wallet
// covering next week — a line that drifts off that subject loses to any
// horoscope for a crypto wallet. Guard the subject explicitly.
const lower = HOROSCOPE.toLowerCase();
for (const must of ["wallet", "next week"]) {
  if (!lower.includes(must)) {
    throw new Error(`entry must mention ${JSON.stringify(must)}`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, HOROSCOPE, "utf8");

// Read the entry back and verify it round-trips byte for byte.
const back = readFileSync(entryPath, "utf8");
if (back !== HOROSCOPE) {
  throw new Error("entry.txt does not match the horoscope exactly");
}
const singleLine = !back.includes("\n");
console.log(
  `verified ${entryPath}: ${chars} code points, ${words} words, ${Buffer.byteLength(back, "utf8")} bytes, single line: ${singleLine}`,
);
