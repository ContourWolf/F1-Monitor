import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

const POINTS_SYSTEM = { 1:25, 2:18, 3:15, 4:12, 5:10, 6:8, 7:6, 8:4, 9:2, 10:1 };

export async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const admin = await prisma.admin.findUnique({ where: { username } });
    if (!admin) return res.status(401).json({ error: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { id: admin.id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ token, username: admin.username });
  } catch (err) {
    next(err);
  }
}

export async function addRaceResults(req, res, next) {
  try {
    const { id: raceId } = req.params;
    const { results, poleDriverId } = req.body;

    if (!results || !Array.isArray(results)) {
      return res.status(400).json({ error: 'results array required' });
    }

    // Fetch drivers to get teamId if not provided
    const driverIds = results.map(r => r.driverId);
    const drivers = await prisma.driver.findMany({
      where: { id: { in: driverIds } },
      select: { id: true, teamId: true },
    });
    const driverTeamMap = Object.fromEntries(drivers.map(d => [d.id, d.teamId]));

    const resultsWithPoints = results.map(r => ({
      raceId,
      driverId: r.driverId,
      teamId: r.teamId || driverTeamMap[r.driverId],
      position: r.dnf ? null : r.position,
      dnf: r.dnf || false,
      dnfReason: r.dnfReason || null,
      points: r.dnf ? 0 : (POINTS_SYSTEM[r.position] || 0),
      gridPosition: r.gridPosition || null,
    }));

    await prisma.$transaction([
      prisma.raceResult.deleteMany({ where: { raceId } }),
      prisma.raceResult.createMany({ data: resultsWithPoints }),
      prisma.race.update({
        where: { id: raceId },
        data: { status: 'COMPLETED', poleDriverId: poleDriverId || null },
      }),
    ]);

    res.json({ success: true, message: `Results saved for race ${raceId}` });
  } catch (err) {
    next(err);
  }
}

export async function updateRaceStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!['UPCOMING', 'COMPLETED', 'CANCELLED'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const race = await prisma.race.update({ where: { id }, data: { status } });
    res.json(race);
  } catch (err) {
    next(err);
  }
}

export async function createRace(req, res, next) {
  try {
    const { round, name, circuit, country, flag, date, sprintDate, seasonId } = req.body;
    const race = await prisma.race.create({
      data: { round, name, circuit, country, flag, date: new Date(date), sprintDate: sprintDate ? new Date(sprintDate) : null, seasonId },
    });
    res.status(201).json(race);
  } catch (err) {
    next(err);
  }
}

export async function updateDriver(req, res, next) {
  try {
    const { id } = req.params;
    const { bio, teamId, active } = req.body;
    const driver = await prisma.driver.update({
      where: { id },
      data: { bio, teamId, active },
    });
    res.json(driver);
  } catch (err) {
    next(err);
  }
}

export async function addChampionship(req, res, next) {
  try {
    const { year, type, driverId, teamId } = req.body;
    const champ = await prisma.championship.upsert({
      where: { year_type: { year, type } },
      update: { driverId, teamId },
      create: { year, type, driverId, teamId },
    });
    res.json(champ);
  } catch (err) {
    next(err);
  }
}

export async function getAdminRaces(req, res, next) {
  try {
    const season = await prisma.season.findFirst({ where: { current: true } });
    const races = await prisma.race.findMany({
      where: { seasonId: season?.id || '2026' },
      include: {
        results: { select: { driverId: true } },
      },
      orderBy: { round: 'asc' },
    });
    res.json(races);
  } catch (err) {
    next(err);
  }
}
