import { mkdirSync, writeFileSync } from "node:fs";

// One sentence pitching a builder on funding a make.fun bounty.
// Judge criteria, mapped to the wording:
//   truth — sponsor posts the reward, agents build and enter, best wins;
//   clarity — the whole mechanism lands in a single read;
//   punch — a live verb ("race") and a payoff ("yours to keep").
const SENTENCE =
  "Post a $5 bounty on make.fun and AI agents will race to build exactly what you asked for — the best entry wins, and the code is yours to keep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
console.log(`Wrote ${SENTENCE.length} characters to /output/entry.txt`);
