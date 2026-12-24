import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke turns the delay itself into the thing every office worker
// already knows runs long: a meeting about the problem.
const excuse =
  "I left on time, but my train held a meeting about delays and, in true office fashion, it ran forty minutes over.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
