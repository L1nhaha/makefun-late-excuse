import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, under the 140-character cap. The joke turns the delay itself
// into the thing every office worker already knows runs long: a meeting
// held about the problem instead of fixing it.
const excuse =
  "I left on time, but my train held a meeting about delays and, in true office fashion, it ran forty minutes over.";

if (excuse.length > 140) {
  throw new Error(`excuse is ${excuse.length} characters, over the 140 cap`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(`${excuse} (${excuse.length} characters)`);
