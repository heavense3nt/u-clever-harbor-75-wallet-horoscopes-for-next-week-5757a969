// Wallet Horoscopes for Next Week — entry #407
// One line, at most 20 words: next week's horoscope for a crypto wallet,
// judged by a tired degen for the funniest line that still rings painfully true.
// The line below is written out in full here: no network, no randomness,
// no date dependence — the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, isAbsolute } from "node:path";

// Revision: tightened the punchline — "worth exactly one gas fee" lands
// harder than "worth exactly enough to cover its own gas fee" (15 words
// instead of 19, same joke, every word earning its place). The airdrop that
// pays for nothing but its own gas is the most painfully true wallet week.
const HOROSCOPE =
  "Your wallet's stars align next week: a mystery airdrop arrives, worth exactly one gas fee.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = isAbsolute(outDir) ? outDir : join(process.cwd(), outDir);
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), HOROSCOPE, "utf8");
