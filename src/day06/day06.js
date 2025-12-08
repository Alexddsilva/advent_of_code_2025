const fs = require("fs");
const path = require("path");

function loadInput() {
  const filePath = path.join(__dirname, "..", "..", "inputs", "day06.txt");
  return fs.readFileSync(filePath, "utf8").trimEnd();
}

function buildGrid(input) {
  const lines = input.replace(/\r/g, "").split("\n");
  const height = lines.length;
  const width = Math.max(...lines.map((l) => l.length));
  const grid = lines.map((l) => l.padEnd(width, " "));
  return { grid, height, width };
}

function findProblemColumns(grid, height, width) {
  const problems = [];
  let col = 0;

  while (col < width) {
    let emptyColumn = true;
    for (let r = 0; r < height; r++) {
      if (grid[r][col] !== " ") {
        emptyColumn = false;
        break;
      }
    }

    if (emptyColumn) {
      col++;
      continue;
    }

    let start = col;
    let end = col;

    while (end < width) {
      let isEmpty = true;
      for (let r = 0; r < height; r++) {
        if (grid[r][end] !== " ") {
          isEmpty = false;
          break;
        }
      }
      if (isEmpty) break;
      end++;
    }

    problems.push({ start, end });
    col = end;
  }

  return problems;
}

function computeProblem(op, numbers) {
  if (op === "+") {
    return numbers.reduce((a, b) => a + b, 0);
  }
  if (op === "*") {
    return numbers.reduce((a, b) => a * b, 1);
  }
  throw new Error("Unknown operator: " + op);
}

function parseWorksheetPart1(input) {
  const { grid, height, width } = buildGrid(input);
  const problemCols = findProblemColumns(grid, height, width);

  const problems = [];

  for (const { start, end } of problemCols) {
    let op = null;

    for (let c = start; c < end; c++) {
      const ch = grid[height - 1][c];
      if (ch === "+" || ch === "*") {
        op = ch;
        break;
      }
    }

    const numbers = [];

    for (let r = 0; r < height - 1; r++) {
      const slice = grid[r].slice(start, end).trim();
      if (slice.length > 0) {
        numbers.push(Number(slice));
      }
    }

    problems.push({ op, numbers });
  }

  return problems;
}

function part1(input) {
  const problems = parseWorksheetPart1(input);
  let total = 0;

  for (const p of problems) {
    const value = computeProblem(p.op, p.numbers);
    total += value;
  }

  return total;
}

function parseWorksheetPart2(input) {
  const { grid, height, width } = buildGrid(input);
  const problemCols = findProblemColumns(grid, height, width);

  const problems = [];

  for (const { start, end } of problemCols) {
    let op = null;

    for (let c = start; c < end; c++) {
      const ch = grid[height - 1][c];
      if (ch === "+" || ch === "*") {
        op = ch;
        break;
      }
    }

    const numbers = [];

    for (let c = start; c < end; c++) {
      const digits = [];

      for (let r = 0; r < height - 1; r++) {
        const ch = grid[r][c];
        if (ch >= "0" && ch <= "9") {
          digits.push(ch);
        }
      }

      if (digits.length > 0) {
        const value = Number(digits.join(""));
        numbers.push(value);
      }
    }

    problems.push({ op, numbers });
  }

  return problems;
}

function part2(input) {
  const problems = parseWorksheetPart2(input);
  let total = 0;

  for (const p of problems) {
    const value = computeProblem(p.op, p.numbers);
    total += value;
  }

  return total;
}

const input = loadInput();
console.log("Day 06 - Part 1:", part1(input));
console.log("Day 06 - Part 2:", part2(input));
