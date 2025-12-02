const fs = require("fs");
const path = require("path");

const dayFile = "day02.txt";

function loadInput(fileName = dayFile) {
  const filePath = path.join(__dirname, "..", "..", "inputs", fileName);
  const raw = fs.readFileSync(filePath, "utf8").trim();
  return parseRanges(raw);
}

function parseRanges(line) {
  return line
    .split(",")
    .filter(Boolean)
    .map((chunk) => {
      const [start, end] = chunk.split("-").map((v) => BigInt(v));
      return { start, end };
    });
}

function isInAnyRange(value, ranges) {
  for (const { start, end } of ranges) {
    if (value >= start && value <= end) {
      return true;
    }
  }
  return false;
}

function sumInvalidIds(ranges) {
  const maxEnd = ranges.reduce((max, r) => (r.end > max ? r.end : max), 0n);

  const maxDigits = maxEnd.toString().length;
  const TEN = 10n;

  let sum = 0n;

  for (let halfLen = 1; halfLen <= Math.floor(maxDigits / 2); halfLen++) {
    const start = TEN ** BigInt(halfLen - 1);
    const end = TEN ** BigInt(halfLen) - 1n;

    for (let half = start; half <= end; half++) {
      const s = half.toString();
      const doubledStr = s + s;
      const value = BigInt(doubledStr);

      if (value > maxEnd) {
        break;
      }

      if (isInAnyRange(value, ranges)) {
        sum += value;
      }
    }
  }

  return sum;
}

function sumInvalidIdsPart2(ranges) {
  const maxEnd = ranges.reduce((max, r) => (r.end > max ? r.end : max), 0n);

  const maxDigits = maxEnd.toString().length;
  const TEN = 10n;

  let sum = 0n;
  const seen = new Set();
  const maxBaseLen = Math.floor(maxDigits / 2);

  for (let baseLen = 1; baseLen <= maxBaseLen; baseLen++) {
    const start = TEN ** BigInt(baseLen - 1);
    const end = TEN ** BigInt(baseLen) - 1n;

    for (let base = start; base <= end; base++) {
      const s = base.toString();

      for (let times = 2; ; times++) {
        const totalLen = baseLen * times;
        if (totalLen > maxDigits) {
          break;
        }

        const repeatedStr = s.repeat(times);
        const value = BigInt(repeatedStr);

        if (value > maxEnd) {
          break;
        }

        if (!seen.has(value) && isInAnyRange(value, ranges)) {
          seen.add(value);
          sum += value;
        }
      }
    }
  }

  return sum;
}

function part1() {
  const ranges = loadInput();
  return sumInvalidIds(ranges);
}

function part2() {
  const ranges = loadInput();
  return sumInvalidIdsPart2(ranges);
}

console.log(part1());

console.log(part2());
