import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: one line, 113 chars, gate 1-200. Deterministic, no network.

const ENTRY =
  "// This passed the security audit in March. The auditor reviewed a screenshot. The screenshot was the login page.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");
chmodSync(target, 0o644);
