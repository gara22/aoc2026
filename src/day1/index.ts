import { readFile } from "fs/promises";
const file = "input.txt";
const lines = await readFile(`./src/day1/${file}`, {
  encoding: "utf8",
});

const inputs = lines.split("\n");

function solve() {
  const counterObj: Record<number, number> = {};

  inputs
    .map((str) => Number(str))
    .forEach((el) => {
      if (counterObj[el]) {
        counterObj[el] = counterObj[el] + 1;
      } else {
        counterObj[el] = 1;
      }
    });
  const sorted = Object.entries(counterObj).toSorted((a, b) => b[1] - a[1]);
  return sorted.slice(0, 3).reduce((prev, acc) => prev * Number(acc[0]), 1);
}

console.log(solve());
