import { NextResponse } from 'next/server';
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from '@/lib/env';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * 경량 핑 — Supabase 무료 프로젝트의 7일 미사용 일시정지를 막습니다.
 * GitHub Actions(.github/workflows/keepalive.yml)가 3일마다 호출합니다.
 */
export async function GET() {
  const startedAt = Date.now();

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      ok: true,
      mode: 'demo',
      message: 'Supabase 환경변수가 없어 데모 모드입니다. DB 핑은 건너뜁니다.',
      checkedAt: new Date().toISOString(),
    });
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/study_items?select=id&limit=1`, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      cache: 'no-store',
    });
    const ms = Date.now() - startedAt;
    return NextResponse.json(
      {
        ok: res.ok,
        mode: 'live',
        supabase: { status: res.status, ms },
        checkedAt: new Date().toISOString(),
      },
      { status: res.ok ? 200 : 502 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        mode: 'live',
        error: error instanceof Error ? error.message : '알 수 없는 오류',
        ms: Date.now() - startedAt,
        checkedAt: new Date().toISOString(),
      },
      { status: 502 },
    );
  }
}
