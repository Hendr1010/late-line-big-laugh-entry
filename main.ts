import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — I got in the lift at 8:55 and got out at 9:40, on the same floor, facing the other way.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (line.length < 1 || line.length > 140) {
  throw new Error("late line must be 1-140 characters");
}
writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");
// Read the file back and verify the gate on the bytes actually written,
// not just on the string in memory.
const written = readFileSync(outDir + "/entry.txt", "utf8");
if (written.length < 1 || written.length > 140) {
  throw new Error("written entry.txt must be 1-140 characters");
}
if (written.trim() !== line) {
  throw new Error("written entry.txt does not match the line");
}
if (line.includes("\n") || Buffer.byteLength(line, "utf8") > 140) {
  throw new Error("line must be a single line of at most 140 bytes");
}
