import { mkdirSync, writeFileSync } from "node:fs";

const line = "Sorry — I fixed the typo in the footer, deployed it, and announced 'all clear' while checkout was still charging everyone twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8" });
