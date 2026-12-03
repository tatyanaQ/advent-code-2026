const { readFile, arraySum } = require("../utils");

function solvePuzzle(inputFileName) {
  const lines = readFile({ fileName: inputFileName, trimmed: true });

  const tree = "#";

  const map = lines.map((line) => line.split(""));

  const counts = map.map((line, rowIndex) => {
    return line.map((place, colIndex) => {
      if (place !== tree) {
        return 0;
      }

      let count = 0;

      for (let i = colIndex + 1; i < line.length; i++) {
        if (line[i] !== tree) {
          continue;
        }

        const side = i - colIndex;

        if (
          map[rowIndex + side]?.[colIndex] === tree &&
          map[rowIndex + side]?.[colIndex + side] === tree
        ) {
          count++;
        }
      }

      return count;
    });
  });

  const count = arraySum(counts.map(arraySum));

  console.log(count);
}

module.exports = {
  solvePuzzle,
};
