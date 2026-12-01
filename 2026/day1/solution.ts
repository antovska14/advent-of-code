import { readInput } from "../../utils.ts";

function solve() {
  const inputArray = readInput();

  let part1Answer: number | string = "not solved yet";
  let part2Answer: number | string = "not solved yet";

  const numberOccurrences = new Map<number, number>();
  for (const line of inputArray) {
    const number = Number.parseInt(line);
    numberOccurrences.set(number, (numberOccurrences.get(number) ?? 0) + 1);
  }

  const byFrequencyDesc = Array.from(numberOccurrences.entries()).sort(
    (a, b) => b[1] - a[1],
  );
  const multiplyNumbers = (entries: [number, number][]) =>
    entries.reduce((acc, [number]) => acc * number, 1);

  part1Answer = multiplyNumbers(byFrequencyDesc.slice(0, 3));
  part2Answer = multiplyNumbers(byFrequencyDesc.slice(-3));

  console.log("Task 1:", part1Answer);
  console.log("Task 2:", part2Answer);
}

solve();
