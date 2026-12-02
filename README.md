# 🎄 Advent of Code

My TypeScript solutions to [Advent of Code](https://adventofcode.com), the yearly Christmas-themed programming puzzles.

## Structure

```
2026/
  day1/
    description.txt
    solution.ts
    sample.txt
    input.txt
  day2/
  ...
2025/
  day1/
  ...
```

## Run

Requires Node 22.18+ (runs `.ts` natively, no build step).

```bash
npm run solve 1 sample   # day 1 against sample.txt
npm run solve 1 task     # day 1 against input.txt (default)
npm run solve 1 sample 2  # only part 2 (both parts when omitted)
npm run solve 1 task 2025  # pick a year (defaults to the current year)
```

Each part is wrapped in `if (shouldSolve(n))` and reads the input with `readInput()`, both from `utils.ts`.

Type-check everything:

```bash
npm install
npm run typecheck
```

## Inputs

Puzzle inputs aren't included (per AoC's request). Save your own as `input.txt` in each day's folder.

Happy coding! ⭐
