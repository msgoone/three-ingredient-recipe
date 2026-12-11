import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Char 300g cherry tomatoes until jammy, toss with 200g spaghetti and 125g torn burrata, plus a splash of pasta water for a glossy $24-trattoria sauce.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

if (line.length < 1 || line.length > 160) {
  throw new Error(`Entry must be 1-160 characters; got ${line.length}.`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${line}\n`, "utf8");
