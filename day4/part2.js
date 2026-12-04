const { readFile, chunk, arraySum } = require("../utils");

function good(symbols) {
  const unique = new Set(symbols);

  if (unique.size === 1 || (unique.size === 2 && unique.has("?"))) {
    return true;
  }

  return false;
}

function solvePuzzle(inputFileName) {
  const linesRaw = readFile({ fileName: inputFileName, trimmed: true });
  const lines = [linesRaw.join("")];

  const counts = lines.map((line, index) => {
    const symbols = line.split("");

    if (good(symbols)) {
      return 1;
    }

    let count = 2;
    while (true) {
      const grid = chunk(symbols, count);

      let allMatch = true;

      for (let i = 0; i < count; i++) {
        const column = grid.map((row) => row[i]).filter((symbol) => !!symbol);
        if (!good(column)) {
          allMatch = false;
        }
      }

      if (allMatch) {
        return count;
      }

      count++;
    }

    return count;
  });

  const result = arraySum(counts);

  console.log(result);
}

module.exports = {
  solvePuzzle,
};
