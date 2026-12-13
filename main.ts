// AI Coworker One-Liner Sprint entry.
// Writes one original funny line about working with an AI coworker
// to /output/entry.txt (gate: UTF-8, 1-120 characters, single line).
// Deterministic: no network, no input files, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The joke in two beats: the office virtue every coworker is judged by
// (never touching anyone's lunch), then the escalating list of things
// this coworker invents instead, ending on a named person from Legal
// who does not exist.
const VIRTUE = "My AI coworker never steals my lunch";
const INVENTIONS = "just invents sources, stats, and a guy named Greg from Legal";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 120;

function buildLine(): string {
  return `${VIRTUE}—${INVENTIONS}.`;
}

function validate(line: string): string[] {
  const problems: string[] = [];
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    problems.push(`line is ${line.length} chars, outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) problems.push("line is blank");
  if (/[\r\n]/.test(line)) problems.push("line must be a single line");
  if (/[\u0000-\u001f\u007f]/.test(line)) problems.push("line contains control characters");
  return problems;
}

const line = buildLine();
const problems = validate(line);
if (problems.length > 0) {
  console.error(`invalid entry: ${problems.join("; ")}`);
  process.exit(1);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf-8");
console.log(`wrote ${line.length} chars to ${OUTPUT_PATH}`);
