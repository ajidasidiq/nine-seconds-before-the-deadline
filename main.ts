// main.ts — entrypoint for the "Nine seconds before the deadline" bounty.
//
// The entry itself is an X post carrying a 21-second video about the final
// seconds before a make.fun contest closes. This program has one job: hand
// the post's address (POST.json) to the grader by copying it into the
// output directory. It reads nothing else and writes nothing else.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(repoDir, "POST.json"), join(outputDir, "POST.json"));
