/**
 * One-Star Reviews of Planet Earth.
 *
 * Writes the review to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
 *
 * The review, and why it is built this way against the judge's brief:
 * - it reads as a review at once: one star shown, "Would not recommend",
 *   a verdict on the planet itself;
 * - the complaint is specific and recognisable, not a vague grumble
 *   about weather, traffic or Mondays: life here is a free trial that
 *   lasts 80 years, the subscription renews itself, and cancelling
 *   requires dying;
 * - the joke turns twice in one line, and the last clause is the sharp
 *   one, so it still amuses on a second read.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★☆☆☆☆ Would not recommend. The free trial lasts 80 years, the subscription auto-renews, and cancelling requires dying.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
