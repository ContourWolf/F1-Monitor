import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function getRaces(req, res, next) {
  try {
    const seasonId = req.query.season || '2026';
    const races = await prisma.race.findMany({
      where: { seasonId },
      include: {
        results: {
          include: {
            driver: { select: { id: true, firstName: true, lastName: true } },
            team: { select: { id: true, shortName: true, color: true } },
          },
          orderBy: { position: 'asc' },
          take: 3,
        },
      },
      orderBy: { round: 'asc' },
    });
    res.json(races);
  } catch (err) {
    next(err);
  }
}

export async function getRace(req, res, next) {
  try {
    const race = await prisma.race.findUnique({
      where: { id: req.params.id },
      include: {
        results: {
          include: {
            driver: { select: { id: true, firstName: true, lastName: true, number: true, nationality: true } },
            team: { select: { id: true, name: true, shortName: true, color: true } },
          },
          orderBy: [
            { dnf: 'asc' },
            { position: 'asc' },
          ],
        },
        season: { select: { id: true, year: true } },
      },
    });
    if (!race) return res.status(404).json({ error: 'Race not found' });
    res.json(race);
  } catch (err) {
    next(err);
  }
}

export async function getSeasons(req, res, next) {
  try {
    const seasons = await prisma.season.findMany({ orderBy: { year: 'desc' } });
    res.json(seasons);
  } catch (err) {
    next(err);
  }
}
