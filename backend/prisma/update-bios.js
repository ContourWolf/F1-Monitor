import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const BIOS = {
  'lando-norris': `Lando Norris became the 2025 Formula 1 World Champion after a dramatic season that saw him overcome a 34-point deficit in the championship's closing rounds. The British driver joined McLaren's junior programme before making his F1 debut in 2019 at age 19, and grew to become one of the sport's most complete racers. Beyond his on-track exploits, Norris displays genuine artistic talent, designing and painting his own race gear. A natural entertainer with a competitive edge, he has made McLaren the team to beat heading into the new 2026 regulation era.`,

  'oscar-piastri': `Oscar Piastri is the quiet achiever who never stopped winning. The Australian dominated every junior category he entered — F3 champion, then F2 champion by over 50 points — before his stunning F1 debut with McLaren in 2023. In 2024, he was instrumental in McLaren's first constructors' championship since 1998. During 2025, Piastri emerged as a genuine title contender, winning seven Grand Prix races. Born in Melbourne near the Australian Grand Prix circuit, he represents the next generation of Australian F1 talent following Mark Webber and Daniel Ricciardo.`,

  'max-verstappen': `Max Verstappen is a four-time Formula 1 World Champion and one of the sport's most naturally gifted drivers. He arrived in F1 as the youngest competitor in history at 17 and became the youngest race winner on his Red Bull debut in Barcelona. Known for his aggressive racing style and ice-cold composure, Verstappen set a record 19 wins from 23 races in 2023 and narrowly missed a fifth title in 2025 during a late-season comeback. The son of F1 driver Jos Verstappen, racing runs deep in his DNA. He remains the dominant force in modern Formula 1.`,

  'charles-leclerc': `Charles Leclerc is Ferrari's star driver and one of the fastest qualifiers in Formula 1 history. The Monegasque driver carries extraordinary motivation beyond pure competition, racing in memory of his late father Hervé and his mentor Jules Bianchi. Leclerc secured back-to-back junior championships in GP3 and Formula 2 before joining Ferrari in 2019, where he immediately claimed victories at Spa and Monza. With 28 pole positions to his name and exceptional single-lap pace, Leclerc consistently pushes Ferrari beyond what their car should be capable of. His motto: "Whatever the position is at stake, you've got to do your absolute best."`,

  'lewis-hamilton': `Lewis Hamilton is the most decorated driver in Formula 1 history. The seven-time World Champion holds the records for most race wins (105), most pole positions (106), and most podiums (210), surpassing both Ayrton Senna and Michael Schumacher. After 12 dominant seasons at Mercedes, Hamilton made his long-awaited move to Ferrari in 2025, describing the moment he first drove for the Scuderia as "one of the best feelings of my life." His career represents not just speed, but a relentless drive to break barriers both on and off the track, becoming one of the sport's most influential figures.`,

  'george-russell': `George Russell lives by one racing philosophy: "If in doubt, go flat out." The British driver earned his place at Mercedes through sheer determination, claiming the 2017 GP3 and 2018 Formula 2 championships before serving his apprenticeship at Williams. His breakthrough moment came at the 2020 Sakhir Grand Prix as Hamilton's stand-in, where he nearly won before a late puncture. Russell secured his maiden victory at Brazil 2022 and led Mercedes into the post-Hamilton era in 2025, delivering two race wins. As the new 2026 regulations take hold, Russell has every chance to challenge for the championship he craves.`,

  'kimi-antonelli': `Andrea Kimi Antonelli is Formula 1's next superstar in the making. The Bologna-born teenager was chosen by Mercedes to replace seven-time World Champion Lewis Hamilton — enormous pressure for any driver, let alone an 18-year-old. Discovered by Mercedes during his dominant karting career, Antonelli was fast-tracked directly to F2 without the traditional F3 step, such was the team's confidence in his ability. He delivered three podiums and 150 points in his rookie F1 season, including a brilliant wet-weather drive at Spa. His potential is considered extraordinary even by Mercedes' own standards.`,

  'fernando-alonso': `Fernando Alonso is the greatest driver never to have won a third World Championship — and he would tell you himself that he's still chasing it. The two-time champion was the driver who ended Michael Schumacher's dominance, claiming back-to-back titles with Renault in 2005 and 2006 at just 24 years old. His career has spanned multiple teams, two Le Mans victories, and an Indianapolis 500 attempt, demonstrating a hunger for competition that never fades. Now at Aston Martin with Adrian Newey building their 2026 car, Alonso genuinely believes his best racing is still ahead. He never regrets anything.`,

  'lance-stroll': `Lance Stroll is a multi-race podium finisher who made his F1 debut with Williams at just 18, finishing high school while becoming a Grand Prix driver. Known as a specialist in changing conditions and opening-lap battles, he secured a memorable pole position at the 2020 Turkish Grand Prix and has demonstrated the ability to deliver when opportunity arises. His father Lawrence's acquisition of the team now known as Aston Martin has given Stroll a long-term home in F1, and with Adrian Newey now overseeing their technical development, the Canadian has real prospects of fighting for top results in 2026.`,

  'pierre-gasly': `Pierre Gasly's F1 story is one of dramatic redemption. Promoted to Red Bull Racing in 2019 only to be demoted mid-season, Gasly responded with arguably the most emotional victory in recent F1 history — winning at Monza in 2020 for AlphaTauri's home race in tears. He rebuilt himself as one of the sport's most complete and consistent performers, scoring 110 of his team's 142 points in 2021. After joining Alpine in 2022, Gasly remains focused on another shot with a top team. His resilience has defined him as much as his speed. "The moment I love the most is whenever I get in that car, fighting the best 19 drivers in the world."`,

  'franco-colapinto': `Franco Colapinto made history as the first Argentine driver in Formula 1 for 23 years when he debuted at Monza 2024, following in the footsteps of legends like Carlos Reutemann. The young Argentine joined Williams as a mid-season replacement and immediately impressed, earning himself a permanent seat at Alpine for 2026. Known as a race winner across multiple junior categories and renowned for his natural speed, Colapinto brings raw talent and the passion of a nation hungry for an F1 hero. His journey from South American racing circuits to the top of world motorsport has captured the imagination of millions.`,

  'carlos-sainz': `Carlos Sainz is a tenacious fighter and a proud son of a double World Rally Champion. Nicknamed "Chilli," Sainz entered F1 in 2015 at Toro Rosso alongside Max Verstappen and has spent a decade proving himself against the sport's very best. He drove for McLaren, Ferrari — where he secured four Grand Prix victories — and now leads the Williams revival. Sainz is the ultimate team player and a driver who never gives up, whether fighting for victory or extracting the maximum from a midfield car. With Williams, he has already returned the team to podium contention.`,

  'alexander-albon': `Alexander Albon is living proof that second chances in Formula 1 are worth taking. The Thai-British driver was dropped by Red Bull after a difficult 2020 season alongside Verstappen, only to return with Williams in 2022 where he has rebuilt his career and reputation impressively. Described as "a stylish overtaker with a championship mentality," Albon nearly won the 2016 GP3 title and pushed George Russell to the wire in the 2018 F2 championship. Born in London but proudly representing Thailand, Albon is approachable, popular in the paddock, and determined to make the most of this rare second opportunity at the top level.`,

  'esteban-ocon': `Esteban Ocon's path to Formula 1 required extraordinary sacrifice. His parents sold their home and lived in a caravan travelling between circuits to support his racing dream — a gamble that paid off when Ocon reached the pinnacle of the sport. He won the 2014 European F3 championship ahead of Max Verstappen and secured Alpine's breakthrough F1 victory at the 2021 Hungarian Grand Prix. Despite facing career setbacks, Ocon has always bounced back. Now at Haas alongside Oliver Bearman, the Frenchman from Normandy continues fighting for results that honour his family's incredible sacrifice.`,

  'ollie-bearman': `Oliver Bearman burst onto the Formula 1 scene in the most dramatic fashion: stepping in for an ill Carlos Sainz at the 2024 Saudi Arabian Grand Prix with just hours of notice, scoring points on debut. The Essex teenager showed no nerves, only speed. Ferrari had been nurturing his talent for years and Bearman delivered when it mattered most. After completing his F2 campaign and earning a full-time Haas seat for 2025, he has since become the team's standout performer, achieving their best result in 2026 with a fourth-place finish in Mexico. "I'm a competitive guy, I like to be good at everything I do."`,

  'liam-lawson': `Liam Lawson is the quiet New Zealander who turned heads on every occasion he was given an F1 chance. His debut in 2023 as an injury replacement was so impressive — outqualifying Verstappen at Singapore, scoring points in his second race — that Red Bull kept him in reserve despite having no immediate seat available. After returning mid-2024 and a brief, difficult stint alongside Verstappen at Red Bull, Lawson regrouped at Racing Bulls and established himself as a genuine frontrunner. Patient, focused and utterly ruthless when the opportunity arises. "I'm not here to make friends. I'm here to win."`,

  'isack-hadjar': `Isack Hadjar took the long road to Formula 1, persevering through a difficult 2023 F2 season to come back stronger and fight for the 2024 F2 championship — which he narrowly lost to Gabriel Bortoleto. The Paris-born driver, of Algerian heritage, impressed Red Bull sufficiently with his F1 practice outings to earn a seat at Racing Bulls for 2025. Despite a nightmare debut — a formation lap crash in Melbourne — Hadjar recovered to score his maiden podium at Zandvoort and accumulated enough points to earn promotion to Red Bull Racing itself for 2026 alongside Max Verstappen. The future is bright for this determined Frenchman.`,

  'nico-hulkenberg': `Nico Hulkenberg spent 14 years in Formula 1 without a single podium finish — a statistic that seemed to define his legacy. But the German driver finally broke that record with Kick Sauber in 2025, silencing the narrative with characteristic composure and dry humour. Hulkenberg's talent was never in doubt: he won Le Mans on his first attempt with Porsche in 2015 and has been a reliable top-ten performer for over a decade across Williams, Force India, Renault, and more. Now leading the Audi works entry in 2026, this is Hulkenberg's most meaningful challenge — and potentially his moment to finally shine at the very front.`,

  'gabriel-bortoleto': `Gabriel Bortoleto carries the hopes of Brazilian Formula 1 on his shoulders. The first driver from Brazil to compete full-time since Felipe Massa's departure in 2017, Bortoleto won back-to-back junior titles in F3 and F2 — the latter featuring a breathtaking last-to-first drive at Monza. Managed by Fernando Alonso's A14 management company, the 21-year-old São Paulo native brings both speed and intelligence in equal measure. After a solid rookie season with Kick Sauber in 2025, Bortoleto remains with the team now operating as the Audi works entry. "I want to be able to fight for things and to make my country proud of everything I can achieve."`,

  'arvid-lindblad': `Arvid Lindblad is the youngest driver on the 2026 Formula 1 grid and already a record-breaker. The British-Swedish teenager became the youngest-ever race winner in both Formula 3 and Formula 2, accomplishing these feats at 16 and 17 years of age respectively. A graduate of Red Bull's famous junior programme — which previously produced Vettel, Verstappen and Ricciardo — Lindblad was promoted to Racing Bulls for 2026 after impressing team bosses Laurent Mekies and Helmut Marko in test sessions. Racing has been his singular obsession since the age of five. His rise shows no sign of slowing.`,
};

async function main() {
  console.log('Updating driver bios...');
  let updated = 0;

  for (const [driverId, bio] of Object.entries(BIOS)) {
    const result = await prisma.driver.updateMany({
      where: { id: driverId },
      data: { bio },
    });
    if (result.count > 0) {
      console.log(`  ✓ ${driverId}`);
      updated++;
    } else {
      console.log(`  ✗ ${driverId} — not found in DB`);
    }
  }

  console.log(`\nDone — updated ${updated}/${Object.keys(BIOS).length} drivers.`);
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
