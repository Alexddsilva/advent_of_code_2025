const fs = require("fs");
const path = require("path");

function loadInput() {
  const filePath = path.join(__dirname, "..", "..", "inputs", "day08.txt");
  return fs.readFileSync(filePath, "utf8").trimEnd();
}

function parsePoints(input) {
  return input
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line) => {
      const [x, y, z] = line.split(",").map((v) => Number(v.trim()));
      return { x, y, z };
    });
}

function buildEdges(points) {
  const edges = [];
  const n = points.length;

  for (let i = 0; i < n; i++) {
    const a = points[i];
    for (let j = i + 1; j < n; j++) {
      const b = points[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dz = a.z - b.z;
      const dist2 = dx * dx + dy * dy + dz * dz;
      edges.push({ i, j, d: dist2 });
    }
  }

  edges.sort((e1, e2) => e1.d - e2.d);
  return edges;
}

function createDSU(n) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const rank = new Array(n).fill(0);

  function find(x) {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  }

  function union(a, b) {
    let ra = find(a);
    let rb = find(b);
    if (ra === rb) return false;

    if (rank[ra] < rank[rb]) {
      parent[ra] = rb;
    } else if (rank[ra] > rank[rb]) {
      parent[rb] = ra;
    } else {
      parent[rb] = ra;
      rank[ra]++;
    }
    return true;
  }

  return { find, union };
}

function part1(points, edges) {
  const n = points.length;
  const { find, union } = createDSU(n);

  const K = 1000;
  const limit = Math.min(K, edges.length);

  for (let k = 0; k < limit; k++) {
    const { i, j } = edges[k];
    union(i, j);
  }

  const counts = new Map();
  for (let i = 0; i < n; i++) {
    const root = find(i);
    counts.set(root, (counts.get(root) || 0) + 1);
  }

  const sizes = Array.from(counts.values()).sort((a, b) => b - a);
  const a = sizes[0] || 0;
  const b = sizes[1] || 0;
  const c = sizes[2] || 0;

  return a * b * c;
}

function part2(points, edges) {
  const n = points.length;
  const { find, union } = createDSU(n);
  let components = n;
  let lastProduct = 0;

  for (const { i, j } of edges) {
    if (union(i, j)) {
      components--;
      if (components === 1) {
        lastProduct = points[i].x * points[j].x;
        break;
      }
    }
  }

  return lastProduct;
}

const input = loadInput();
const points = parsePoints(input);
const edges = buildEdges(points);

console.log("Day 08 - Part 1:", part1(points, edges));
console.log("Day 08 - Part 2:", part2(points, edges));
