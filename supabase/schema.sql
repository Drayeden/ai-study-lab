-- =============================================================================
-- AI Study Lab — Supabase 스키마 (Free 플랜 기준)
-- Supabase 대시보드 → SQL Editor 에 이 파일 전체를 붙여 넣고 실행하세요.
-- 실행 순서: 확장/함수 → 테이블 → 인덱스 → 트리거 → RLS 정책 → Storage 버킷
-- =============================================================================

-- 1) 공통: updated_at 자동 갱신 -------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2) 자료(원자료) ---------------------------------------------------------------
create table if not exists public.study_items (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null default auth.uid() references auth.users (id) on delete cascade,
  code            text unique,                        -- 예: A-01, X-20261217-1 (자동 적재 upsert 키)
  title           text not null,
  type            text not null default 'web'
                  check (type in ('web', 'sns', 'pdf', 'docx', 'gdoc')),
  stage           text not null default 'archive'
                  check (stage in ('archive', 'learning', 'built', 'done')),
  url             text,                               -- 원본 링크
  file_path       text,                               -- Storage(study-files) 안의 경로
  snapshot_html   text,                               -- 웹/SNS 본문 스냅샷 HTML
  summary         text,                               -- 한 줄 요약
  tags            text[] not null default '{}',
  reading_minutes int not null default 0,
  source          text,                               -- 'X · @openai' 같은 출처 표기
  preview         jsonb,                              -- 유형별 미리보기 메타(OG·링크 카드·페이지 요약)
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

comment on table public.study_items is 'AI 학습 아카이브 원자료 — 웹·SNS·PDF·DOCX·구글 문서';
comment on column public.study_items.preview is '유형별 뷰어 메타: {"sns":{…}} {"web":{…}} {"pdf":{…}} {"docx":{…}} {"gdoc":{…}}';

-- 3) 학습 메모 ------------------------------------------------------------------
-- item_id 는 study_items.id 또는 artifacts.id 를 가리킵니다(결과물에도 메모를 남길 수 있게 FK 대신 인덱스만).
create table if not exists public.study_notes (
  id         uuid primary key default gen_random_uuid(),
  item_id    uuid not null,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  content    text not null,
  created_at timestamptz not null default now()
);

create index if not exists study_notes_item_idx on public.study_notes (item_id, created_at);

-- 4) 만들어본 결과물 ------------------------------------------------------------
create table if not exists public.artifacts (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title       text not null unique,                   -- 자동 적재 upsert 키
  summary     text,
  demo_url    text,
  repo_url    text,
  visual_kind text default 'deck',                    -- 목업 썸네일 종류: reader|gallery|deck|villa|shorts|skill
  tags        text[] not null default '{}',
  source      text,
  preview     jsonb,
  created_at  timestamptz not null default now()
);

-- 5) 원자료 ↔ 결과물 다대다 -----------------------------------------------------
create table if not exists public.artifact_sources (
  artifact_id uuid not null references public.artifacts (id) on delete cascade,
  item_id     uuid not null references public.study_items (id) on delete cascade,
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (artifact_id, item_id)
);

create index if not exists artifact_sources_item_idx on public.artifact_sources (item_id);

-- 6) 인덱스 · 트리거 ------------------------------------------------------------
create index if not exists study_items_created_idx on public.study_items (created_at desc);
create index if not exists study_items_stage_idx on public.study_items (stage);
create index if not exists study_items_type_idx on public.study_items (type);
create index if not exists study_items_tags_idx on public.study_items using gin (tags);

drop trigger if exists study_items_updated_at on public.study_items;
create trigger study_items_updated_at
  before update on public.study_items
  for each row execute function public.set_updated_at();

-- 7) Row Level Security — 로그인한 소유자만 --------------------------------------
alter table public.study_items       enable row level security;
alter table public.study_notes       enable row level security;
alter table public.artifacts         enable row level security;
alter table public.artifact_sources  enable row level security;

-- study_items
drop policy if exists "study_items owner select" on public.study_items;
drop policy if exists "study_items owner insert" on public.study_items;
drop policy if exists "study_items owner update" on public.study_items;
drop policy if exists "study_items owner delete" on public.study_items;

create policy "study_items owner select" on public.study_items
  for select to authenticated using (user_id = auth.uid());
create policy "study_items owner insert" on public.study_items
  for insert to authenticated with check (user_id = auth.uid());
create policy "study_items owner update" on public.study_items
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "study_items owner delete" on public.study_items
  for delete to authenticated using (user_id = auth.uid());

-- study_notes
drop policy if exists "study_notes owner select" on public.study_notes;
drop policy if exists "study_notes owner insert" on public.study_notes;
drop policy if exists "study_notes owner update" on public.study_notes;
drop policy if exists "study_notes owner delete" on public.study_notes;

create policy "study_notes owner select" on public.study_notes
  for select to authenticated using (user_id = auth.uid());
create policy "study_notes owner insert" on public.study_notes
  for insert to authenticated with check (user_id = auth.uid());
create policy "study_notes owner update" on public.study_notes
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "study_notes owner delete" on public.study_notes
  for delete to authenticated using (user_id = auth.uid());

-- artifacts
drop policy if exists "artifacts owner select" on public.artifacts;
drop policy if exists "artifacts owner insert" on public.artifacts;
drop policy if exists "artifacts owner update" on public.artifacts;
drop policy if exists "artifacts owner delete" on public.artifacts;

create policy "artifacts owner select" on public.artifacts
  for select to authenticated using (user_id = auth.uid());
create policy "artifacts owner insert" on public.artifacts
  for insert to authenticated with check (user_id = auth.uid());
create policy "artifacts owner update" on public.artifacts
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "artifacts owner delete" on public.artifacts
  for delete to authenticated using (user_id = auth.uid());

-- artifact_sources
drop policy if exists "artifact_sources owner select" on public.artifact_sources;
drop policy if exists "artifact_sources owner insert" on public.artifact_sources;
drop policy if exists "artifact_sources owner delete" on public.artifact_sources;

create policy "artifact_sources owner select" on public.artifact_sources
  for select to authenticated using (user_id = auth.uid());
create policy "artifact_sources owner insert" on public.artifact_sources
  for insert to authenticated with check (user_id = auth.uid());
create policy "artifact_sources owner delete" on public.artifact_sources
  for delete to authenticated using (user_id = auth.uid());

-- 8) Storage — 비공개 버킷 study-files -----------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('study-files', 'study-files', false, 52428800)   -- 50 MB / 파일
on conflict (id) do update set public = false, file_size_limit = 52428800;

drop policy if exists "study-files owner read" on storage.objects;
drop policy if exists "study-files owner write" on storage.objects;
drop policy if exists "study-files owner update" on storage.objects;
drop policy if exists "study-files owner delete" on storage.objects;

-- 파일 경로 규칙: study-files/{auth.uid()}/{item_id}/원본.pdf
create policy "study-files owner read" on storage.objects
  for select to authenticated
  using (bucket_id = 'study-files' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "study-files owner write" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'study-files' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "study-files owner update" on storage.objects
  for update to authenticated
  using (bucket_id = 'study-files' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'study-files' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "study-files owner delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'study-files' and (storage.foldername(name))[1] = auth.uid()::text);

-- 9) 확인용 (선택) -------------------------------------------------------------
-- select tablename, policyname, cmd from pg_policies where schemaname in ('public','storage') order by tablename;
-- select id, name, public from storage.buckets;
