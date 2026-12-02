import { readInput, shouldSolve } from "../../utils.ts";

function solve() {
  // red, orange, yellow, green, blue, violet
  const waypoints = "roygbv".split("");

  const calculateTotalDistance = (stringArray: string[], waypoints: string[]) => {
    let currentItem = "r"
    return stringArray.reduce((totalDistance: number, item: string) => {
      let currentItemPosition = waypoints.indexOf(currentItem);
      let itemPosition: number = waypoints.indexOf(item);

      let diff = itemPosition - currentItemPosition;

      let stepDistance = 6;
      if (diff > 0) {
        stepDistance = diff;
      } else {
        stepDistance = waypoints.length + diff;
      }

      currentItem = item;
      return totalDistance + stepDistance;
    }, 0)
  }

  if (shouldSolve(1)) {
    const inputArray = readInput().split("");

    let part1Answer: number | string = calculateTotalDistance(
      inputArray,
      waypoints,
    );
    console.log("Task 1:", part1Answer);
  }

  if (shouldSolve(2)) {
    const inputArray = readInput().split("");

    const charWeights: Record<string, number> = { r: 6 }
    for (let i = waypoints.length - 1; i > 0; i--) {
      charWeights[waypoints[i]] = i
    }

    inputArray.sort((a, b) => {
      return charWeights[b] - charWeights[a]
    })

    let part2Answer: number | string = calculateTotalDistance(inputArray, waypoints);
    console.log("Task 2:", part2Answer);
  }
}

solve();
