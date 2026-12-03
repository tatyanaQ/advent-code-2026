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

      for (let i = rowIndex; i < map.length; i++) {
        for (let j = colIndex + 1; j < line.length; j++) {
          if (map[i][j] !== tree) {
            continue;
          }

          const sideI = i - rowIndex;
          const sideJ = j - colIndex;

          if (
            map[rowIndex + sideJ]?.[colIndex - sideI] === tree &&
            map[i + sideJ]?.[j - sideI] === tree
          ) {
            count++;
          }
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
