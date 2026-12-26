import fs from "fs";

const fileName = fs.readdirSync("/input")[0];
const inputText = fs.readFileSync("/input/" + fileName, "utf8");
const inputLines = inputText.slice(0, -1).split("\n");

function swapLine(line) {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const hold = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = hold;
  }
  return chars.join("");
}

const outputLines = inputLines.map(swapLine);
const outputText = outputLines.join("\n") + "\n";
fs.writeFileSync("/output/" + fileName.slice(0, -2) + "out", outputText);
