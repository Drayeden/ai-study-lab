# AI Study Lab

> 모아서, 바로 읽고, 메모로 쌓고, 만들어 본 것과 잇는다.
> 웹페이지 · SNS 포스트 · PDF · DOCX · 구글 문서를 한곳에 아카이빙하고, 앱을 떠나지 않고 읽은 뒤, 학습 메모와 단계로 축적하고, 거기서 만든 결과물을 원자료와 연결해 남기는 **1인용 AI 학습 아카이브**.

**스택**: Next.js 15 (App Router · TypeScript) + Supabase Free (Postgres · Storage · Auth) + Vercel Hobby — **월 $0**

| 대시보드 | 만들어본 결과물 |
|---|---|
| ![대시보드](preview/dashboard.png) | ![갤러리](preview/gallery.png) |

| 인앱 뷰어 (X 포스트) | 인앱 뷰어 (DOCX → mammoth) |
|---|---|
| ![뷰어](preview/viewer-sns.png) | ![DOCX](preview/viewer-docx.png) |

| 인앱 뷰어 (만든 결과물) | 다크 모드 |
|---|---|
| ![결과물](preview/viewer-artifact.png) | ![다크](preview/dashboard-dark.png) |

모바일(390×844)에서도 같은 화면이 풀스크린 뷰어로 동작합니다 — `preview/mobile.png`, `preview/mobile-viewer.png`.

---

## 무엇이 들어 있나

| 기능 | 구현 |
|---|---|
| **대시보드** | KPI 4종(아카이빙·학습 중·완료·만들어본 결과), 최근 12주 히트맵, 4단계 파이프라인(클릭 필터), 6종 유형 필터 + 실시간 검색, 카드 보드 |
| **인앱 뷰어 6종** | PDF(브라우저 내장 뷰어 + 페이지 넘김 요약본), DOCX(mammoth.js 즉시 변환), 구글 문서(`/preview` iframe 자동 변환), SNS 포스트(스냅샷 리더), 웹페이지(리더 모드), 만든 결과물(카드) |
| **학습 축적** | 메모 여러 개 쌓기(`study_notes`), 단계 변경(아카이브 → 학습 중 → 만들어봄 → 완료), 원자료 ↔ 결과물 양방향 이동 |
| **갤러리** | 결과물 6건, 원자료 11건과 13쌍 연결, 원자료 칩 → 원문 뷰어 |
| **인증** | Supabase 이메일 매직링크(`/login` → `/auth/callback`), RLS로 본인 자료만 |
| **자동 적재** | `POST /api/ingest` — `x-api-key` 검증, 같은 `code` 는 upsert, 결과물 연결까지 한 번에 |
| **keep-alive** | `GET /api/health` + GitHub Actions 3일 주기 핑 (Supabase 7일 미사용 일시정지 방지) |
| **데모 폴백** | Supabase 환경변수가 없으면 샘플 24건을 읽기 전용으로 보여 주고 상단 배너로 상태 표시 |

---

## 빠른 시작 (로컬)

```bash
npm install
cp .env.example .env.local   # 값이 없어도 데모 모드로 실행됩니다
npm run dev                  # http://localhost:3000
```

```bash
npm run build    # 프로덕션 빌드 (TypeScript · ESLint · Next.js)
npm run lint
python3 verify.py --base http://127.0.0.1:3000 --shots   # Playwright 검증(선택)
```

환경변수가 비어 있으면 앱은 **데모 모드**로 뜹니다: 목업의 24건(자료 18 + 결과물 6)을 그대로 보여 주고, 메모·단계 변경은 이 화면 안에서만 유지됩니다(새로고침하면 초기화).

---

## 환경변수

| 이름 | 위치 | 설명 |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | 브라우저·서버 | Supabase 프로젝트 URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 브라우저·서버 | anon(public) 키 — RLS가 지켜 줍니다 |
| `SUPABASE_SERVICE_ROLE_KEY` | **서버 전용** | `/api/ingest` 자동 적재용. 절대 브라우저에 노출 금지 |
| `INGEST_API_KEY` | 서버 전용 | 피클이 보내는 `x-api-key` 값(길고 무작위하게) |
| `INGEST_USER_ID` | 서버 전용 | 적재 자료의 소유자 = Supabase Auth 사용자 UUID |

---

## Supabase 연결 (5분)

1. [supabase.com](https://supabase.com) → **New project** (Free, 카드 등록 없음).
2. **SQL Editor** 에 `supabase/schema.sql` 전체를 붙여 넣고 실행.
   - 테이블 4개(`study_items` · `study_notes` · `artifacts` · `artifact_sources`), 인덱스, `updated_at` 트리거
   - RLS 4개 테이블 전체(`user_id = auth.uid()`)
   - Storage 비공개 버킷 `study-files`(파일당 50 MB) + 소유자 폴더 정책
3. **Authentication → Providers → Email** 에서 Email 활성(매직링크 기본).
   **Authentication → URL Configuration** 의 Redirect URLs 에 배포 주소를 추가:
   `https://<내-도메인>/auth/callback`, 로컬은 `http://localhost:3000/auth/callback`.
4. **Project Settings → API** 에서 URL·anon 키·service_role 키를 복사해 환경변수에 넣습니다.
5. 한 번 매직링크로 로그인한 뒤 **Authentication → Users** 에서 내 계정 UUID를 복사 → `INGEST_USER_ID`.

### 데이터 모델

```
study_items          원자료 1건 (type: web|sns|pdf|docx|gdoc, stage: archive|learning|built|done)
  ├ code             자동 적재 upsert 키 (unique)
  ├ url / file_path  원본 링크 / Storage(study-files) 경로
  ├ snapshot_html    웹·SNS 본문 스냅샷
  ├ summary, tags[], reading_minutes
  ├ source           'X · @openai' 같은 출처 표기
  └ preview jsonb    유형별 뷰어 메타(OG·링크 카드·페이지 요약)
study_notes          학습 메모 (item_id, user_id, content, created_at)
artifacts            만들어본 결과물 (title unique, demo_url, repo_url, visual_kind, tags[])
artifact_sources     원자료 ↔ 결과물 다대다 (artifact_id, item_id)
```

> 브리프의 스키마에 더해 **`user_id`**(RLS 소유자), **`source`**(카드 출처 표기), **`preview`**(유형별 뷰어 메타)를 추가했습니다. 나머지 컬럼·타입·단계 값은 브리프와 같습니다.

---

## 자동 적재 API

피클이 매일 X AI 소식·추천 과정·링크를 바로 넣을 수 있는 엔드포인트입니다.

```bash
curl -X POST https://<배포주소>/api/ingest \
  -H "x-api-key: $INGEST_API_KEY" \
  -H "content-type: application/json" \
  -d '{
    "code": "X-20261217-1",
    "title": "OpenAI, 새 에이전트 툴 공개",
    "type": "sns",
    "stage": "archive",
    "url": "https://x.com/OpenAI/status/…",
    "source": "X · @OpenAI",
    "summary": "한 줄 요약",
    "tags": ["에이전트", "강의소재"],
    "reading_minutes": 4,
    "snapshot_html": "<p>본문 스냅샷</p>",
    "artifact": {
      "title": "강의 실습용 에이전트 워크플로 정리",
      "repo_url": "https://github.com/Drayeden/…",
      "visual_kind": "skill",
      "tags": ["Claude", "실습"]
    }
  }'
```

- 응답: `201 { ok: true, count, items: [{id, code, …}], artifactLinks }`
- 같은 `code` 로 다시 보내면 **갱신(upsert)** — 매일 자동 실행이 중복을 쌓지 않습니다.
- `artifact` 를 함께 보내면 결과물을 만들고 `artifact_sources` 로 원자료와 연결합니다.
- 인증 실패 `401`, 키 미설정 `503`, 검증 실패 `400(details)`, DB 오류 `500`.
- `GET /api/ingest` 는 필드 사용법을 JSON 으로 돌려줍니다.

---

## keep-alive (Supabase 7일 일시정지 방지)

`.github/workflows/keepalive.yml` 이 **3일마다** `GET /api/health` 를 호출합니다.

1. GitHub 저장소 → **Settings → Secrets and variables → Actions → New repository secret**
2. 이름 `HEALTH_URL`, 값 `https://<배포주소>` (예: `https://ai-study-lab.vercel.app`)
3. **Actions → Supabase keep-alive → Run workflow** 로 한 번 수동 실행해 확인.

`/api/health` 는 Supabase REST 를 1행 조회해 `{ ok, mode, supabase: { status, ms } }` 를 돌려줍니다. 환경변수가 없으면 `{ ok: true, mode: "demo" }`.

---

## Vercel 배포 (3분)

1. [vercel.com](https://vercel.com) → **Add New → Project** → `Drayeden/ai-study-lab` Import.
2. Framework: Next.js (자동 감지). Build `npm run build`.
3. **Environment Variables** 에 위 5개를 그대로 넣습니다(같은 이름).
4. Deploy → 주소(`https://<프로젝트>.vercel.app`)를 Supabase Redirect URLs 과 GitHub `HEALTH_URL` 시크릿에 넣습니다.

> Vercel Hobby 는 **개인·비영리 용도**입니다(ToS §4). 이 앱은 1인 학습용이고 외부 공개·수익화가 없으므로 해당됩니다. 공개·수익화 시 Pro 로 전환하세요.

---

## 폴더 구조

```
src/
  app/
    layout.tsx              폰트(Noto Serif KR · Pretendard · JetBrains Mono) · 테마 부트스트랩
    page.tsx                서버에서 자료 로딩 → StudyLab (데모/실데이터 분기)
    globals.css             목업의 에디토리얼 디자인 시스템 (딥 잉크 레일 + 웜 아이보리 + 에메랄드)
    login/page.tsx          이메일 매직링크
    auth/callback/route.ts  code / token_hash 교환
    api/ingest/route.ts     자동 적재 (x-api-key)
    api/health/route.ts     경량 핑
  components/lab/
    study-lab.tsx           화면 상태(탭·필터·뷰어·테마·토스트)
    dashboard.tsx           KPI · 히트맵 · 파이프라인 · 보드
    board.tsx               카드
    viewer.tsx              슬라이드 뷰어 (메모·단계·연결)
    previews.tsx            유형별 렌더러 (PDF·DOCX·GDOC·SNS·WEB·ARTIFACT)
    gallery.tsx             결과물 갤러리
    plan-view.tsx           기획안 · 무료 아키텍처 문서
    icons.tsx / heatmap.ts
  lib/
    data.ts                 Supabase ↔ 화면 자료 매핑(+데모 폴백)
    actions.ts              서버 액션(메모·단계·Signed URL)
    supabase/{client,server,admin}.ts
    sample-data.ts          목업 24건 (데모 모드)
    labels.ts / types.ts / env.ts
  middleware.ts             Supabase 세션 쿠키 갱신
supabase/schema.sql         스키마 · RLS · Storage 버킷
.github/workflows/keepalive.yml
verify.py                   Playwright 검증 스크립트(스크린샷 포함)
```

---

## 검증 결과 (2026-12-17, 로컬 프로덕션 빌드)

`npm run build` — TypeScript 타입 검사·프로덕션 빌드 **에러 0**, `npm run lint` **경고·에러 0**.

> 빌드 중 `@supabase/supabase-js` 가 Edge 런타임에서 `process.version` 을 참조한다는 webpack 경고가 1건 나옵니다. 미들웨어의 세션 쿠키 갱신용 import 이고 빌드·실행에는 영향이 없습니다(공식 `@supabase/ssr` 미들웨어 패턴 그대로).

`python3 verify.py` (headless Chromium 1440×900 · 390×844):

```
✓ KPI 24 / 5 / 14 / 6        ✓ 카드 24건 · 히트맵 84칸 · 파이프라인 4단계 · 데모 배너
✓ 검색 'claude' 5건           ✓ 유형 PDF 4건        ✓ 단계 '만들어봄' 6건
✓ 뷰어 6유형 모두 열림         ✓ PDF 1/3 → 2/3       ✓ 메모 저장 반영
✓ 단계 변경 → 완료 15건        ✓ 갤러리 6행 · 원자료 칩 13개 · 기획안 비교표
✓ 다크 모드                   ✓ 모바일 가로 오버플로 0px · 풀스크린 뷰어
✓ 콘솔 에러 0 · 페이지 에러 0
```

---

## 무료 한도 (2026-12 기준)

- **Supabase Free** — DB 500 MB · Storage 1 GB · 파일당 50 MB · egress 5 GB · MAU 50,000 · 7일 미사용 시 일시정지
- **Vercel Hobby** — Fast Data Transfer 100 GB/월 · 함수 호출 100만/월 · Active CPU 4시간/월 · 개인·비영리

24건 규모에서 1년 써도 DB·Storage 모두 한 자릿수 % 수준입니다. 50 MB 를 넘는 PDF·영상 원본은 Supabase Storage 대신 Google Drive 에 두고 앱에는 `/preview` 링크만 겁니다.
