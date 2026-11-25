// One Emoji, One Dream Vacation — make.fun entry.
//
// The dream vacation, in a single emoji: a desert island. White sand,
// one palm, turquoise water, nothing on the calendar. The postcard every
// stranger recognises at a glance: the trip you book the flight for.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 8 characters,
// not only white space, and exactly one emoji. This file writes exactly
// that one emoji and nothing else — no words, no newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// U+1F3DD DESERT ISLAND + U+FE0F VARIATION SELECTOR 16 (emoji presentation).
const ENTRY = "🏝️";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

// Sanity guard: the entry must stay exactly one grapheme cluster.
// [...ENTRY].length counts code points; 2 here (island + VS16) is one
// visible emoji and well inside the gate's 1–8 character window.
if ([...ENTRY].length > 8 || ENTRY.trim().length === 0) {
  throw new Error("entry violates the 1–8 character gate");
}
