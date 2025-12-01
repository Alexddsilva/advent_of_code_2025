const fs = require("fs");
const path = require("path");

const MAX_ROTATION = 100;
const INITIAL_ROTATION = 50;

function loadInput(dayFile) {
  const filePath = path.join(__dirname, "..", "..", "inputs", dayFile);
  const data = fs.readFileSync(filePath, "utf8");
  return data.trim().split("\n");
}

function solvePart1(input) {
  let currentRotationInitValue = INITIAL_ROTATION;
  let pwNumber = 0;

  console.log(`The dial starts by pointing at ${currentRotationInitValue}`);

  for (const line of input) {
    const rotationNumber = Number(line.slice(1));

    if (line.startsWith("L")) {
      currentRotationInitValue =
        (((currentRotationInitValue - rotationNumber) % MAX_ROTATION) +
          MAX_ROTATION) %
        MAX_ROTATION;
    }

    if (line.startsWith("R")) {
      currentRotationInitValue =
        (((currentRotationInitValue + rotationNumber) % MAX_ROTATION) +
          MAX_ROTATION) %
        MAX_ROTATION;
    }

    console.log(
      `The dial is rotated ${line} to point at ${currentRotationInitValue}`
    );
    if (currentRotationInitValue === 0) pwNumber++;
  }

  console.log(`PW Part 1: ${pwNumber}`);
  return pwNumber;
}

function solvePart2(input) {
  let currentRotationInitValue = INITIAL_ROTATION;
  let pwNumber = 0;

  console.log(`The dial starts by pointing at ${currentRotationInitValue}`);

  for (const line of input) {
    const rotationNumber = Number(line.slice(1));

    if (line.startsWith("L")) {
      for (let i = 0; i < rotationNumber; i++) {
        currentRotationInitValue =
          (((currentRotationInitValue - 1) % MAX_ROTATION) + MAX_ROTATION) %
          MAX_ROTATION;

        if (currentRotationInitValue === 0) pwNumber++;
      }
    }

    if (line.startsWith("R")) {
      for (let i = 0; i < rotationNumber; i++) {
        currentRotationInitValue =
          (((currentRotationInitValue + 1) % MAX_ROTATION) + MAX_ROTATION) %
          MAX_ROTATION;

        if (currentRotationInitValue === 0) pwNumber++;
      }
    }

    console.log(
      `The dial is rotated ${line} to point at ${currentRotationInitValue}`
    );
  }

  console.log(`PW Part 2: ${pwNumber}`);
  return pwNumber;
}

function part1() {
  const input = loadInput("day01.txt");
  return solvePart1(input);
}

function part2() {
  const input = loadInput("day01.txt");
  return solvePart2(input);
}

part1();
part2();
