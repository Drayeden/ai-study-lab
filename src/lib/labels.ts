import type { EntryType, Stage } from './types';

export const TYPE_LABEL: Record<EntryType, string> = {
  web: '웹페이지',
  sns: 'SNS 포스트',
  pdf: 'PDF',
  docx: 'DOCX',
  gdoc: '구글 문서',
  artifact: '만든 결과물',
};

export const TYPE_GLYPH: Record<EntryType, string> = {
  web: 'W',
  sns: 'X',
  pdf: 'PDF',
  docx: 'DOC',
  gdoc: 'GDR',
  artifact: '★',
};

export const TYPE_ICO: Record<EntryType, string> = {
  web: 'W',
  sns: 'X',
  pdf: 'P',
  docx: 'D',
  gdoc: 'G',
  artifact: '★',
};

export const STAGE_LABEL: Record<Stage, string> = {
  archive: '아카이브',
  learning: '학습 중',
  built: '만들어봄',
  done: '완료',
};

export const STAGE_ORDER: Stage[] = ['archive', 'learning', 'built', 'done'];

export type TypeFilter = 'all' | EntryType;

export const TYPES: [TypeFilter, string][] = [
  ['all', '전체'],
  ['web', '웹페이지'],
  ['sns', 'SNS 포스트'],
  ['pdf', 'PDF'],
  ['docx', 'DOCX'],
  ['gdoc', '구글 문서'],
  ['artifact', '만든 결과물'],
];

export function fmtNum(n: number | string): string {
  const v = typeof n === 'string' ? Number(n) : n;
  if (!Number.isFinite(v)) return String(n);
  if (v >= 1000000) return (v / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (v >= 10000) return Math.round(v / 1000) + 'K';
  if (v >= 1000) return (v / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(v);
}

/** Google Docs 공유 URL → iframe 임베드용 /preview URL */
export function toGooglePreviewUrl(url: string | null): string | null {
  if (!url) return null;
  const m = url.match(/docs\.google\.com\/(document|spreadsheets|presentation)\/d\/([a-zA-Z0-9_-]+)/);
  if (!m) return url;
  const kind = m[1];
  const id = m[2];
  if (kind === 'document') return `https://docs.google.com/document/d/${id}/preview`;
  if (kind === 'spreadsheets') return `https://docs.google.com/spreadsheets/d/${id}/preview`;
  return `https://docs.google.com/presentation/d/${id}/preview`;
}
