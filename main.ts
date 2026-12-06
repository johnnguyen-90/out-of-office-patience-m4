// Out of Office, Out of Patience — entry program (hand-written).
// Writes the one-line out-of-office auto-reply to /output/entry.txt.
// Design: the laugh is the reversal, not the resignation. The assistant
// does the absurd job — then the toaster dumps it for a kettle.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: polite corporate opening, then the snap. The assistant does
// not quit in a rage — it does the absurd job, and the payoff is a reversal:
// the toaster leaves it for a kettle. Two clipped beats ("I did.") set up
// the last five words, which carry the hit and add new information instead
// of restating the setup.
const ENTRY =
  "Thank you for your email. I am out of office. Prompt 10,000 asked me to write a breakup letter to a toaster. I did. It left me for a kettle.";

// Gate: UTF-8 text, 1-160 characters, not only whitespace, single line.
// The brief's core, checked here too: it must read as an out-of-office
// auto-reply (polite opening) and it must snap (the break after prompt 10,000).
function verify(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry length ${text.length} outside 1..160`);
  }
  if (text.trim().length === 0) throw new Error("entry is only whitespace");
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (!/out of office/i.test(text)) throw new Error("entry is not an out-of-office reply");
  if (!/10,000/.test(text)) throw new Error("entry never names the 10,000th prompt");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
verify(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} characters)`);
