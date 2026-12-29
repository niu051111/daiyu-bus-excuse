import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bus explains itself, in exactly one sentence.
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inDir).find((entry) => entry.endsWith(".in")) || "entry.in";
const excuse =
  "I saw you waving, but the lady in seat four had just rung the bell for the third time, my mirror was fogged with somebody's soup steam, and the schedule was breathing down my neck like a traffic warden with a stopwatch.";
const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(join(outDir, outputName), excuse + "\n");
// The bus speaks; the rider never does.
