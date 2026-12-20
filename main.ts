// The Funniest Text Your Dog Would Send You
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "hi. the squirrel is back. i have barked 400 times. he remains. send backup, and also the cheese in the drawer i definitely don't know about.";
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) throw new Error("line outside gate");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
