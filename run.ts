import { existsSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const USAGE = "Usage: npm run solve <day> [sample|task] [1|2] [year]";

const INPUT_FILES: Record<string, string> = {
  sample: "sample.txt",
  task: "input.txt",
};

const [dayArg, ...options] = process.argv.slice(2);
const day = Number.parseInt(dayArg ?? "");

let mode = "task";
let parts = [1, 2];
let year = String(new Date().getFullYear());

for (const option of options) {
  if (option in INPUT_FILES) mode = option;
  else if (option === "1" || option === "2") parts = [Number(option)];
  else if (/^\d{4}$/.test(option)) year = option;
  else {
    console.error(`Unknown option "${option}". ${USAGE}`);
    process.exit(1);
  }
}

if (!Number.isInteger(day)) {
  console.error(USAGE);
  process.exit(1);
}

const root = import.meta.dirname;
const dayDir = [`day${day}`, `day${String(day).padStart(2, "0")}`]
  .map((name) => join(root, year, name))
  .find((dir) => existsSync(dir));

if (!dayDir) {
  console.error(`No folder for day ${day} in ${year}.`);
  process.exit(1);
}

const inputPath = join(dayDir, INPUT_FILES[mode]);
if (!existsSync(inputPath)) {
  console.error(`Missing ${inputPath}`);
  process.exit(1);
}

process.env.AOC_DAY_DIR = dayDir;
process.env.AOC_MODE = mode;
process.env.AOC_PARTS = parts.join(",");
await import(pathToFileURL(join(dayDir, "solution.ts")).href);
