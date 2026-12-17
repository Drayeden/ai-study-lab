import { NextResponse } from 'next/server';
import { createAdminSupabase } from '@/lib/supabase/admin';
import { ingestKey, ingestUserId, isServiceRoleConfigured } from '@/lib/env';

export const dynamic = 'force-dynamic';

const ITEM_TYPES = ['web', 'sns', 'pdf', 'docx', 'gdoc'];
const STAGES = ['archive', 'learning', 'built', 'done'];

interface IngestArtifact {
  title?: string;
  summary?: string;
  demo_url?: string;
  repo_url?: string;
  visual_kind?: string;
  tags?: string[];
}

interface IngestBody {
  code?: string;
  title?: string;
  type?: string;
  stage?: string;
  url?: string | null;
  file_path?: string | null;
  snapshot_html?: string | null;
  summary?: string | null;
  tags?: string[];
  reading_minutes?: number;
  source?: string | null;
  preview?: Record<string, unknown> | null;
  artifact?: IngestArtifact | null;
}

function authorized(request: Request): boolean {
  const key = ingestKey();
  if (!key) return false;
  const header = request.headers.get('x-api-key') || '';
  const bearer = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  return header === key || bearer === key;
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    endpoint: '/api/ingest',
    method: 'POST',
    auth: 'x-api-key: <INGEST_API_KEY> (또는 Authorization: Bearer <INGEST_API_KEY>)',
    body: {
      title: '자료 제목 (필수)',
      type: ITEM_TYPES.join(' | '),
      stage: STAGES.join(' | '),
      code: '선택 — 같은 code 로 다시 보내면 갱신(upsert)',
      url: '원본 링크',
      file_path: 'Storage(study-files) 안의 경로',
      snapshot_html: '본문 스냅샷 HTML',
      summary: '한 줄 요약',
      tags: ['태그'],
      reading_minutes: 5,
      source: 'X · @openai 같은 출처 표기',
      preview: { sns: '…', web: '…', pdf: '…' },
      artifact: {
        title: '이 자료로 만든 결과물(선택)',
        demo_url: 'https://…',
        repo_url: 'https://github.com/…',
        visual_kind: 'deck | reader | gallery | villa | shorts | skill',
        tags: ['스택'],
      },
    },
    example: 'curl -X POST /api/ingest -H "x-api-key: $INGEST_API_KEY" -H "content-type: application/json" -d \'{"title":"…","type":"web","url":"https://…"}\'',
  });
}

export async function POST(request: Request) {
  if (!ingestKey()) {
    return NextResponse.json({ ok: false, error: 'INGEST_API_KEY 가 설정되지 않았습니다. Vercel 환경변수를 확인하세요.' }, { status: 503 });
  }
  if (!authorized(request)) {
    return NextResponse.json({ ok: false, error: '인증 실패 — x-api-key 헤더가 INGEST_API_KEY 와 다릅니다.' }, { status: 401 });
  }
  if (!isServiceRoleConfigured()) {
    return NextResponse.json({ ok: false, error: 'SUPABASE_SERVICE_ROLE_KEY 가 설정되지 않았습니다.' }, { status: 503 });
  }
  const ownerId = ingestUserId();
  if (!ownerId) {
    return NextResponse.json(
      { ok: false, error: 'INGEST_USER_ID 가 설정되지 않았습니다. 적재할 자료의 소유자(auth.users.id)를 넣어 주세요.' },
      { status: 503 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON 본문을 읽지 못했습니다.' }, { status: 400 });
  }

  const items: IngestBody[] = Array.isArray(payload) ? (payload as IngestBody[]) : [payload as IngestBody];
  if (!items.length) return NextResponse.json({ ok: false, error: '빈 배열입니다.' }, { status: 400 });

  const errors: string[] = [];
  const rows = items.map((raw, index) => {
    const title = (raw.title || '').trim();
    if (!title) errors.push(`[${index}] title 이 비어 있습니다.`);
    const type = raw.type && ITEM_TYPES.includes(raw.type) ? raw.type : 'web';
    if (raw.type && !ITEM_TYPES.includes(raw.type)) errors.push(`[${index}] type "${raw.type}" 은(는) ${ITEM_TYPES.join('/')} 중 하나여야 합니다.`);
    const stage = raw.stage && STAGES.includes(raw.stage) ? raw.stage : 'archive';
    if (raw.stage && !STAGES.includes(raw.stage)) errors.push(`[${index}] stage "${raw.stage}" 은(는) ${STAGES.join('/')} 중 하나여야 합니다.`);
    return {
      code: raw.code?.trim() || null,
      user_id: ownerId,
      title,
      type,
      stage,
      url: raw.url ?? null,
      file_path: raw.file_path ?? null,
      snapshot_html: raw.snapshot_html ?? null,
      summary: raw.summary ?? null,
      tags: raw.tags ?? [],
      reading_minutes: raw.reading_minutes ?? 0,
      source: raw.source ?? null,
      preview: raw.preview ?? null,
    };
  });

  if (errors.length) {
    return NextResponse.json({ ok: false, error: '검증 실패', details: errors }, { status: 400 });
  }

  const supabase = createAdminSupabase();
  if (!supabase) {
    return NextResponse.json({ ok: false, error: 'Supabase 관리자 클라이언트를 만들지 못했습니다.' }, { status: 503 });
  }

  // code 가 있으면 upsert(자동 실행이 같은 자료를 다시 보내도 중복이 쌓이지 않게)
  const { data, error } = await supabase
    .from('study_items')
    .upsert(rows, { onConflict: 'code', ignoreDuplicates: false })
    .select('id, code, title, type, stage');

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }

  const links: { item_id: string; artifact_id: string }[] = [];
  const byCode = new Map<string, string>();
  for (const row of data ?? []) {
    if (row.code) byCode.set(row.code as string, row.id as string);
  }

  for (let i = 0; i < items.length; i++) {
    const artifact = items[i].artifact;
    const code = items[i].code?.trim();
    const itemId = (code ? byCode.get(code) : undefined) ?? data?.[i]?.id;
    if (!artifact || !itemId) continue;
    if (!artifact.title) continue;
    const { data: art, error: artError } = await supabase
      .from('artifacts')
      .upsert(
        {
          user_id: ownerId,
          title: artifact.title,
          summary: artifact.summary ?? null,
          demo_url: artifact.demo_url ?? null,
          repo_url: artifact.repo_url ?? null,
          visual_kind: artifact.visual_kind ?? 'deck',
          tags: artifact.tags ?? [],
        },
        { onConflict: 'title' },
      )
      .select('id')
      .single();
    if (artError || !art) continue;
    await supabase.from('artifact_sources').upsert({ artifact_id: art.id, item_id: itemId, user_id: ownerId }, { onConflict: 'artifact_id,item_id' });
    links.push({ item_id: itemId, artifact_id: art.id });
  }

  return NextResponse.json({ ok: true, count: data?.length ?? 0, items: data ?? [], artifactLinks: links.length }, { status: 201 });
}
