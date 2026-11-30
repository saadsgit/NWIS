// Latest achievements. Newest first. The first three appear on the home page.
export type NewsItem = { title: string; detail: string; tag: string };

export const news: NewsItem[] = [
  {
    tag: 'Cambridge',
    title: 'Top in the World: Cambridge IGCSE English',
    detail: 'Congratulations to Eshaal Arslan on achieving the outstanding distinction of Top in the World in Cambridge IGCSE English in the Oct/Nov 2026 examinations.',
  },
  {
    tag: 'Pearson Edexcel',
    title: 'Highest mark in the world',
    detail: 'Congratulations to Lily Mohamed on achieving the highest mark in the world in the June 2026 Pearson Edexcel examination.',
  },
  {
    tag: 'Cambridge',
    title: 'Cambridge Excellence Awards 2026',
    detail: 'Congratulations to every student who received the Excellence Award in the Cambridge IGCSE, AS and A Level May/June 2026 session, and thank you to the teachers who guided them.',
  },
  {
    tag: 'Pearson Edexcel',
    title: 'Highest mark in the Middle East',
    detail: 'Congratulations to Hana Negmeldin on achieving the highest mark in the Middle East in the October 2025 Pearson Edexcel examination.',
  },
  {
    tag: 'ETEC',
    title: 'ETEC Excellence Award in every division',
    detail: 'NWIS earned the ETEC Excellence Award across all divisions: Elementary, Middle and High School.',
  },
  {
    tag: 'Competition',
    title: 'Runner-Up at ARSSDC',
    detail: 'NWIS won Runner-Up and the Social Media Award at the Asian Regional Space Settlement Design Competition.',
  },
  {
    tag: 'Research',
    title: 'Academic research recognised',
    detail: 'Congratulations to Shereen Farhat on her research titled "Impact of E-Learning Coursewares in Select Higher Educational Institutions of New Delhi".',
  },
];
