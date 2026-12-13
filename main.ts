// Your Wallet's One-Line Yelp Review of Your Spending.
// The wallet was there for all of it: the 2 a.m. impulse buy, the
// subscription unopened since spring, and the round-ups its owner
// calls building wealth. One star; would not be carried again.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★☆☆☆☆ I was there for the 2 a.m. $58 inflatable kayak, " +
  "the meditation app unopened since spring, and every $0.11 " +
  "round-up he calls 'building wealth.' Would not be carried again.";

const length = [...review].length;
if (length < 1 || length > 199) {
  throw new Error(`gate: entry.txt must be 1-199 characters, got ${length}`);
}
if (review !== review.trim() || review.includes("\n")) {
  throw new Error("review must be one trimmed line");
}
for (const required of [
  "★☆☆☆☆",
  "2 a.m.",
  "inflatable kayak",
  "unopened since spring",
  "round-up",
]) {
  if (!review.includes(required)) {
    throw new Error(`review must keep its wallet specifics: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
