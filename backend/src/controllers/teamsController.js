import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getTeams(req, res, next) {
  try {
    const teams = await prisma.team.findMany({
      include: {
        drivers: {
          where: { active: true },
          select: { id: true, firstName: true, lastName: true, number: true, nationality: true },
        },
        championships: true,
      },
      orderBy: { name: 'asc' },
    });
    res.json(teams);
  } catch (err) {
    next(err);
  }
}

export async function getTeam(req, res, next) {
  try {
    const team = await prisma.team.findUnique({
      where: { id: req.params.id },
      include: {
        drivers: {
          where: { active: true },
          include: { careerStats: true },
        },
        championships: true,
      },
    });
    if (!team) return res.status(404).json({ error: 'Team not found' });

    // All-time stats from race results
    const allResults = await prisma.raceResult.aggregate({
      where: { teamId: req.params.id },
      _sum: { points: true },
      _count: true,
    });

    const wins = await prisma.raceResult.count({
      where: { teamId: req.params.id, position: 1 },
    });
    const podiums = await prisma.raceResult.count({
      where: { teamId: req.params.id, position: { lte: 3 } },
    });

    res.json({
      ...team,
      allTimeStats: {
        points: allResults._sum.points || 0,
        races: allResults._count || 0,
        wins,
        podiums,
        championships: team.championships.length,
      },
    });
  } catch (err) {
    next(err);
  }
}
