const { readFile, arrayMultiplication } = require("../utils");

function solvePuzzle(inputFileName) {
  const lines = readFile({ fileName: inputFileName, trimmed: true });

  const stats = lines.reduce((acc, num) => {
    return { ...acc, [num]: (acc[num] ?? 0) + 1 };
  }, {});

  const sorted = Object.entries(stats).sort(
    ([numA, countA], [numB, countB]) => countB - countA,
  );

  const result = arrayMultiplication(
    sorted.slice(0, 3).map(([num, count]) => Number(num)),
  );

  console.log(result);
}

module.exports = {
  solvePuzzle,
};
