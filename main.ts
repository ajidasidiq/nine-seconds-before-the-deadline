// main.ts — entrypoint for the "Nine seconds before the deadline" bounty.
//
// The entry itself is an X post carrying a 21-second video about the final
// seconds before a make.fun contest closes. This program has one job: hand
// the post's address (POST.json) to the grader by copying it into the
// output directory. It reads nothing else and writes nothing else.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postPath = join(repoDir, "POST.json");

// Validation gate: the post address must parse and point at a real X status
// URL before anything is copied. A bad POST.json fails loudly instead of
// handing the grader a broken entry link.
let postUrl;
try {
  postUrl = JSON.parse(readFileSync(postPath, "utf8")).url;
} catch (err) {
  console.error(`POST.json is not valid JSON: ${err.message}`);
  process.exit(1);
}
if (
  typeof postUrl !== "string" ||
  !/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(postUrl)
) {
  console.error(`POST.json url is not a valid X status URL: ${String(postUrl)}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(postPath, join(outputDir, "POST.json"));
