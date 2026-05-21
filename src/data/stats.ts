export interface StatCardData {
  // Scene 1 — Hook
  hookText: string;

  // Scene 2 — Stat Bomb
  statBombValue: number;
  statBombSymbol: string;
  statBombLabel: string;

  // Scene 3 — Twist
  twistText: string;
  twistBoxesTotal: number;
  twistBoxesActive: number;

  // Scene 4 — Insight
  insightText: string;

  // Scene 5 — End Card
  ctaText: string;
}

export const STATS: StatCardData[] = [
  {
    hookText: 'Saya ngobrol dengan 30 CEO bulan ini.',
    statBombValue: 73,
    statBombSymbol: '%',
    statBombLabel: 'sedang panik membeli AI.',
    twistText: 'Tapi hanya 12% yang timnya siap.',
    twistBoxesTotal: 10,
    twistBoxesActive: 1, // Represents roughly the 12% visually (1 out of 8 or 10)
    insightText: 'Masalahnya bukan di teknologi.\nMasalahnya ada di manusia yang mengoperasikannya.',
    ctaText: 'Cek link di komentar untuk AI Readiness Audit.',
  },
];
