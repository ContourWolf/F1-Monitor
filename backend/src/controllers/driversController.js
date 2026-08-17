import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getDrivers(req, res, next) {
  try {
    const drivers = await prisma.driver.findMany({
      where: { active: true },
      include: {
        team: { select: { id: true, name: true, shortName: true, color: true } },
        careerStats: true,
      },
      orderBy: { lastName: 'asc' },
    });

    // Attach current season points
    const season = await prisma.season.findFirst({ where: { current: true } });
    if (season) {
      const results = await prisma.raceResult.findMany({
        where: { race: { seasonId: season.id } },
        select: { driverId: true, points: true, position: true },
      });
      const pointsMap = {};
      const winsMap = {};
      results.forEach(r => {
        pointsMap[r.driverId] = (pointsMap[r.driverId] || 0) + r.points;
        if (r.position === 1) winsMap[r.driverId] = (winsMap[r.driverId] || 0) + 1;
      });
      drivers.forEach(d => {
        d.currentPoints = pointsMap[d.id] || 0;
        d.currentWins = winsMap[d.id] || 0;
      });
    }

    res.json(drivers);
  } catch (err) {
    next(err);
  }
}

export async function getDriver(req, res, next) {
  try {
    const driver = await prisma.driver.findUnique({
      where: { id: req.params.id },
      include: {
        team: true,
        careerStats: true,
        championships: true,
      },
    });
    if (!driver) return res.status(404).json({ error: 'Driver not found' });

    // Last 5 race results
    const recentResults = await prisma.raceResult.findMany({
      where: { driverId: req.params.id },
      include: { race: { select: { id: true, name: true, date: true, round: true } } },
      orderBy: { race: { date: 'desc' } },
      take: 5,
    });

    // Last 10 wins
    const wins = await prisma.raceResult.findMany({
      where: { driverId: req.params.id, position: 1 },
      include: { race: { select: { id: true, name: true, date: true, seasonId: true } } },
      orderBy: { race: { date: 'desc' } },
      take: 10,
    });

    res.json({ ...driver, recentResults, wins });
  } catch (err) {
    next(err);
  }
}

export async function getDriverResults(req, res, next) {
  try {
    const results = await prisma.raceResult.findMany({
      where: { driverId: req.params.id },
      include: {
        race: { select: { id: true, name: true, date: true, round: true, seasonId: true } },
        team: { select: { id: true, shortName: true, color: true } },
      },
      orderBy: { race: { date: 'desc' } },
    });
    res.json(results);
  } catch (err) {
    next(err);
  }
}
