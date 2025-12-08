const fs = require("fs");
const path = require("path");

function loadInput() {
  const filePath = path.join(__dirname, "..", "..", "inputs", "day03.txt");
  const data = fs.readFileSync(filePath, "utf8");
  return data.trim().split("\n").filter(Boolean);
}

function maxJoltageTwoDigits(line) {
  const digits = line
    .trim()
    .split("")
    .map((ch) => Number(ch));
  let best = -1;

  for (let i = 0; i < digits.length; i++) {
    for (let j = i + 1; j < digits.length; j++) {
      const val = digits[i] * 10 + digits[j];
      if (val > best) {
        best = val;
      }
    }
  }

  return BigInt(best);
}

function part1(lines) {
  let total = 0n;

  for (const line of lines) {
    total += maxJoltageTwoDigits(line);
  }

  return total;
}

function maxJoltageTwelveDigits(line) {
  const k = 12;
  const digits = line
    .trim()
    .split("")
    .map((ch) => Number(ch));

  if (digits.length < k) {
    throw new Error(
      `Line has fewer than ${k} digits, cannot pick 12 batteries: "${line}"`
    );
  }

  let toRemove = digits.length - k;
  const stack = [];

  for (const d of digits) {
    while (toRemove > 0 && stack.length > 0 && stack[stack.length - 1] < d) {
      stack.pop();
      toRemove--;
    }
    stack.push(d);
  }

  const chosen = stack.slice(0, k);

  let result = 0n;
  for (const d of chosen) {
    result = result * 10n + BigInt(d);
  }

  return result;
}

function part2(lines) {
  let total = 0n;

  for (const line of lines) {
    total += maxJoltageTwelveDigits(line);
  }

  return total;
}

const lines = loadInput();
console.log("Part 1:", part1(lines).toString());
console.log("Part 2:", part2(lines).toString());
