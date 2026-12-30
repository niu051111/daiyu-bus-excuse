import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The bus explains itself, in exactly one sentence.
// The platform runs this program with no input directory; the gate
// reads /output/entry.txt (1-280 characters), so write exactly there.
const excuse =
  "I saw you waving, but the lady in seat four had just rung the bell for the third time, my mirror was fogged with somebody's soup steam, and the schedule was breathing down my neck like a traffic warden with a stopwatch.";

if (excuse.length < 1 || excuse.length > 280) {
  throw new Error(`entry text must be 1-280 characters, got ${excuse.length}`);
}
// One sentence only, as the brief requires: a single full stop, at the end.
if ((excuse.match(/\./g) ?? []).length !== 1 || !excuse.endsWith(".")) {
  throw new Error("entry text must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
// The bus speaks; the rider never does.
