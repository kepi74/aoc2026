import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const data = readFileSync(resolve(import.meta.dirname, "./day-01.txt"), {
  encoding: "utf8",
})
  .split("\n")
  .filter(Boolean)
  .map((value) => parseInt(value, 10));

const testData = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`
  .split("\n")
  .filter(Boolean)
  .map((value) => parseInt(value, 10));

const isTupleOfThree = (x: unknown): x is [number, number, number] => {
  if (Array.isArray(x)) {
    return x.length === 3;
  }

  return false;
};

const identifyThreeMostCommonIDs = (
  input: Array<number>,
): [number, number, number] => {
  const result = input
    .reduce<Map<number, number>>((acc, item) => {
      const previousCount = acc.get(item) ?? 0;
      acc.set(item, previousCount + 1);
      return acc;
    }, new Map())
    .entries()
    .toArray()
    .sort((a, b) => b[1] - a[1])
    .map((entry) => entry[0])
    .slice(0, 3);

  if (!isTupleOfThree(result)) {
    throw new Error("Invalid number of items");
  }

  return result;
};

const identifyThreeLessCommonIDs = (
  input: Array<number>,
): [number, number, number] => {
  const result = input
    .reduce<Map<number, number>>((acc, item) => {
      const previousCount = acc.get(item) ?? 0;
      acc.set(item, previousCount + 1);
      return acc;
    }, new Map())
    .entries()
    .toArray()
    .sort((a, b) => a[1] - b[1])
    .map((entry) => entry[0])
    .slice(0, 3);

  if (!isTupleOfThree(result)) {
    throw new Error("Invalid number of items");
  }

  return result;
};

const part1test = identifyThreeMostCommonIDs(testData).reduce(
  (acc, item) => acc * item,
  1,
);

const part1 = identifyThreeMostCommonIDs(data).reduce(
  (acc, item) => acc * item,
  1,
);

console.log(`Part 1 (test): ${part1test}`);
console.log(`Part 1: ${part1}`);

const part2test = identifyThreeLessCommonIDs(testData).reduce(
  (acc, item) => acc * item,
  1,
);

const part2 = identifyThreeLessCommonIDs(data).reduce(
  (acc, item) => acc * item,
  1,
);

console.log(`Part 2 (test): ${part2test}`);
console.log(`Part 2: ${part2}`);
