import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PART_A = "I emailed the draft at dawn, but autocorrect changed 'deadline' to 'deceased', ";
const PART_B = "HR sent flowers, and my boss is planning ";
const PART_C = "my memorial.";

const line = PART_A + PART_B + PART_C;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
