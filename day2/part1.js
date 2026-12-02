const { readFile } = require("../utils");

function solvePuzzle(inputFileName) {
  const [program] = readFile({ fileName: inputFileName, trimmed: true });

  const waypointsBase = "roygbv";
  let waypoints = waypointsBase;

  let position = 0;
  let distance = 0;

  program.split("").forEach((wp) => {
    let nextIndex = waypoints.indexOf(wp, position + 1);

    if (nextIndex === -1) {
      waypoints = waypoints.concat(waypointsBase);
      nextIndex = waypoints.indexOf(wp, position + 1);
    }

    distance = distance + (nextIndex - position);
    position = nextIndex;
  });

  console.log(distance);
}

module.exports = {
  solvePuzzle,
};
