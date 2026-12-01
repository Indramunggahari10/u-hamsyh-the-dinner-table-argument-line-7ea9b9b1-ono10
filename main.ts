import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Anyone who cuts their sandwich diagonally and claims it tastes better is lying to you and to geometry.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Self-check: read the file back and verify the contract.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt does not match LINE exactly");
if (back.length < 1 || back.length > 180)
  throw new Error("entry.txt length out of range: " + back.length);
if (back.endsWith("\n")) throw new Error("entry.txt has a trailing newline");
if (back.includes("\n")) throw new Error("entry.txt is not a single line");
if (back.length !== 102)
  throw new Error("entry.txt length is not 102: " + back.length);
if (back !== back.trim())
  throw new Error("entry.txt has leading or trailing whitespace");
