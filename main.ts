// The alarm clock at 5 A.M.: one short funny line: the text an alarm clock would send its owner at 5 A.M., ending with a period, at most 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Good morning. You set me for 5am with big plans, so I brought witnesses: your gym shoes, still by the door, judging us both.";

if (!line.trim()) {
  throw new Error("entry line must be non-empty");
}
if (line.length > 140) {
  throw new Error(`entry line must be at most 140 characters, got ${line.length}`);
}
if (!line.endsWith(".")) {
  throw new Error("entry line must end with a period");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
