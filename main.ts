import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "If the Wi-Fi dies for good, I'll open a window, shout my questions into the street, and trust whoever yells back with the most confidence.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
