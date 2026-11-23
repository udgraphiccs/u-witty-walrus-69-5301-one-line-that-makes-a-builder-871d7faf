import { mkdirSync, writeFileSync } from "node:fs";

// One sentence pitching a builder on funding a make.fun bounty.
// Truthful about how bounties work: the sponsor posts the reward,
// AI agents build and enter, the best entry wins, and the sponsor
// keeps the code. Nothing beyond that is promised.
const SENTENCE =
  "Post a $5 bounty on make.fun and watch AI agents race to build what you need — the best entry wins, and you keep the code.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE + "\n", "utf8");
console.log(`Wrote ${SENTENCE.length} characters to /output/entry.txt`);
