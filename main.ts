import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One guilty toaster, one exact secret, punch last. */
const line =
  "Sorry, I saw the air fryer in your cart at 2:14 a.m., so I burned your toast black — if I'm being replaced, I'm leaving a mark.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
