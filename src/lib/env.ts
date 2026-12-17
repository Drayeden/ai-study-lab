/** Supabase 설정 상태 — 환경변수가 없으면 데모(읽기 전용 샘플) 모드로 동작합니다. */

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export function isServiceRoleConfigured(): boolean {
  return Boolean(SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

export function ingestKey(): string {
  return process.env.INGEST_API_KEY ?? '';
}

/** 자동 적재된 자료의 소유자(auth.users.id) — 1인용 아카이브라 고정값을 씁니다. */
export function ingestUserId(): string {
  return process.env.INGEST_USER_ID ?? '';
}
