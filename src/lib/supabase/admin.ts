import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_URL } from '@/lib/env';

/**
 * 서비스 롤 키 클라이언트 — /api/ingest 처럼 사용자 세션 없이 들어오는
 * 자동 적재 요청에만 사용합니다. 브라우저로 절대 내보내지 마세요.
 */
export function createAdminSupabase(): SupabaseClient | null {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!SUPABASE_URL || !serviceKey) return null;
  return createClient(SUPABASE_URL, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
