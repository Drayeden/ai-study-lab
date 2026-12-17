'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createServerSupabase } from './supabase/server';
import type { Stage } from './types';

export interface ActionResult {
  ok: boolean;
  demo?: boolean;
  error?: string;
  note?: { id: string; content: string; createdAt: string };
}

/** 학습 메모 추가 — study_notes 에 한 줄 쌓습니다. */
export async function addNote(itemId: string, content: string): Promise<ActionResult> {
  const trimmed = content.trim();
  if (!trimmed) return { ok: false, error: '메모가 비어 있습니다.' };

  const supabase = await createServerSupabase();
  if (!supabase) return { ok: false, demo: true };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: '로그인이 필요합니다.' };

  const { data, error } = await supabase
    .from('study_notes')
    .insert({ item_id: itemId, user_id: user.id, content: trimmed })
    .select('id, content, created_at')
    .single();

  if (error) return { ok: false, error: error.message };

  revalidatePath('/');
  return { ok: true, note: { id: data.id, content: data.content, createdAt: data.created_at } };
}

/** 학습 단계 변경 — 아카이브 · 학습 중 · 만들어봄 · 완료 */
export async function setStage(itemId: string, stage: Stage): Promise<ActionResult> {
  const supabase = await createServerSupabase();
  if (!supabase) return { ok: false, demo: true };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: '로그인이 필요합니다.' };

  const { error } = await supabase.from('study_items').update({ stage }).eq('id', itemId);
  if (error) return { ok: false, error: error.message };

  revalidatePath('/');
  return { ok: true };
}

/** Storage 비공개 버킷(study-files)의 파일을 1시간짜리 signed URL 로 엽니다. */
export async function signedFileUrl(path: string): Promise<string | null> {
  const supabase = await createServerSupabase();
  if (!supabase || !path) return null;
  const { data, error } = await supabase.storage.from('study-files').createSignedUrl(path, 60 * 60);
  if (error || !data) return null;
  return data.signedUrl;
}

/** 저장된 웹·SNS 스냅샷 HTML(텍스트)을 그대로 가져옵니다. */
export async function snapshotOf(itemId: string): Promise<string | null> {
  const supabase = await createServerSupabase();
  if (!supabase) return null;
  const { data } = await supabase.from('study_items').select('snapshot_html').eq('id', itemId).single();
  return data?.snapshot_html ?? null;
}

export async function signOut(): Promise<void> {
  const supabase = await createServerSupabase();
  if (supabase) await supabase.auth.signOut();
  redirect('/login');
}
