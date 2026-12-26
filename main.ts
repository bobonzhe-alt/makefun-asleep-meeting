import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry, I dozed into the version of this meeting where we finished early — honestly, it was going great.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
