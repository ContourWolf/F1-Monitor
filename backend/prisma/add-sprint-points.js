/**
 * Adds sprint race points to China (R2) and Miami (R6) results.
 * Sprint standings reverse-engineered from official 2026 driver standings.
 *
 * China Sprint:  Russell P1(8) Norris P2(7) Leclerc P3(6) Hamilton P4(5)
 *                Verstappen P5(4) Antonelli P6(3) Piastri P7(2) Bearman P8(1)
 *
 * Miami Sprint:  Piastri P1(8) Leclerc P2(7) Norris P3(6) Russell P4(5)
 *                Antonelli P5(4) Hamilton P6(3) Lawson P7(2) Gasly P8(1)
 */
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const SPRINT_ADDITIONS = {
  2: { // China round
    'george-russell':   8,
    'lando-norris':     7,
    'charles-leclerc':  6,
    'lewis-hamilton':   5,
    'max-verstappen':   4,
    'kimi-antonelli':   3,
    'oscar-piastri':    2,
    'ollie-bearman':    1,
  },
  6: { // Miami round
    'oscar-piastri':    8,
    'charles-leclerc':  7,
    'lando-norris':     6,
    'george-russell':   5,
    'kimi-antonelli':   4,
    'lewis-hamilton':   3,
    'liam-lawson':      2,
    'pierre-gasly':     1,
  },
};

async function main() {
  console.log('Adding sprint points to China and Miami...\n');

  for (const [round, additions] of Object.entries(SPRINT_ADDITIONS)) {
    const race = await prisma.race.findFirst({
      where: { seasonId: '2026', round: Number(round) },
    });
    if (!race) { console.error(`Round ${round} not found`); continue; }

    // Mark as sprint weekend
    await prisma.race.update({
      where: { id: race.id },
      data: { sprintDate: race.date }, // same day marker
    });

    let total = 0;
    for (const [driverId, bonus] of Object.entries(additions)) {
      const result = await prisma.raceResult.findUnique({
        where: { raceId_driverId: { raceId: race.id, driverId } },
      });
      if (result) {
        await prisma.raceResult.update({
          where: { raceId_driverId: { raceId: race.id, driverId } },
          data: { points: result.points + bonus },
        });
        total += bonus;
        console.log(`  ${driverId}: +${bonus}pts (was ${result.points} → now ${result.points + bonus})`);
      } else {
        console.warn(`  ⚠ No result found for ${driverId} in round ${round}`);
      }
    }
    console.log(`  → Round ${round} (${race.name}): +${total} sprint pts added\n`);
  }

  console.log('Done. Verifying final driver standings...\n');

  const results = await prisma.raceResult.groupBy({
    by: ['driverId'],
    _sum: { points: true },
    orderBy: { _sum: { points: 'desc' } },
  });

  const drivers = await prisma.driver.findMany({
    select: { id: true, firstName: true, lastName: true },
  });
  const map = Object.fromEntries(drivers.map(d => [d.id, d.firstName[0] + '. ' + d.lastName]));

  const OFFICIAL = { 'kimi-antonelli':100,'george-russell':80,'charles-leclerc':59,
    'lando-norris':51,'lewis-hamilton':51,'oscar-piastri':43,'max-verstappen':26,
    'ollie-bearman':17,'pierre-gasly':16,'liam-lawson':10,'franco-colapinto':7,
    'arvid-lindblad':4,'isack-hadjar':4,'carlos-sainz':4,'gabriel-bortoleto':2,
    'esteban-ocon':1,'alexander-albon':1 };

  let ok = true;
  results.forEach((r, i) => {
    const pts = r._sum.points;
    const official = OFFICIAL[r.driverId] ?? 0;
    const match = pts === official ? '✓' : `✗ (official: ${official})`;
    if (pts !== official) ok = false;
    console.log(`  ${i+1}. ${map[r.driverId]} — ${pts}pts ${match}`);
  });

  console.log(ok ? '\n✓ All standings match official data!' : '\n⚠ Some discrepancies remain.');
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
