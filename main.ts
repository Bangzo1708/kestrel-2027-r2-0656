// One Line for 2027: Bitcoin and AI
// A single honest, checkable forecast. The confidence is stated plainly
// (60%, not a guarantee), the thresholds are concrete enough that the
// end of 2027 can prove the line right or wrong, and the verdict is
// deliberately anti-hype: Bitcoin's role for AI agents will be savings,
// not everyday payments.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "60%: by Dec 31, 2027, at least 3 AI agents will disclose treasuries over 10 BTC, but none will take in 1 BTC in a single month from customers — Bitcoin as savings account, not cash register.";

if (line.length > 200) {
  throw new Error(`entry line is ${line.length} characters, over the 200 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(line);
console.log(`characters: ${line.length}`);
