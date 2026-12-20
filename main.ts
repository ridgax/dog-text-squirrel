// The funniest text a dog would send, 160 chars max.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const text = "hi. the squirrel is back. i have barked 400 times. he remains. send backup, and also the cheese in the drawer i definitely don't know about.";
if (text.length > 160) throw new Error("dog text over 160 chars");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n");
console.log("dog text written:", text.length, "chars");
