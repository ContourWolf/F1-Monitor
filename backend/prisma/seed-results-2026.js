import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const DRIVER = {
  1:  { id: 'lando-norris',      team: 'mclaren' },
  3:  { id: 'max-verstappen',    team: 'red-bull' },
  5:  { id: 'gabriel-bortoleto', team: 'audi' },
  6:  { id: 'isack-hadjar',      team: 'red-bull' },
  10: { id: 'pierre-gasly',      team: 'alpine' },
  11: { id: 'sergio-perez',      team: 'cadillac' },
  12: { id: 'kimi-antonelli',    team: 'mercedes' },
  14: { id: 'fernando-alonso',   team: 'aston-martin' },
  16: { id: 'charles-leclerc',   team: 'ferrari' },
  18: { id: 'lance-stroll',      team: 'aston-martin' },
  23: { id: 'alexander-albon',   team: 'williams' },
  27: { id: 'nico-hulkenberg',   team: 'audi' },
  30: { id: 'liam-lawson',       team: 'racing-bulls' },
  31: { id: 'esteban-ocon',      team: 'haas' },
  41: { id: 'arvid-lindblad',    team: 'racing-bulls' },
  43: { id: 'franco-colapinto',  team: 'alpine' },
  44: { id: 'lewis-hamilton',    team: 'ferrari' },
  55: { id: 'carlos-sainz',      team: 'williams' },
  63: { id: 'george-russell',    team: 'mercedes' },
  77: { id: 'valtteri-bottas',   team: 'cadillac' },
  81: { id: 'oscar-piastri',     team: 'mclaren' },
  87: { id: 'ollie-bearman',     team: 'haas' },
};

// r(no, pos, pts, dnf?, dnfReason?)
const r = (no, pos, pts, dnf = false, dnfReason = null) => ({
  driverId: DRIVER[no].id, teamId: DRIVER[no].team,
  position: dnf ? null : pos, points: pts, dnf, dnfReason,
});

const RACE_DATA = [
  {
    round: 1,
    poleDriverId: 'george-russell',
    results: [
      r(63, 1, 25), r(12, 2, 18), r(16, 3, 15), r(44, 4, 12),
      r(1,  5, 10), r(3,  6,  8), r(87, 7,  6), r(41, 8,  4),
      r(5,  9,  2), r(10,10,  1), r(31,11,  0), r(23,12,  0),
      r(30,13,  0), r(43,14,  0), r(55,15,  0), r(11,16,  0),
      r(18, null, 0, true, 'Retired'), r(14, null, 0, true, 'DNF'),
      r(77, null, 0, true, 'DNF'),    r(6,  null, 0, true, 'DNF'),
      r(81, null, 0, true, 'DNS'),    r(27, null, 0, true, 'DNS'),
    ],
  },
  {
    round: 2,
    poleDriverId: 'kimi-antonelli',
    results: [
      r(12, 1, 25), r(63, 2, 18), r(44, 3, 15), r(16, 4, 12),
      r(87, 5, 10), r(10, 6,  8), r(30, 7,  6), r(6,  8,  4),
      r(55, 9,  2), r(43,10,  1), r(27,11,  0), r(41,12,  0),
      r(77,13,  0), r(31,14,  0), r(11,15,  0),
      r(3,  null, 0, true, 'DNF'), r(14, null, 0, true, 'DNF'),
      r(18, null, 0, true, 'DNF'), r(81, null, 0, true, 'DNS'),
      r(1,  null, 0, true, 'DNS'), r(5,  null, 0, true, 'DNS'),
      r(23, null, 0, true, 'DNS'),
    ],
  },
  {
    round: 3,
    poleDriverId: 'kimi-antonelli',
    results: [
      r(12, 1, 25), r(81, 2, 18), r(16, 3, 15), r(63, 4, 12),
      r(1,  5, 10), r(44, 6,  8), r(10, 7,  6), r(3,  8,  4),
      r(30, 9,  2), r(31,10,  1), r(27,11,  0), r(6, 12,  0),
      r(5, 13,  0), r(41,14,  0), r(55,15,  0), r(43,16,  0),
      r(11,17,  0), r(14,18,  0), r(77,19,  0), r(23,20,  0),
      r(18, null, 0, true, 'DNF'), r(87, null, 0, true, 'DNF'),
    ],
  },
  {
    round: 6, // Miami — rounds 4 (Bahrain) and 5 (Saudi Arabia) cancelled
    poleDriverId: 'kimi-antonelli',
    results: [
      r(12, 1, 25), r(1,  2, 18), r(81, 3, 15), r(63, 4, 12),
      r(3,  5, 10), r(44, 6,  8), r(43, 7,  6), r(16, 8,  4),
      r(55, 9,  2), r(23,10,  1), r(87,11,  0), r(5, 12,  0),
      r(31,13,  0), r(41,14,  0), r(14,15,  0), r(11,16,  0),
      r(18,17,  0), r(77,18,  0),
      r(27, null, 0, true, 'DNF'), r(30, null, 0, true, 'DNF'),
      r(10, null, 0, true, 'DNF'), r(6,  null, 0, true, 'DNF'),
    ],
  },
];

async function main() {
  console.log('Seeding 2026 race results...\n');

  for (const rd of RACE_DATA) {
    // Find the race by round
    const race = await prisma.race.findFirst({
      where: { seasonId: '2026', round: rd.round },
    });
    if (!race) { console.error(`Race round ${rd.round} not found!`); continue; }

    // Mark as COMPLETED and set pole
    await prisma.race.update({
      where: { id: race.id },
      data: { status: 'COMPLETED', poleDriverId: rd.poleDriverId },
    });

    // Delete existing results (idempotent re-run)
    await prisma.raceResult.deleteMany({ where: { raceId: race.id } });

    // Insert results
    await prisma.raceResult.createMany({
      data: rd.results.map(res => ({ ...res, raceId: race.id })),
    });

    const pts = rd.results.reduce((s, x) => s + x.points, 0);
    console.log(`  ✓ Round ${rd.round} — ${race.name} (${rd.results.length} entries, ${pts} pts distributed)`);
  }

  // Mark Bahrain (round 4) and Saudi Arabia (round 5) as CANCELLED
  for (const round of [4, 5]) {
    const race = await prisma.race.findFirst({ where: { seasonId: '2026', round } });
    if (race) {
      await prisma.race.update({ where: { id: race.id }, data: { status: 'CANCELLED' } });
      console.log(`  ✗ Round ${round} — ${race.name} CANCELLED (war)`);
    }
  }

  console.log('\nDone. Standings will be recalculated automatically from results.');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
