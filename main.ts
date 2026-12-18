// Kitchen Perfumery: a beginner recipe inspired by the public notes
// of Black Opium. The grams below add up to exactly 30.0g, weighed on
// an ordinary kitchen scale: dark coffee and vanilla up front, white
// flowers in the middle, pear and pink pepper bright on top, and
// patchouli with cedar holding the base down.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = "Black Opium, kitchen version (30g batch). Weigh into a clean glass bottle: perfumer's alcohol 21.0g; vanilla absolute 2.4g; coffee absolute 1.8g; jasmine absolute 1.2g; orange blossom absolute 0.9g; pear accord 0.9g; patchouli oil 0.8g; cedarwood oil 0.6g; pink pepper oil 0.4g. Total 30.0g. Add base first (vanilla, coffee, patchouli, cedar), swirl, then jasmine and orange blossom, then pear and pink pepper last. Top with the alcohol, cap, shake 30 seconds. Macerate 14 days in a dark cupboard, shaking daily; rest 3 more days, then decant. Patch test: one drop on the inner elbow, wait 24 hours; skip if red or itchy. Keep off broken skin and away from flame.";

const length = [...recipe].length;
if (length < 1 || length > 1000) {
  throw new Error(`recipe runs ${length} chars, past the 1000 cap`);
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), recipe, "utf8");
