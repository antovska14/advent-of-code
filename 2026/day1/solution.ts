import { readInput, shouldSolve } from "../../utils.ts";

function solve() {
  const sortByFrequencyDesc = (input: string) => {
    const numberOccurrences = new Map<number, number>();
    for (const line of input.split("\n")) {
      const number = Number.parseInt(line);
      numberOccurrences.set(number, (numberOccurrences.get(number) ?? 0) + 1);
    }
    return Array.from(numberOccurrences.entries()).sort((a, b) => b[1] - a[1]);
  };
  const multiplyNumbers = (entries: [number, number][]) =>
    entries.reduce((acc, [number]) => acc * number, 1);

  if (shouldSolve(1)) {
    const input = readInput();

    let part1Answer: number | string = "not solved yet";
    part1Answer = multiplyNumbers(sortByFrequencyDesc(input).slice(0, 3));

    console.log("Task 1:", part1Answer);
  }

  if (shouldSolve(2)) {
    const input = readInput();

    let part2Answer: number | string = "not solved yet";
    part2Answer = multiplyNumbers(sortByFrequencyDesc(input).slice(-3));

    console.log("Task 2:", part2Answer);
  }
}

solve();
