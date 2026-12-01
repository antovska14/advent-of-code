import * as fs from 'node:fs';

function readFile(path: string): string[] {
  const file = fs.readFileSync(path, 'utf8');
  return file.split('\n');
}

/** Reads the input file chosen by `npm run solve <day> [sample|task]`. */
function readInput(): string[] {
  const path = process.env.AOC_INPUT;
  if (!path) {
    throw new Error('AOC_INPUT is not set. Run via: npm run solve <day> [sample|task]');
  }
  return readFile(path);
}

export { readFile, readInput };
