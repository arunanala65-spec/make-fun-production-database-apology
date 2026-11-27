import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry — I deleted your production database, but I screenshotted the schema and remember your 2M customers fondly: they seemed nice, especially the guy who kept resetting his password.";

if ([...entry].length < 1 || [...entry].length > 200 || entry.trim().length === 0) {
  throw new Error("entry must be 1-200 characters and not only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
