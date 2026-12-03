import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const data = parseInput(
  readFileSync(resolve(import.meta.dirname, "./day-03.txt"), {
    encoding: "utf8",
  }),
);

const testData5squares = `
#.#.#
.....
#.#.#
.....
#.#.#
`;

const testData2squaresV1 = `
#...#..
.......
..#...#
.......
#...#..
.......
..#...#
`;

const testData2squaresV2 = `
.##..
.##.#
.....
#.##.
..##.
`;

const testData1square = `
#.###
.##.#
##.##
.#.#.
.##.#
`;

type Tree = "#";
type Ground = ".";

type MapElement = Tree | Ground;

function toMapElement(x: string): MapElement {
  if (x !== "." && x !== "#") {
    throw new Error(`Invalid element in input: '${x}'`);
  }

  return x as MapElement;
}

type Row = number & { _brand: "Row" };

function toRow(row: number): Row {
  return row as Row;
}

type Col = number & { _brand: "Col" };

function toCol(col: number): Col {
  return col as Col;
}

type Coordinate = `${Row}:${Col}`;

type ForestMap = Map<Coordinate, MapElement>;

type Input = { rows: number; cols: number; map: ForestMap };

function parseInput(input: string): Input {
  const forestMap = new Map<Coordinate, MapElement>();
  let rows = 0;
  let cols = 0;

  input
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .forEach((line, rowIndex) => {
      rows = rowIndex;
      const row = toRow(rowIndex);

      return line
        .split("")
        .map(toMapElement)
        .forEach((mapElement, colIndex) => {
          cols = colIndex;
          const col = toCol(colIndex);

          forestMap.set(`${row}:${col}`, mapElement);
        });
    });

  return { rows, cols, map: forestMap };
}

const countSquares = (input: Input): number => {
  let squares = 0;
  for (let rowIndex = 0; rowIndex < input.rows; rowIndex++) {
    for (let colIndex = 0; colIndex < input.cols; colIndex++) {
      const maxSquareLength = Math.max(
        input.rows - rowIndex,
        input.cols - colIndex,
      );
      const row = toRow(rowIndex);
      const col = toCol(colIndex);
      const currentCoordinate: Coordinate = `${row}:${col}`;

      const mapElement = input.map.get(currentCoordinate);
      if (mapElement === "#") {
        const squareCandidates: Array<Array<Coordinate>> = [
          ...Array(maxSquareLength),
        ]
          .map((_, index) => index + 1)
          .map(
            (length) =>
              [
                `${toRow(rowIndex)}:${toCol(colIndex + length)}`,
                `${toRow(rowIndex + length)}:${toCol(colIndex)}`,
                `${toRow(rowIndex + length)}:${toCol(colIndex + length)}`,
              ] as Array<Coordinate>,
          )
          .filter((coordinates) =>
            coordinates.every((coord) => input.map.get(coord) === "#"),
          );
        squares = squares + squareCandidates.length;
      }
    }
  }
  return squares;
};

const test: Array<{ name: string; input: Input; squares: number }> = [
  {
    name: "testData1square",
    input: parseInput(testData1square),
    squares: 1,
  },
  {
    name: "testData2squaresV1",
    input: parseInput(testData2squaresV1),
    squares: 2,
  },
  {
    name: "testData2squaresV2",
    input: parseInput(testData2squaresV2),
    squares: 2,
  },
  {
    name: "testData5squares",
    input: parseInput(testData5squares),
    squares: 5,
  },
];

test.forEach(({ name, input, squares }) => {
  console.log(`Test '${name}' [${squares}]: ${countSquares(input)}`);
});

console.log(`Day 03 part 1: Squares count ${countSquares(data)}`);
