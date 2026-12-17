/** 최근 12주 학습 활동 히트맵 — 목업(buildHeatmap)의 결정적 샘플 로직을 그대로 옮겼습니다. */

export interface HeatCell {
  key: string;
  level: number;
  future: boolean;
  tip: string;
}

export interface Heatmap {
  cells: HeatCell[]; // 7일 × 12주 (열 단위 평탄화: 주*7+요일)
  months: { label: string; col: number }[];
  total: number;
  avg: string;
  range: string;
}

const DOW = ['일', '월', '화', '수', '목', '금', '토'];

export function buildHeatmap(todayISO: string): Heatmap {
  const TODAY = new Date(todayISO + 'T00:00:00');
  const dow = TODAY.getDay();
  const lastSun = new Date(TODAY);
  lastSun.setDate(TODAY.getDate() - dow);
  const firstSun = new Date(lastSun);
  firstSun.setDate(lastSun.getDate() - 11 * 7);

  let seed = 0x5eed1234;
  function rnd() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const pool = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4];

  const cells: HeatCell[] = [];
  const months: { label: string; col: number }[] = [];
  let total = 0;
  let lastMonth = -1;

  for (let w = 0; w < 12; w++) {
    for (let d = 0; d < 7; d++) {
      const date = new Date(firstSun);
      date.setDate(firstSun.getDate() + w * 7 + d);
      const isFuture = date > TODAY;
      const dayIdx = w * 7 + d;
      let lv = 0;
      if (!isFuture) {
        lv = pool[Math.floor(rnd() * pool.length)];
        if (d === 0 || d === 6) lv = lv > 2 ? 1 : lv;
        if (dayIdx >= 84 - 7) lv = [2, 1, 3, 1, 2, 4][dayIdx - (84 - 7)] || 1;
      }
      const dateStr = `${date.getMonth() + 1}월 ${date.getDate()}일 (${DOW[d]})`;
      if (!isFuture) total += lv;
      cells.push({
        key: `${w}-${d}`,
        level: isFuture ? 0 : lv,
        future: isFuture,
        tip: isFuture ? `${dateStr} · 예정` : `${dateStr} · 학습 ${lv}건`,
      });
    }

    const sun = new Date(firstSun);
    sun.setDate(firstSun.getDate() + w * 7);
    const m = sun.getMonth();
    if (m !== lastMonth) {
      months.push({ label: `${m + 1}월`, col: 1 + w });
      lastMonth = m;
    }
  }

  const f = (d: Date) =>
    `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;

  return {
    cells,
    months,
    total,
    avg: (total / 12).toFixed(1),
    range: `${f(firstSun)} – ${f(TODAY).slice(5)}`,
  };
}
