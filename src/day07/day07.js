const fs = require("fs");
const path = require("path");

function loadInput() {
  const filePath = path.join(__dirname, "..", "..", "inputs", "day07.txt");
  return fs.readFileSync(filePath, "utf8").trimEnd();
}

function buildGridAndFindStart(input) {
  const lines = input.replace(/\r/g, "").split("\n");
  const height = lines.length;
  const width = Math.max(...lines.map((l) => l.length));

  let startRow = null;
  let startCol = null;

  const grid = lines.map((rawLine, r) => {
    let line = rawLine;
    for (let c = 0; c < line.length; c++) {
      if (line[c] === "S") {
        startRow = r;
        startCol = c;
        line = line.slice(0, c) + "." + line.slice(c + 1);
        break;
      }
    }
    return line.padEnd(width, " ");
  });

  if (startRow === null || startCol === null) {
    throw new Error("Start position S not found in input");
  }

  return { grid, height, width, startRow, startCol };
}

function part1(input) {
  const { grid, height, width, startRow, startCol } =
    buildGridAndFindStart(input);

  const queue = [{ r: startRow, c: startCol }];
  const visited = new Set();
  let splitCount = 0;

  while (queue.length > 0) {
    const { r, c } = queue.shift();

    if (r < 0 || r >= height || c < 0 || c >= width) {
      continue;
    }

    const key = `${r},${c}`;
    if (visited.has(key)) {
      continue;
    }
    visited.add(key);

    const ch = grid[r][c];

    if (ch === "^") {
      splitCount++;
      queue.push({ r, c: c - 1 });
      queue.push({ r, c: c + 1 });
    } else {
      queue.push({ r: r + 1, c });
    }
  }

  return splitCount;
}

function part2(input) {
  const { grid, height, width, startRow, startCol } =
    buildGridAndFindStart(input);

  const nodeCount = height * width + 1;
  const exitId = height * width;

  const edges = Array.from({ length: nodeCount }, () => []);
  const indegree = new Array(nodeCount).fill(0);

  function id(r, c) {
    return r * width + c;
  }

  for (let r = 0; r < height; r++) {
    for (let c = 0; c < width; c++) {
      const ch = grid[r][c];
      const u = id(r, c);

      if (ch === "^") {
        if (c - 1 >= 0) {
          const v = id(r, c - 1);
          edges[u].push(v);
          indegree[v]++;
        } else {
          edges[u].push(exitId);
          indegree[exitId]++;
        }
        if (c + 1 < width) {
          const v = id(r, c + 1);
          edges[u].push(v);
          indegree[v]++;
        } else {
          edges[u].push(exitId);
          indegree[exitId]++;
        }
      } else {
        if (r + 1 < height) {
          const v = id(r + 1, c);
          edges[u].push(v);
          indegree[v]++;
        } else {
          edges[u].push(exitId);
          indegree[exitId]++;
        }
      }
    }
  }

  // ordenação topológica (Kahn)
  const queue = [];
  for (let i = 0; i < nodeCount; i++) {
    if (indegree[i] === 0) queue.push(i);
  }

  const topo = [];
  while (queue.length > 0) {
    const u = queue.shift();
    topo.push(u);
    for (const v of edges[u]) {
      indegree[v]--;
      if (indegree[v] === 0) queue.push(v);
    }
  }

  const startId = id(startRow, startCol);
  const ways = Array(nodeCount).fill(0n);
  ways[startId] = 1n;

  for (const u of topo) {
    const w = ways[u];
    if (w === 0n) continue;
    for (const v of edges[u]) {
      ways[v] += w;
    }
  }

  const result = ways[exitId];
  if (result <= BigInt(Number.MAX_SAFE_INTEGER)) {
    return Number(result);
  }
  return result.toString();
}

const input = loadInput();
console.log("Day 07 - Part 1:", part1(input));
console.log("Day 07 - Part 2:", part2(input));
