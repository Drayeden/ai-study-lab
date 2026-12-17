import { isSupabaseConfigured } from './env';
import { SAMPLE_ENTRIES } from './sample-data';
import { createServerSupabase } from './supabase/server';
import type { ArtPreview, EntryType, Stage, StudyEntry } from './types';

export type DataMode = 'live' | 'demo';

export interface LoadResult {
  mode: DataMode;
  entries: StudyEntry[];
  email: string | null;
  signedIn: boolean;
}

interface StudyItemRow {
  id: string;
  code: string | null;
  title: string;
  type: string;
  stage: string;
  url: string | null;
  file_path: string | null;
  snapshot_html: string | null;
  summary: string | null;
  tags: string[] | null;
  reading_minutes: number | null;
  source: string | null;
  preview: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

interface ArtifactRow {
  id: string;
  title: string;
  summary: string | null;
  demo_url: string | null;
  repo_url: string | null;
  visual_kind: string | null;
  tags: string[] | null;
  source: string | null;
  preview: Record<string, unknown> | null;
  created_at: string;
}

interface NoteRow {
  id: string;
  item_id: string;
  content: string;
  created_at: string;
}

const ENTRY_TYPES: EntryType[] = ['web', 'sns', 'pdf', 'docx', 'gdoc', 'artifact'];
const STAGES: Stage[] = ['archive', 'learning', 'built', 'done'];

function asType(value: string | null | undefined): EntryType {
  return ENTRY_TYPES.includes(value as EntryType) ? (value as EntryType) : 'web';
}

function asStage(value: string | null | undefined, fallback: Stage): Stage {
  return STAGES.includes(value as Stage) ? (value as Stage) : fallback;
}

export function fmtDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())}`;
}

function artifactPreview(row: ArtifactRow): ArtPreview {
  const stored = (row.preview as { art?: ArtPreview } | null)?.art;
  if (stored) return stored;
  const links = [
    row.demo_url ? { label: '데모 열기', href: row.demo_url } : null,
    row.repo_url ? { label: 'GitHub 저장소', href: row.repo_url } : null,
  ].filter((l): l is { label: string; href: string } => Boolean(l));
  return {
    variant: row.visual_kind || 'deck',
    category: '제작물 · ARTIFACT',
    status: '저장됨',
    desc: row.summary || '',
    points: [],
    metrics: [],
    stack: row.tags || [],
    links,
  };
}

/**
 * 화면 데이터 로딩.
 * - Supabase 환경변수 없음 → 데모(목업 24건) 읽기 전용
 * - 설정됨 + 비로그인 → 로그인 안내(빈 목록)
 * - 설정됨 + 로그인 → RLS 범위 안의 내 자료
 */
export async function loadEntries(options: { demo?: boolean } = {}): Promise<LoadResult> {
  if (!isSupabaseConfigured() || options.demo) {
    return { mode: 'demo', entries: SAMPLE_ENTRIES, email: null, signedIn: false };
  }

  const supabase = await createServerSupabase();
  if (!supabase) return { mode: 'demo', entries: SAMPLE_ENTRIES, email: null, signedIn: false };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { mode: 'live', entries: [], email: null, signedIn: false };

  const [itemsRes, artifactsRes, linksRes, notesRes] = await Promise.all([
    supabase.from('study_items').select('*').order('created_at', { ascending: false }),
    supabase.from('artifacts').select('*').order('created_at', { ascending: true }),
    supabase.from('artifact_sources').select('artifact_id, item_id'),
    supabase.from('study_notes').select('id, item_id, content, created_at').order('created_at', { ascending: true }),
  ]);

  const notesByItem = new Map<string, { id: string; content: string; createdAt: string }[]>();
  for (const note of (notesRes.data ?? []) as NoteRow[]) {
    const list = notesByItem.get(note.item_id) ?? [];
    list.push({ id: note.id, content: note.content, createdAt: note.created_at });
    notesByItem.set(note.item_id, list);
  }

  const entries: StudyEntry[] = ((itemsRes.data ?? []) as StudyItemRow[]).map((row) => {
    const notes = notesByItem.get(row.id) ?? [];
    const preview = (row.preview ?? {}) as StudyEntry['preview'];
    return {
      id: row.id,
      code: row.code || row.id.slice(0, 6).toUpperCase(),
      type: asType(row.type),
      stage: asStage(row.stage, 'archive'),
      title: row.title,
      summary: row.summary || '',
      source: row.source || '내 아카이브',
      date: fmtDate(row.created_at),
      tags: row.tags || [],
      readingMinutes: row.reading_minutes || 0,
      memoCount: notes.length,
      memo: notes.length ? notes[notes.length - 1].content : '',
      notes,
      links: [],
      url: row.url,
      filePath: row.file_path,
      fileName: row.file_path ? row.file_path.split('/').pop() ?? null : null,
      preview,
    };
  });

  const artifacts = (artifactsRes.data ?? []) as ArtifactRow[];
  const artifactEntries: StudyEntry[] = artifacts.map((row, i) => {
    const notes = notesByItem.get(row.id) ?? [];
    return {
      id: row.id,
      code: `R-${String(i + 1).padStart(2, '0')}`,
      type: 'artifact',
      stage: 'built',
      title: row.title,
      summary: row.summary || '',
      source: row.source || '직접 제작',
      date: fmtDate(row.created_at),
      tags: row.tags || [],
      readingMinutes: 0,
      memoCount: notes.length,
      memo: notes.length ? notes[notes.length - 1].content : '',
      notes,
      links: [],
      url: row.demo_url || row.repo_url,
      filePath: null,
      fileName: null,
      preview: { art: artifactPreview(row) },
    };
  });

  const byId = new Map<string, StudyEntry>();
  for (const entry of [...entries, ...artifactEntries]) byId.set(entry.id, entry);

  for (const link of (linksRes.data ?? []) as { artifact_id: string; item_id: string }[]) {
    byId.get(link.artifact_id)?.links.push(link.item_id);
    byId.get(link.item_id)?.links.push(link.artifact_id);
  }

  return {
    mode: 'live',
    entries: [...entries, ...artifactEntries],
    email: user.email ?? null,
    signedIn: true,
  };
}
