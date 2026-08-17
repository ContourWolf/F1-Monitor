import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const TEAMS_2026 = [
  { id: "mclaren",      name: "McLaren Formula 1 Team",        shortName: "McLaren",      color: "#FF8000", nationality: "British",    founded: 1966 },
  { id: "red-bull",     name: "Oracle Red Bull Racing",         shortName: "Red Bull",     color: "#3671C6", nationality: "Austrian",   founded: 2005 },
  { id: "ferrari",      name: "Scuderia Ferrari HP",            shortName: "Ferrari",      color: "#E8002D", nationality: "Italian",    founded: 1950 },
  { id: "mercedes",     name: "Mercedes-AMG Petronas F1 Team",  shortName: "Mercedes",     color: "#00D2BE", nationality: "German",     founded: 2010 },
  { id: "aston-martin", name: "Aston Martin Aramco F1 Team",   shortName: "Aston Martin", color: "#229971", nationality: "British",    founded: 2018 },
  { id: "alpine",       name: "BWT Alpine F1 Team",             shortName: "Alpine",       color: "#FF87BC", nationality: "French",     founded: 2021 },
  { id: "williams",     name: "Williams Racing",                shortName: "Williams",     color: "#64C4FF", nationality: "British",    founded: 1977 },
  { id: "haas",         name: "MoneyGram Haas F1 Team",         shortName: "Haas",         color: "#B6BABD", nationality: "American",   founded: 2016 },
  { id: "racing-bulls", name: "Visa Cash App Racing Bulls",     shortName: "Racing Bulls", color: "#6692FF", nationality: "Italian",    founded: 2020 },
  { id: "audi",         name: "Audi F1 Team",                   shortName: "Audi",         color: "#BB0000", nationality: "German",     founded: 2026 },
  { id: "cadillac",     name: "Cadillac F1 Team",               shortName: "Cadillac",     color: "#C8102E", nationality: "American",   founded: 2026 },
];

const DRIVERS_2026 = [
  { id: "lando-norris",      number: 1,  firstName: "Lando",     lastName: "Norris",     teamId: "mclaren",      nationality: "British",       dateOfBirth: new Date("1999-11-13") },
  { id: "oscar-piastri",     number: 81, firstName: "Oscar",     lastName: "Piastri",    teamId: "mclaren",      nationality: "Australian",    dateOfBirth: new Date("2001-04-06") },
  { id: "max-verstappen",    number: 3,  firstName: "Max",       lastName: "Verstappen", teamId: "red-bull",     nationality: "Dutch",         dateOfBirth: new Date("1997-09-30") },
  { id: "isack-hadjar",      number: 6,  firstName: "Isack",     lastName: "Hadjar",     teamId: "red-bull",     nationality: "French",        dateOfBirth: new Date("2004-09-28") },
  { id: "charles-leclerc",   number: 16, firstName: "Charles",   lastName: "Leclerc",    teamId: "ferrari",      nationality: "Monégasque",    dateOfBirth: new Date("1997-10-16") },
  { id: "lewis-hamilton",    number: 44, firstName: "Lewis",     lastName: "Hamilton",   teamId: "ferrari",      nationality: "British",       dateOfBirth: new Date("1985-01-07") },
  { id: "george-russell",    number: 63, firstName: "George",    lastName: "Russell",    teamId: "mercedes",     nationality: "British",       dateOfBirth: new Date("1998-02-15") },
  { id: "kimi-antonelli",    number: 12, firstName: "Kimi",      lastName: "Antonelli",  teamId: "mercedes",     nationality: "Italian",       dateOfBirth: new Date("2006-08-25") },
  { id: "fernando-alonso",   number: 14, firstName: "Fernando",  lastName: "Alonso",     teamId: "aston-martin", nationality: "Spanish",       dateOfBirth: new Date("1981-07-29") },
  { id: "lance-stroll",      number: 18, firstName: "Lance",     lastName: "Stroll",     teamId: "aston-martin", nationality: "Canadian",      dateOfBirth: new Date("1998-10-29") },
  { id: "pierre-gasly",      number: 10, firstName: "Pierre",    lastName: "Gasly",      teamId: "alpine",       nationality: "French",        dateOfBirth: new Date("1996-02-07") },
  { id: "franco-colapinto",  number: 43, firstName: "Franco",    lastName: "Colapinto",  teamId: "alpine",       nationality: "Argentine",     dateOfBirth: new Date("2003-05-27") },
  { id: "carlos-sainz",      number: 55, firstName: "Carlos",    lastName: "Sainz",      teamId: "williams",     nationality: "Spanish",       dateOfBirth: new Date("1994-09-01") },
  { id: "alexander-albon",   number: 23, firstName: "Alexander", lastName: "Albon",      teamId: "williams",     nationality: "Thai",          dateOfBirth: new Date("1996-03-23") },
  { id: "esteban-ocon",      number: 31, firstName: "Esteban",   lastName: "Ocon",       teamId: "haas",         nationality: "French",        dateOfBirth: new Date("1996-09-17") },
  { id: "ollie-bearman",     number: 87, firstName: "Ollie",     lastName: "Bearman",    teamId: "haas",         nationality: "British",       dateOfBirth: new Date("2005-05-08") },
  { id: "liam-lawson",       number: 30, firstName: "Liam",      lastName: "Lawson",     teamId: "racing-bulls", nationality: "New Zealander", dateOfBirth: new Date("2002-02-11") },
  { id: "arvid-lindblad",    number: 41, firstName: "Arvid",     lastName: "Lindblad",   teamId: "racing-bulls", nationality: "British",       dateOfBirth: new Date("2007-08-08") },
  { id: "nico-hulkenberg",   number: 27, firstName: "Nico",      lastName: "Hülkenberg", teamId: "audi",         nationality: "German",        dateOfBirth: new Date("1987-08-19") },
  { id: "gabriel-bortoleto", number: 5,  firstName: "Gabriel",   lastName: "Bortoleto",  teamId: "audi",         nationality: "Brazilian",     dateOfBirth: new Date("2004-10-14") },
  { id: "sergio-perez",      number: 11, firstName: "Sergio",    lastName: "Pérez",      teamId: "cadillac",     nationality: "Mexican",       dateOfBirth: new Date("1990-01-26") },
  { id: "valtteri-bottas",   number: 77, firstName: "Valtteri",  lastName: "Bottas",     teamId: "cadillac",     nationality: "Finnish",       dateOfBirth: new Date("1989-08-28") },
];

const CALENDAR_2026 = [
  { round: 1,  name: "Australian Grand Prix",       circuit: "Albert Park Circuit",          country: "Australia",    flag: "🇦🇺", date: new Date("2026-03-15T05:00:00Z") },
  { round: 2,  name: "Chinese Grand Prix",          circuit: "Shanghai International Circuit", country: "China",       flag: "🇨🇳", date: new Date("2026-03-22T07:00:00Z") },
  { round: 3,  name: "Japanese Grand Prix",         circuit: "Suzuka International Racing Course", country: "Japan",  flag: "🇯🇵", date: new Date("2026-04-05T05:00:00Z") },
  { round: 4,  name: "Bahrain Grand Prix",          circuit: "Bahrain International Circuit", country: "Bahrain",     flag: "🇧🇭", date: new Date("2026-04-19T15:00:00Z") },
  { round: 5,  name: "Saudi Arabian Grand Prix",    circuit: "Jeddah Corniche Circuit",       country: "Saudi Arabia", flag: "🇸🇦", date: new Date("2026-04-26T17:00:00Z") },
  { round: 6,  name: "Miami Grand Prix",            circuit: "Miami International Autodrome", country: "United States",flag: "🇺🇸", date: new Date("2026-05-10T19:00:00Z"), sprintDate: new Date("2026-05-09T19:00:00Z") },
  { round: 7,  name: "Emilia Romagna Grand Prix",   circuit: "Autodromo Enzo e Dino Ferrari", country: "Italy",       flag: "🇮🇹", date: new Date("2026-05-24T13:00:00Z") },
  { round: 8,  name: "Monaco Grand Prix",           circuit: "Circuit de Monaco",             country: "Monaco",      flag: "🇲🇨", date: new Date("2026-05-31T13:00:00Z") },
  { round: 9,  name: "Spanish Grand Prix",          circuit: "Circuit de Barcelona-Catalunya", country: "Spain",      flag: "🇪🇸", date: new Date("2026-06-07T13:00:00Z") },
  { round: 10, name: "Canadian Grand Prix",         circuit: "Circuit Gilles Villeneuve",     country: "Canada",      flag: "🇨🇦", date: new Date("2026-06-21T18:00:00Z") },
  { round: 11, name: "Austrian Grand Prix",         circuit: "Red Bull Ring",                 country: "Austria",     flag: "🇦🇹", date: new Date("2026-06-28T13:00:00Z"), sprintDate: new Date("2026-06-27T13:00:00Z") },
  { round: 12, name: "British Grand Prix",          circuit: "Silverstone Circuit",           country: "Great Britain",flag: "🇬🇧", date: new Date("2026-07-05T14:00:00Z") },
  { round: 13, name: "Belgian Grand Prix",          circuit: "Circuit de Spa-Francorchamps",  country: "Belgium",     flag: "🇧🇪", date: new Date("2026-07-26T13:00:00Z") },
  { round: 14, name: "Hungarian Grand Prix",        circuit: "Hungaroring",                   country: "Hungary",     flag: "🇭🇺", date: new Date("2026-08-02T13:00:00Z") },
  { round: 15, name: "Dutch Grand Prix",            circuit: "Circuit Zandvoort",             country: "Netherlands", flag: "🇳🇱", date: new Date("2026-08-30T13:00:00Z") },
  { round: 16, name: "Italian Grand Prix",          circuit: "Autodromo Nazionale di Monza",  country: "Italy",       flag: "🇮🇹", date: new Date("2026-09-06T13:00:00Z") },
  { round: 17, name: "Azerbaijan Grand Prix",       circuit: "Baku City Circuit",             country: "Azerbaijan",  flag: "🇦🇿", date: new Date("2026-09-20T11:00:00Z") },
  { round: 18, name: "Singapore Grand Prix",        circuit: "Marina Bay Street Circuit",     country: "Singapore",   flag: "🇸🇬", date: new Date("2026-10-04T12:00:00Z") },
  { round: 19, name: "United States Grand Prix",    circuit: "Circuit of the Americas",       country: "United States",flag: "🇺🇸", date: new Date("2026-10-18T19:00:00Z"), sprintDate: new Date("2026-10-17T19:00:00Z") },
  { round: 20, name: "Mexico City Grand Prix",      circuit: "Autodromo Hermanos Rodriguez",  country: "Mexico",      flag: "🇲🇽", date: new Date("2026-10-25T19:00:00Z") },
  { round: 21, name: "São Paulo Grand Prix",        circuit: "Autodromo Jose Carlos Pace",    country: "Brazil",      flag: "🇧🇷", date: new Date("2026-11-08T17:00:00Z"), sprintDate: new Date("2026-11-07T17:00:00Z") },
  { round: 22, name: "Las Vegas Grand Prix",        circuit: "Las Vegas Strip Circuit",       country: "United States",flag: "🇺🇸", date: new Date("2026-11-21T06:00:00Z") },
  { round: 23, name: "Qatar Grand Prix",            circuit: "Lusail International Circuit",  country: "Qatar",       flag: "🇶🇦", date: new Date("2026-11-29T14:00:00Z"), sprintDate: new Date("2026-11-28T14:00:00Z") },
  { round: 24, name: "Abu Dhabi Grand Prix",        circuit: "Yas Marina Circuit",            country: "Abu Dhabi",   flag: "🇦🇪", date: new Date("2026-12-06T13:00:00Z") },
];

// Historical career stats pentru piloți de top
const CAREER_STATS = [
  { driverId: "lewis-hamilton",  wins: 103, podiums: 197, poles: 104, points: 4639.5, seasons: 19, races: 349 },
  { driverId: "max-verstappen",  wins: 62,  podiums: 111, poles: 42,  points: 2897,   seasons: 10, races: 210 },
  { driverId: "fernando-alonso", wins: 32,  podiums: 106, poles: 22,  points: 2267,   seasons: 24, races: 395 },
  { driverId: "charles-leclerc", wins: 8,   podiums: 42,  poles: 24,  points: 1062,   seasons: 7,  races: 145 },
  { driverId: "lando-norris",    wins: 5,   podiums: 35,  poles: 8,   points: 987,    seasons: 7,  races: 145 },
  { driverId: "carlos-sainz",    wins: 4,   podiums: 25,  poles: 6,   points: 1021,   seasons: 11, races: 210 },
  { driverId: "george-russell",  wins: 3,   podiums: 15,  poles: 4,   points: 558,    seasons: 6,  races: 123 },
  { driverId: "oscar-piastri",   wins: 3,   podiums: 12,  poles: 2,   points: 292,    seasons: 3,  races: 60  },
  { driverId: "valtteri-bottas", wins: 10,  podiums: 67,  poles: 20,  points: 1797,   seasons: 12, races: 257 },
  { driverId: "sergio-perez",    wins: 6,   podiums: 37,  poles: 3,   points: 1356,   seasons: 14, races: 280 },
  { driverId: "pierre-gasly",    wins: 1,   podiums: 4,   poles: 0,   points: 374,    seasons: 7,  races: 138 },
];

// Campionate istorice (selecție)
const CHAMPIONSHIPS = [
  { year: 2025, type: "DRIVERS",      driverId: "lando-norris" },
  { year: 2025, type: "CONSTRUCTORS", teamId: "mclaren" },
  { year: 2024, type: "DRIVERS",      driverId: "max-verstappen" },
  { year: 2024, type: "CONSTRUCTORS", teamId: "mclaren" },
  { year: 2023, type: "DRIVERS",      driverId: "max-verstappen" },
  { year: 2023, type: "CONSTRUCTORS", teamId: "red-bull" },
  { year: 2022, type: "DRIVERS",      driverId: "max-verstappen" },
  { year: 2022, type: "CONSTRUCTORS", teamId: "red-bull" },
  { year: 2021, type: "DRIVERS",      driverId: "max-verstappen" },
  { year: 2021, type: "CONSTRUCTORS", teamId: "mercedes" },
  { year: 2020, type: "DRIVERS",      driverId: "lewis-hamilton" },
  { year: 2020, type: "CONSTRUCTORS", teamId: "mercedes" },
  { year: 2019, type: "DRIVERS",      driverId: "lewis-hamilton" },
  { year: 2019, type: "CONSTRUCTORS", teamId: "mercedes" },
  { year: 2018, type: "DRIVERS",      driverId: "lewis-hamilton" },
  { year: 2018, type: "CONSTRUCTORS", teamId: "mercedes" },
  { year: 2017, type: "DRIVERS",      driverId: "lewis-hamilton" },
  { year: 2017, type: "CONSTRUCTORS", teamId: "mercedes" },
  { year: 2016, type: "DRIVERS",      driverId: "lewis-hamilton" },
  { year: 2016, type: "CONSTRUCTORS", teamId: "mercedes" },
  { year: 2015, type: "DRIVERS",      driverId: "lewis-hamilton" },
  { year: 2015, type: "CONSTRUCTORS", teamId: "mercedes" },
  { year: 2014, type: "DRIVERS",      driverId: "lewis-hamilton" },
  { year: 2014, type: "CONSTRUCTORS", teamId: "mercedes" },
];

async function main() {
  console.log('Seeding database...');

  // Teams
  for (const team of TEAMS_2026) {
    await prisma.team.upsert({
      where: { id: team.id },
      update: team,
      create: team,
    });
  }
  console.log(`✓ ${TEAMS_2026.length} teams seeded`);

  // Season 2026
  await prisma.season.upsert({
    where: { id: "2026" },
    update: { current: true },
    create: { id: "2026", year: 2026, current: true },
  });
  console.log('✓ Season 2026 seeded');

  // Drivers
  for (const driver of DRIVERS_2026) {
    await prisma.driver.upsert({
      where: { id: driver.id },
      update: driver,
      create: driver,
    });
  }
  console.log(`✓ ${DRIVERS_2026.length} drivers seeded`);

  // Career stats
  for (const stats of CAREER_STATS) {
    await prisma.careerStats.upsert({
      where: { driverId: stats.driverId },
      update: stats,
      create: stats,
    });
  }
  console.log(`✓ ${CAREER_STATS.length} career stats seeded`);

  // Calendar
  for (const race of CALENDAR_2026) {
    const existing = await prisma.race.findFirst({
      where: { seasonId: "2026", round: race.round },
    });
    if (existing) {
      await prisma.race.update({ where: { id: existing.id }, data: race });
    } else {
      await prisma.race.create({ data: { ...race, seasonId: "2026" } });
    }
  }
  console.log(`✓ ${CALENDAR_2026.length} races seeded`);

  // Championships
  for (const champ of CHAMPIONSHIPS) {
    await prisma.championship.upsert({
      where: { year_type: { year: champ.year, type: champ.type } },
      update: champ,
      create: champ,
    });
  }
  console.log(`✓ ${CHAMPIONSHIPS.length} championships seeded`);

  // Admin user
  const passwordHash = await bcrypt.hash('admin2026', 10);
  await prisma.admin.upsert({
    where: { username: 'admin' },
    update: {},
    create: { username: 'admin', passwordHash },
  });
  console.log('✓ Admin user seeded (username: admin, password: admin2026)');

  console.log('\n🏎️  Database seeded successfully!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
