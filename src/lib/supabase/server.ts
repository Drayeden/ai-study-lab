import { cookies } from 'next/headers';
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from '@/lib/env';

/**
 * 서버 컴포넌트 · 서버 액션 · 라우트 핸들러용 Supabase 클라이언트.
 * 쿠키 세션을 그대로 사용하므로 RLS가 auth.uid() 기준으로 동작합니다.
 */
export async function createServerSupabase() {
  if (!isSupabaseConfigured()) return null;
  const cookieStore = await cookies();

  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // 서버 컴포넌트(읽기 전용)에서 호출된 경우 — 미들웨어가 세션을 갱신합니다.
        }
      },
    },
  });
}
