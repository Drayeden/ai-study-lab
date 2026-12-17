/* AI Study Lab — 공용 타입 */

export type EntryType = 'web' | 'sns' | 'pdf' | 'docx' | 'gdoc' | 'artifact';

/** 4단계 파이프라인: 아카이브 → 학습 중 → 만들어봄 → 완료 */
export type Stage = 'archive' | 'learning' | 'built' | 'done';

export interface SnsPreview {
  name: string;
  handle: string;
  verified?: boolean;
  av: string;
  time: string;
  text: string[];
  quote?: { title: string; desc: string; meta: string };
  stats: { replies: number | string; reposts: number | string; likes: number | string; views: string };
}

export interface WebPreview {
  site: string;
  url: string;
  author: string;
  date: string;
  readMin: number;
  kicker: string;
  title: string;
  hero: { variant: string; label: string };
  paras: string[];
  sub?: [string, string];
}

export type DocBlock =
  | { t: 'h'; text: string }
  | { t: 'p'; text: string }
  | { t: 'hl'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'quote'; text: string }
  | { t: 'table'; head: string[]; rows: string[][] };

export interface PdfFigure {
  type: 'bars' | 'table';
  title?: string;
  data?: [string, number][];
  head?: string[];
  rows?: string[][];
}

export interface PdfPage {
  kicker: string;
  heading: string;
  byline: string;
  paras: string[];
  figure?: PdfFigure;
  bullets?: string[];
}

export interface PdfPreview {
  name: string;
  size: string;
  pages: PdfPage[];
}

export interface DocxPreview {
  name: string;
  meta: string;
  title: string;
  sub: string;
  blocks: DocBlock[];
}

export interface GdocPreview {
  name: string;
  owner: string;
  updated: string;
  blocks: DocBlock[];
}

export interface ArtPreview {
  variant: string;
  category: string;
  status: string;
  desc: string;
  points: string[];
  metrics: [string, string][];
  stack: string[];
  links: { label: string; href?: string }[];
}

/** 화면이 쓰는 통합 자료(원자료 + 결과물) */
export interface StudyEntry {
  id: string;
  code: string;
  type: EntryType;
  stage: Stage;
  title: string;
  summary: string;
  source: string;
  date: string;
  tags: string[];
  readingMinutes: number;
  progress?: number | null;
  memoCount: number;
  memo: string;
  /** 원자료 ↔ 결과물 연결 (반대편 id) */
  links: string[];
  url: string | null;
  filePath: string | null;
  fileName?: string | null;
  preview?: {
    sns?: SnsPreview;
    web?: WebPreview;
    pdf?: PdfPreview;
    docx?: DocxPreview;
    gdoc?: GdocPreview;
    art?: ArtPreview;
  };
  /** 저장된 메모 목록(study_notes) — 없으면 빈 배열 */
  notes?: { id: string; content: string; createdAt: string }[];
}
