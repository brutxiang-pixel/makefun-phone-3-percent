import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "At 3%, my phone turned into a hostage situation: one wrong tap and the maps, the Uber, and my dignity all die together.";

const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
