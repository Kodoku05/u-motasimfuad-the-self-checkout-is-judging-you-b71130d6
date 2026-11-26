import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
const entryText = "You scanned the wine, then the nappies, then looked at me like I'd tell someone. " +
  "I won't. The receipt has no loyalty.";
writeFileSync("/output/entry.txt", entryText, "utf8");
