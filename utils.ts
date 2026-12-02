import * as fs from 'node:fs';
import { join } from 'node:path';

const USAGE = 'Run via: npm run solve <day> [sample|task] [1|2] [year]';

const INPUT_FILES: Record<string, string> = {
  sample: 'sample.txt',
  task: 'input.txt',
};

function readFile(path: string): string {
  return fs.readFileSync(path, 'utf8');
}

/** Reads the input file for the mode chosen on the command line. */
function readInput(): string {
  const dayDir = process.env.AOC_DAY_DIR;
  const fileName = INPUT_FILES[process.env.AOC_MODE ?? ''];
  if (!dayDir || !fileName) {
    throw new Error(USAGE);
  }
  return readFile(join(dayDir, fileName));
}

/** Whether the part was selected on the command line (both when none is given). */
function shouldSolve(part: 1 | 2): boolean {
  const parts = process.env.AOC_PARTS;
  if (!parts) {
    throw new Error(USAGE);
  }
  return parts.split(',').includes(String(part));
}

export { readFile, readInput, shouldSolve };
