import { existsSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const INPUT_FILES: Record<string, string> = {
  sample: "sample.txt",
  task: "input.txt",
};

const [dayArg, mode = "task", yearArg] = process.argv.slice(2);
const day = Number.parseInt(dayArg ?? "");
const inputFile = INPUT_FILES[mode];

if (!Number.isInteger(day) || !inputFile) {
  console.error("Usage: npm run solve <day> [sample|task] [year]");
  process.exit(1);
}

const root = import.meta.dirname;
const year = yearArg ?? String(new Date().getFullYear());

const dayDir = [`day${day}`, `day${String(day).padStart(2, "0")}`]
  .map((name) => join(root, year, name))
  .find((dir) => existsSync(dir));

if (!dayDir) {
  console.error(`No folder for day ${day} in ${year}.`);
  process.exit(1);
}

const inputPath = join(dayDir, inputFile);
if (!existsSync(inputPath)) {
  console.error(`Missing ${inputPath}`);
  process.exit(1);
}

process.env.AOC_INPUT = inputPath;
await import(pathToFileURL(join(dayDir, "solution.ts")).href);
