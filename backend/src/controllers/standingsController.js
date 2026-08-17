import { PrismaClient } from '@prisma/client';
import { POINTS_SYSTEM } from '../utils/points.js';

const prisma = new PrismaClient();

export async function getDriverStandings(req, res, next) {
  try {
    const seasonId = req.query.season || '2026';

    const races = await prisma.race.findMany({
      where: { seasonId, status: 'COMPLETED' },
      include: {
        results: {
          include: {
            driver: {
              select: { id: true, firstName: true, lastName: true, number: true, nationality: true },
            },
            team: { select: { id: true, shortName: true, color: true } },
          },
        },
      },
      orderBy: { round: 'asc' },
    });

    const standingsMap = {};

    races.forEach(race => {
      race.results.forEach(result => {
        const key = result.driverId;
        if (!standingsMap[key]) {
          standingsMap[key] = {
            driverId: key,
            driver: result.driver,
            team: result.team,
            points: 0,
            wins: 0,
            podiums: 0,
            poles: 0,
            racePoints: {},
          };
        }
        const pts = result.points;
        standingsMap[key].points += pts;
        standingsMap[key].racePoints[race.id] = { round: race.round, name: race.name, points: pts, position: result.position };
        if (result.position === 1) standingsMap[key].wins++;
        if (result.position && result.position <= 3) standingsMap[key].podiums++;
        if (race.poleDriverId === key) standingsMap[key].poles++;
      });
    });

    const standings = Object.values(standingsMap)
      .sort((a, b) => b.points - a.points || b.wins - a.wins)
      .map((entry, idx) => ({ ...entry, position: idx + 1 }));

    res.json({ season: seasonId, standings, races: races.map(r => ({ id: r.id, round: r.round, name: r.name })) });
  } catch (err) {
    next(err);
  }
}

export async function getConstructorStandings(req, res, next) {
  try {
    const seasonId = req.query.season || '2026';

    const races = await prisma.race.findMany({
      where: { seasonId, status: 'COMPLETED' },
      include: {
        results: {
          include: {
            team: { select: { id: true, name: true, shortName: true, color: true } },
            driver: { select: { id: true, firstName: true, lastName: true } },
          },
        },
      },
      orderBy: { round: 'asc' },
    });

    const standingsMap = {};

    races.forEach(race => {
      race.results.forEach(result => {
        const key = result.teamId;
        if (!standingsMap[key]) {
          standingsMap[key] = {
            teamId: key,
            team: result.team,
            points: 0,
            wins: 0,
            drivers: {},
          };
        }
        standingsMap[key].points += result.points;
        if (result.position === 1) standingsMap[key].wins++;
        if (!standingsMap[key].drivers[result.driverId]) {
          standingsMap[key].drivers[result.driverId] = { driver: result.driver, points: 0 };
        }
        standingsMap[key].drivers[result.driverId].points += result.points;
      });
    });

    const standings = Object.values(standingsMap)
      .map(entry => ({
        ...entry,
        drivers: Object.values(entry.drivers).sort((a, b) => b.points - a.points),
      }))
      .sort((a, b) => b.points - a.points || b.wins - a.wins)
      .map((entry, idx) => ({ ...entry, position: idx + 1 }));

    res.json({ season: seasonId, standings });
  } catch (err) {
    next(err);
  }
}

export async function getDriverPointsHistory(req, res, next) {
  try {
    const { driverId } = req.params;

    const results = await prisma.raceResult.findMany({
      where: { driverId },
      include: { race: { include: { season: true } } },
      orderBy: { race: { date: 'asc' } },
    });

    const bySeasonMap = {};
    results.forEach(r => {
      const year = r.race.season.year;
      if (!bySeasonMap[year]) bySeasonMap[year] = 0;
      bySeasonMap[year] += r.points;
    });

    const history = Object.entries(bySeasonMap)
      .map(([year, points]) => ({ year: parseInt(year), points }))
      .sort((a, b) => a.year - b.year);

    res.json(history);
  } catch (err) {
    next(err);
  }
}
