import { mkdirSync, writeFileSync } from "node:fs";
// Emits the single entry line to the output file.

const entry = "By 2027, AI will read scans in minutes and leave radiologists signing for the tumor it called an artifact.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
