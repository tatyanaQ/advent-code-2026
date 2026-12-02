const { readFile } = require("../utils");

function getProgram(initialProgram, waypointsBase) {
  let waypoints = waypointsBase;

  let position = 0;
  let initialProgramPoints = initialProgram.split("");
  const program = [];

  while (initialProgramPoints.length) {
    const distanceEntries = Array.from(new Set(initialProgramPoints)).map(
      (wp) => {
        let nextIndex = waypoints.indexOf(wp, position + 1);

        if (nextIndex === -1) {
          waypoints = waypoints.concat(waypointsBase);
          nextIndex = waypoints.indexOf(wp, position + 1);
        }

        return [wp, nextIndex];
      },
    );

    const [[wp, index]] = distanceEntries.sort(
      ([wpA, indexA], [waypointsBase, indexB]) => indexB - indexA,
    );

    program.push(wp);
    position = index;
    initialProgramPoints.splice(initialProgramPoints.indexOf(wp), 1);
  }

  return program.join("");
}

function solvePuzzle(inputFileName) {
  const [initialProgram] = readFile({ fileName: inputFileName, trimmed: true });

  const waypointsBase = "roygbv";
  const program = getProgram(initialProgram, waypointsBase);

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
