const fs = require("fs");
const path = require("path");

function loadInput() {
  const filePath = path.join(__dirname, "..", "..", "inputs", "day05.txt");
  return fs.readFileSync(filePath, "utf8").trimEnd();
}

function parseDatabase(input) {
  const [rangesPart, idsPart] = input.split("\n\n");

  const ranges = rangesPart
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line) => {
      const [start, end] = line.trim().split("-").map(Number);
      return { start, end };
    });

  const ids = idsPart
    ? idsPart
        .split("\n")
        .filter((line) => line.trim() !== "")
        .map((line) => Number(line.trim()))
    : [];

  return { ranges, ids };
}

function part1(input) {
  const { ranges, ids } = parseDatabase(input);
  let freshCount = 0;

  for (const id of ids) {
    const isFresh = ranges.some((r) => id >= r.start && id <= r.end);
    if (isFresh) freshCount++;
  }

  return freshCount;
}

function mergeRanges(ranges) {
  if (ranges.length === 0) return [];
  const sorted = [...ranges].sort((a, b) => a.start - b.start || a.end - b.end);
  const merged = [];
  let current = { ...sorted[0] };

  for (let i = 1; i < sorted.length; i++) {
    const r = sorted[i];
    if (r.start <= current.end + 1) {
      if (r.end > current.end) {
        current.end = r.end;
      }
    } else {
      merged.push(current);
      current = { ...r };
    }
  }

  merged.push(current);
  return merged;
}

function part2(input) {
  const { ranges } = parseDatabase(input);
  const merged = mergeRanges(ranges);
  let total = 0;

  for (const r of merged) {
    total += r.end - r.start + 1;
  }

  return total;
}

const input = loadInput();
console.log("Day 05 - Part 1:", part1(input));
console.log("Day 05 - Part 2:", part2(input));
