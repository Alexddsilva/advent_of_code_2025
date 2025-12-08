const fs = require("fs");
const path = require("path");

function loadInput() {
  const filePath = path.join(__dirname, "..", "..", "inputs", "day04.txt");
  return fs.readFileSync(filePath, "utf8").trimEnd();
}

function parseGrid(input) {
  return input.split("\n").map((line) => line.trimEnd());
}

function countNeighbors(grid, r, c) {
  const rows = grid.length;
  const cols = grid[0].length;
  const directions = [
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [0, -1],
    [0, 1],
    [1, -1],
    [1, 0],
    [1, 1],
  ];
  let neighbors = 0;
  for (const [dr, dc] of directions) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
    if (grid[nr][nc] === "@") neighbors++;
  }
  return neighbors;
}

function part1(input) {
  const grid = parseGrid(input);
  const rows = grid.length;
  const cols = grid[0].length;
  let accessible = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] !== "@") continue;
      const neighbors = countNeighbors(grid, r, c);
      if (neighbors < 4) accessible++;
    }
  }
  return accessible;
}

function part2(input) {
  const raw = parseGrid(input);
  const rows = raw.length;
  const cols = raw[0].length;
  const grid = raw.map((row) => row.split(""));
  let totalRemoved = 0;
  while (true) {
    const toRemove = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c] !== "@") continue;
        const neighbors = countNeighbors(
          grid.map((row) => row.join("")),
          r,
          c
        );
        if (neighbors < 4) toRemove.push([r, c]);
      }
    }
    if (toRemove.length === 0) break;
    for (const [r, c] of toRemove) {
      grid[r][c] = ".";
    }
    totalRemoved += toRemove.length;
  }
  return totalRemoved;
}

const input = loadInput();
console.log("Day 04 - Part 1:", part1(input));
console.log("Day 04 - Part 2:", part2(input));
