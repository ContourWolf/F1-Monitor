import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Career stats actualizate cu date din 2026 (incluzând sezonul 2025)
const ALL_STATS = [
  { driverId: "lewis-hamilton",   wins: 105, podiums: 210, poles: 106, points: 5069.5, seasons: 20, races: 355 },
  { driverId: "max-verstappen",   wins: 71,  podiums: 145, poles: 58,  points: 3470.5, seasons: 11, races: 220 },
  { driverId: "fernando-alonso",  wins: 32,  podiums: 106, poles: 22,  points: 2393,   seasons: 24, races: 400 },
  { driverId: "lando-norris",     wins: 11,  podiums: 56,  poles: 21,  points: 1481,   seasons: 7,  races: 145 },
  { driverId: "carlos-sainz",     wins: 4,   podiums: 35,  poles: 6,   points: 1340.5, seasons: 12, races: 259 },
  { driverId: "charles-leclerc",  wins: 8,   podiums: 60,  poles: 28,  points: 1062,   seasons: 8,  races: 157 },
  { driverId: "george-russell",   wins: 6,   podiums: 32,  poles: 9,   points: 850,    seasons: 7,  races: 145 },
  { driverId: "valtteri-bottas",  wins: 10,  podiums: 67,  poles: 20,  points: 1797,   seasons: 12, races: 257 },
  { driverId: "sergio-perez",     wins: 6,   podiums: 37,  poles: 3,   points: 1356,   seasons: 14, races: 281 },
  { driverId: "oscar-piastri",    wins: 9,   podiums: 38,  poles: 10,  points: 842,    seasons: 3,  races: 62  },
  { driverId: "pierre-gasly",     wins: 1,   podiums: 6,   poles: 1,   points: 487,    seasons: 9,  races: 215 },
  { driverId: "esteban-ocon",     wins: 1,   podiums: 4,   poles: 0,   points: 484,    seasons: 9,  races: 212 },
  { driverId: "nico-hulkenberg",  wins: 0,   podiums: 1,   poles: 1,   points: 622,    seasons: 14, races: 272 },
  { driverId: "lance-stroll",     wins: 0,   podiums: 3,   poles: 1,   points: 325,    seasons: 9,  races: 186 },
  { driverId: "alexander-albon",  wins: 0,   podiums: 2,   poles: 0,   points: 314,    seasons: 6,  races: 154 },
  { driverId: "kimi-antonelli",   wins: 3,   podiums: 8,   poles: 4,   points: 200,    seasons: 2,  races: 38  },
  { driverId: "liam-lawson",      wins: 0,   podiums: 0,   poles: 0,   points: 54,     seasons: 3,  races: 62  },
  { driverId: "isack-hadjar",     wins: 0,   podiums: 1,   poles: 0,   points: 55,     seasons: 2,  races: 38  },
  { driverId: "gabriel-bortoleto",wins: 0,   podiums: 0,   poles: 0,   points: 21,     seasons: 2,  races: 38  },
  { driverId: "ollie-bearman",    wins: 0,   podiums: 0,   poles: 0,   points: 65,     seasons: 2,  races: 42  },
  { driverId: "franco-colapinto", wins: 0,   podiums: 0,   poles: 0,   points: 12,     seasons: 2,  races: 43  },
  { driverId: "arvid-lindblad",   wins: 0,   podiums: 0,   poles: 0,   points: 4,      seasons: 1,  races: 8   },
];

async function main() {
  console.log('Updating career stats...');
  let updated = 0;
  let created = 0;

  for (const stats of ALL_STATS) {
    const { driverId, ...data } = stats;

    const existing = await prisma.careerStats.findUnique({ where: { driverId } });

    if (existing) {
      await prisma.careerStats.update({ where: { driverId }, data });
      console.log(`  ↑ updated  ${driverId}`);
      updated++;
    } else {
      await prisma.careerStats.create({ data: { driverId, ...data } });
      console.log(`  + created  ${driverId}`);
      created++;
    }
  }

  console.log(`\nDone — updated ${updated}, created ${created} career stat records.`);
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
