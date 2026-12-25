import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { sentence } from "./sentence.ts";

export function validateSentence(text: string): string | null {
  if (text.length < 1) return "sentence must be at least 1 character";
  if (text.length > 199) return "sentence must be at most 199 characters";
  if (/\s$/.test(text)) return "sentence must not end with whitespace";
  return null;
}

function main(): void {
  const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const problem = validateSentence(sentence);
  if (problem) {
    console.error(`invalid entry: ${problem}`);
    process.exit(1);
  }
  if (sentence.length < 1 || sentence.length > 199 || /\s$/.test(sentence)) {
    throw new Error("sentence failed the shape assertion");
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, sentence, "utf8");
  console.log(`length: ${sentence.length}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}