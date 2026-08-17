import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getHistoryByYear(req, res, next) {
  try {
    const year = parseInt(req.query.year || '2025');

    const championships = await prisma.championship.findMany({
      where: { year },
      include: {
        driver: { select: { id: true, firstName: true, lastName: true, nationality: true } },
        team: { select: { id: true, name: true, shortName: true, color: true } },
      },
    });

    res.json({ year, championships });
  } catch (err) {
    next(err);
  }
}

export async function getAllChampionships(req, res, next) {
  try {
    const championships = await prisma.championship.findMany({
      include: {
        driver: { select: { id: true, firstName: true, lastName: true, nationality: true } },
        team: { select: { id: true, name: true, shortName: true, color: true } },
      },
      orderBy: { year: 'desc' },
    });

    // Hall of fame: most driver championships
    const driverChamps = {};
    const teamChamps = {};
    championships.forEach(c => {
      if (c.type === 'DRIVERS' && c.driver) {
        const key = c.driverId;
        if (!driverChamps[key]) driverChamps[key] = { driver: c.driver, count: 0, years: [] };
        driverChamps[key].count++;
        driverChamps[key].years.push(c.year);
      }
      if (c.type === 'CONSTRUCTORS' && c.team) {
        const key = c.teamId;
        if (!teamChamps[key]) teamChamps[key] = { team: c.team, count: 0, years: [] };
        teamChamps[key].count++;
        teamChamps[key].years.push(c.year);
      }
    });

    const topDrivers = Object.values(driverChamps).sort((a, b) => b.count - a.count);
    const topTeams = Object.values(teamChamps).sort((a, b) => b.count - a.count);

    res.json({ championships, hallOfFame: { drivers: topDrivers, teams: topTeams } });
  } catch (err) {
    next(err);
  }
}
