export const POINTS_SYSTEM = {
  1: 25, 2: 18, 3: 15, 4: 12, 5: 10,
  6: 8,  7: 6,  8: 4,  9: 2,  10: 1
};

export function calculateDriverStandings(raceResults) {
  const standings = {};

  raceResults.forEach(race => {
    race.results.forEach(result => {
      if (!standings[result.driverId]) {
        standings[result.driverId] = { points: 0, wins: 0, podiums: 0, poles: 0, racePoints: {} };
      }
      const pts = POINTS_SYSTEM[result.position] || 0;
      standings[result.driverId].points += pts;
      standings[result.driverId].racePoints[result.raceId] = pts;
      if (result.position === 1) standings[result.driverId].wins++;
      if (result.position <= 3) standings[result.driverId].podiums++;
      if (race.poleDriverId === result.driverId) standings[result.driverId].poles++;
    });
  });

  return Object.entries(standings)
    .map(([id, stats]) => ({ driverId: id, ...stats }))
    .sort((a, b) => b.points - a.points || b.wins - a.wins);
}

export function calculateConstructorStandings(raceResults, drivers) {
  const teamPoints = {};
  const driverTeamMap = Object.fromEntries(drivers.map(d => [d.id, d.teamId]));

  raceResults.forEach(race => {
    race.results.forEach(result => {
      const teamId = driverTeamMap[result.driverId];
      if (!teamId) return;
      if (!teamPoints[teamId]) teamPoints[teamId] = { points: 0, wins: 0 };
      teamPoints[teamId].points += POINTS_SYSTEM[result.position] || 0;
      if (result.position === 1) teamPoints[teamId].wins++;
    });
  });

  return Object.entries(teamPoints)
    .map(([id, stats]) => ({ teamId: id, ...stats }))
    .sort((a, b) => b.points - a.points || b.wins - a.wins);
}
