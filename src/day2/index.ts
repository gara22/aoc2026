import { readFile } from "fs/promises";
const file = "input.txt";
const lines = await readFile(`./src/day2/${file}`, {
  encoding: "utf8",
});

const inputs = lines.split("\n");

//roygbv
const positions: Record<string, number> = {
  r: 6,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

function solve() {
  const input = inputs[0];

  // rearrange input
  const rearrangedInput = input
    .split("")
    .toSorted((a, b) => positions[b] - positions[a])
    .join("");

  return calculateDistanceOfSequence(rearrangedInput);
}

function calculateDistance(current: string, color: string) {
  const diff = Math.abs(positions[color] - positions[current]);
  return positions[current] < positions[color] ? diff : 6 - diff;
}

function calculateDistanceOfSequence(input: string) {
  let sum = 0;
  let position = "r";

  for (const color of input) {
    sum += calculateDistance(position, color);
    position = color;
  }

  return sum;
}

console.log(solve());
