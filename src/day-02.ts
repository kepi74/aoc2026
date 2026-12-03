import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const data = readFileSync(resolve(import.meta.dirname, "./day-02.txt"), {
  encoding: "utf8",
})
  .split("\n")
  .filter(Boolean)[0]
  ?.split("");

if (!Array.isArray(data)) {
  throw new Error("Input data parse error");
}

const defaultWaypoints = ["r", "o", "y", "g", "b", "v"];

function* nextWaipoint(waypoints: Array<string>) {
  let pointer = 0;

  while (true) {
    pointer += 1;
    if (pointer >= waypoints.length) {
      pointer = 0;
    }
    const next = waypoints[pointer];
    if (next === undefined) {
      throw new Error("Invalid waypoint index");
    }
    yield next;
  }
}

function getPath(
  program: Array<string>,
  waypoints: Array<string>,
): Array<string> {
  const waipointGenerator = nextWaipoint(waypoints);

  return program.reduce<Array<string>>((currPath, next) => {
    if (!waypoints.includes(next)) {
      throw new Error(`Invalid wayipoint '${next}' in program`);
    }

    let pathElement;

    do {
      const nextWaipoint = waipointGenerator.next();
      if (nextWaipoint.done) {
        throw new Error("Waipoint generator stopped!");
      }
      pathElement = nextWaipoint.value;
      currPath.push(pathElement);
    } while (pathElement !== next);

    return currPath;
  }, []);
}

const testData: Array<{ program: string; result: number }> = [
  { program: "obbvb", result: 16 },
  { program: "roygbv", result: 11 },
  { program: "vbgyor", result: 30 },
  { program: "vvvvvv", result: 35 },
];

testData.forEach(({ program, result }) => {
  const path = getPath(program.split(""), defaultWaypoints);
  console.log(
    `Test '${program}' [${result}]: ${path.length} -- ${path.join("")}`,
  );
});

const part1path = getPath(data, defaultWaypoints);

console.log(`Part 1 distance: ${part1path.length}`);
