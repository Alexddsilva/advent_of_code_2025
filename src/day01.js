const fs = require("fs");
const path = require("path");

const MAX_ROTATION = 100;
const INITIAL_ROTATION = 50;

let currentRotationInitValue = INITIAL_ROTATION;
let pwNumber = 0;

function loadInput(dayFile) {
  const filePath = path.join(__dirname, "..", "inputs", dayFile);
  const data = fs.readFileSync(filePath, "utf8");
  return data.trim().split("\n");
}

function findPw(input) {
  console.log(`The dial starts bu pointing at ${currentRotationInitValue}`);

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
  console.log(`PW: ${pwNumber}`);
}

function part1() {
  const input = loadInput("day01.txt");
  console.log(input);

  findPw(input);
}

part1();
