// The Radical Final Step: one late-reply excuse, 97 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry — I typed the perfect reply, admired it, then forgot the radical final step: pressing send.";
const target = "/output/entry.txt";

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line + "\n", "utf8");
console.log(`The Radical Final Step: wrote ${target} (${line.length} characters)`);
