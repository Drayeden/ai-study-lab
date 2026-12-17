import type { StudyEntry } from './types';

/**
 * 데모(샘플) 데이터 — 목업(work/ai-study-lab-mockup)의 24건을 그대로 옮겼습니다.
 * Supabase 환경변수가 설정되지 않았을 때 읽기 전용으로 사용됩니다.
 * 실제 DB에 자료가 쌓이면 sample 은 쓰이지 않습니다.
 */
export const SAMPLE_ENTRIES: StudyEntry[] = [
  {
    "id": "S01",
    "code": "A-01",
    "type": "sns",
    "stage": "done",
    "title": "Motionsites-AI/claude-skill — Claude 스킬 하나로 모션그래픽 영상까지",
    "summary": "리포지토리를 “영상 제작 에이전트”로 바꾸는 Claude 스킬 공개 포스트. 스킬 폴더 구조와 30초 렌더 데모가 스레드로 이어짐.",
    "source": "X · @motionsites_ai",
    "date": "2026.12.10",
    "tags": [
      "claude-skill",
      "영상",
      "오픈소스"
    ],
    "readingMinutes": 4,
    "progress": null,
    "memoCount": 3,
    "memo": "SKILL.md 구조가 핵심 — ① 트리거 문장(description) ② 편집 계약(수정 가능 범위) ③ 검증 체크리스트를 한 파일에 묶는다. 렌더는 HTML → 프레임 → ffmpeg. 다음 주 강의 실습에 그대로 쓸 수 있을 듯.",
    "links": [
      "R-06",
      "R-05"
    ],
    "url": "https://x.com/motionsites_ai",
    "filePath": null,
    "fileName": null,
    "preview": {
      "sns": {
        "name": "Motionsites",
        "handle": "@motionsites_ai",
        "verified": true,
        "av": "#1B8760",
        "time": "오후 2:14 · 2026년 12월 10일",
        "text": [
          "Claude Skill 하나로 저장소가 모션그래픽 스튜디오가 됩니다.",
          "Motionsites-AI/claude-skill은 HTML/CSS 조합으로 타이포그래픽 모션을 만들고, 프레임을 렌더해 mp4로 묶는 워크플로우를 SKILL.md에 담았습니다. 폴더를 통째로 스킬로 등록하면 “30초 인트로 만들어 줘” 한 줄로 끝.",
          "아래 데모는 같은 스킬로 만든 4:5 쇼츠입니다. 저장소에 SKILL.md · 템플릿 · 렌더 스크립트가 전부 공개돼 있어요."
        ],
        "quote": {
          "title": "Motionsites-AI / claude-skill",
          "desc": "Claude skill for motion-graphics video generation — SKILL.md, templates, render pipeline.",
          "meta": "★ 4.2k · TypeScript · MIT"
        },
        "stats": {
          "replies": 132,
          "reposts": 1204,
          "likes": 6840,
          "views": "18.2만"
        }
      }
    }
  },
  {
    "id": "S02",
    "code": "A-02",
    "type": "sns",
    "stage": "learning",
    "title": "OpenAI AgentKit 공개 — 에이전트 빌더·커넥터·평가 툴킷 한 번에",
    "summary": "노코드 에이전트 빌더(Agent Builder), 커넥터 레지스트리, 평가(Evals) 도구를 묶은 AgentKit 발표. 기업 교육 사례에 응용할 포인트 정리 중.",
    "source": "X · @OpenAI",
    "date": "2026.12.08",
    "tags": [
      "에이전트",
      "OpenAI",
      "강의소재"
    ],
    "readingMinutes": 6,
    "progress": 40,
    "memoCount": 1,
    "memo": "Agent Builder → Connector → Evals 순서. 강의 실습에서는 Evals 파트만 떼어 “결과 검증 체크리스트”로 쓸 수 있겠다.",
    "links": [],
    "url": "https://x.com/OpenAI",
    "filePath": null,
    "fileName": null,
    "preview": {
      "sns": {
        "name": "OpenAI",
        "handle": "@OpenAI",
        "verified": true,
        "av": "#101010",
        "time": "오전 3:05 · 2026년 12월 8일",
        "text": [
          "Introducing AgentKit — everything you need to build, deploy, and improve agents.",
          "Agent Builder로 시각적으로 워크플로를 짜고, Connector Registry에서 사내 시스템·데이터에 연결하고, Evals로 배포 전에 성능을 측정합니다. ChatKit으로 임베드 가능한 채팅 UI도 함께 제공.",
          "오늘부터 모든 개발자 플랜에서 사용할 수 있습니다."
        ],
        "quote": {
          "title": "openai.com/agentkit",
          "desc": "Agent Builder · Connector Registry · Evals · ChatKit",
          "meta": "발표 글 · 8분 읽기"
        },
        "stats": {
          "replies": 2140,
          "reposts": 9800,
          "likes": 42000,
          "views": "310만"
        }
      }
    }
  },
  {
    "id": "S03",
    "code": "A-03",
    "type": "sns",
    "stage": "learning",
    "title": "Anthropic, ‘Claude Skills’ 실무 활용 사례 5선 스레드",
    "summary": "스킬은 폴더 하나로 배포하는 절차적 지식 — 재무 대조, 슬라이드 생성, 계약서 검토 사례 5가지를 스레드로 정리.",
    "source": "X · @anthropicai",
    "date": "2026.12.05",
    "tags": [
      "claude",
      "스킬",
      "사례"
    ],
    "readingMinutes": 5,
    "progress": 75,
    "memoCount": 2,
    "memo": "실무 사례 5선 중 ② 강의 슬라이드 생성·④ 브랜드 가이드 적용이 내 강의와 겹친다. 스킬은 “절차적 지식(procedural knowledge)” — 교안에 인용.",
    "links": [
      "R-06"
    ],
    "url": "https://x.com/anthropicai",
    "filePath": null,
    "fileName": null,
    "preview": {
      "sns": {
        "name": "Anthropic",
        "handle": "@anthropicai",
        "verified": true,
        "av": "#C96442",
        "time": "오전 11:20 · 2026년 12월 5일",
        "text": [
          "Claude Skills는 서류 가방 하나입니다 — SKILL.md와 자료를 폴더에 담으면 Claude가 필요할 때 꺼내 씁니다.",
          "이번 주 공개된 실무 사례 5선: ① 엑셀 대조표 검증 ② 강의 슬라이드 생성 ③ 계약 조건 요약 ④ 브랜드 가이드 적용 ⑤ 주간 리포트 편집.",
          "스킬은 코드가 아니라 절차적 지식(procedural knowledge)을 패키징한 것이라는 점이 핵심."
        ],
        "quote": {
          "title": "Claude Docs — Agent Skills",
          "desc": "SKILL.md · progressive disclosure · Claude.ai, Claude Code, API 공통",
          "meta": "docs.claude.com"
        },
        "stats": {
          "replies": 88,
          "reposts": 1400,
          "likes": 9200,
          "views": "44만"
        }
      }
    }
  },
  {
    "id": "S04",
    "code": "A-04",
    "type": "sns",
    "stage": "archive",
    "title": "Figma MCP 서버 정식 공개 — 디자인을 Claude Code로 바로 넘긴다",
    "summary": "선택한 프레임의 구조·토큰·컴포넌트를 MCP로 노출해 코드 에이전트가 그대로 읽게 하는 워크플로우. 강의에 쓸지 고민 중.",
    "source": "X · @figma",
    "date": "2026.12.03",
    "tags": [
      "MCP",
      "Figma",
      "워크플로우"
    ],
    "readingMinutes": 3,
    "progress": null,
    "memoCount": 0,
    "memo": "",
    "links": [],
    "url": "https://x.com/figma",
    "filePath": null,
    "fileName": null,
    "preview": {
      "sns": {
        "name": "Figma",
        "handle": "@figma",
        "verified": true,
        "av": "#A259FF",
        "time": "오전 2:00 · 2026년 12월 3일",
        "text": [
          "The Figma MCP server is now generally available.",
          "Select a frame, copy its context link, and your coding agent reads the exact structure, variables, and component hierarchy — no screenshots, no guesswork.",
          "Works with Claude Code, Cursor, VS Code Copilot and more."
        ],
        "quote": {
          "title": "Figma MCP Server",
          "desc": "디자인 → 코드 핸드오프를 위한 공식 MCP 서버",
          "meta": "figma.com · 문서"
        },
        "stats": {
          "replies": 402,
          "reposts": 5100,
          "likes": 23800,
          "views": "128만"
        }
      }
    }
  },
  {
    "id": "S05",
    "code": "A-05",
    "type": "web",
    "stage": "done",
    "title": "OpenDesign TV — 오픈소스 디자인·모션 리소스 아카이브",
    "summary": "GitHub에 공개된 디자인·모션 리소스 채널. 템플릿·커버·타이포그래피 레이아웃을 내려받아 강의 자료에 재사용하기 좋다.",
    "source": "GitHub · OpenDesign TV",
    "date": "2026.12.01",
    "tags": [
      "디자인",
      "오픈소스",
      "레퍼런스"
    ],
    "readingMinutes": 7,
    "progress": null,
    "memoCount": 2,
    "memo": "템플릿이 전부 단일 HTML에 폰트 base64 내장. `motion/scroll-12` 케이스는 03번 템플릿 장면 전환에 응용할 것.",
    "links": [
      "R-02"
    ],
    "url": "https://github.com/opendesign-tv",
    "filePath": null,
    "fileName": null,
    "preview": {
      "web": {
        "site": "GitHub — OpenDesign TV",
        "url": "github.com/opendesign-tv",
        "author": "OpenDesign TV",
        "date": "2026.11.28",
        "readMin": 7,
        "kicker": "OPEN SOURCE · DESIGN & MOTION",
        "title": "OpenDesign TV",
        "hero": {
          "variant": "grid",
          "label": "OPEN DESIGN"
        },
        "paras": [
          "OpenDesign TV는 오픈소스로 공개된 디자인·모션 리소스를 한곳에 모은 저장소입니다. 발표용 레이아웃, 커버 이미지 템플릿, 타이포그래피 조합, CSS 모션 스니펫을 MIT 라이선스로 제공합니다.",
          "저장소는 `templates/`, `motion/`, `type/` 세 폴더로 나뉩니다. 템플릿은 완전 자기완결 HTML로, 폰트 서브셋을 base64로 내장해 외부 요청 없이 열린다는 점이 특징입니다.",
          "지난주 갱신된 `motion/`에는 스크롤 연동 전환 12종과 장면 전환 템플릿이 새로 들어왔습니다. 강의안 표지·썸네일용으로 바로 쓸 수 있는 조합이 많습니다."
        ],
        "sub": [
          "응용 포인트",
          "완전 자기완결 HTML 구조는 내 템플릿 갤러리와 같은 문법 — 편집 계약 주석과 데이터 블록 방식을 참고할 만하다."
        ]
      }
    }
  },
  {
    "id": "S06",
    "code": "A-06",
    "type": "web",
    "stage": "done",
    "title": "Claude Docs — Skills 가이드: SKILL.md 설계부터 배포까지",
    "summary": "스킬의 폴더 구조, 점진적 공개 원칙, 평가 방법을 정리한 공식 문서. 강의 교안에 그대로 인용할 수 있는 문장이 많다.",
    "source": "docs.claude.com",
    "date": "2026.11.30",
    "tags": [
      "claude",
      "스킬",
      "문서"
    ],
    "readingMinutes": 9,
    "progress": null,
    "memoCount": 4,
    "memo": "progressive disclosure 3단계(메타데이터 → SKILL.md 본문 → 참고 파일). description에 트리거 문장을 명시해야 한다.",
    "links": [
      "R-06"
    ],
    "url": "https://docs.claude.com/en/docs/agents-and-tools/skills",
    "filePath": null,
    "fileName": null,
    "preview": {
      "web": {
        "site": "Claude Docs",
        "url": "docs.claude.com/en/docs/agents-and-tools/skills",
        "author": "Anthropic",
        "date": "Updated 2026.11.26",
        "readMin": 9,
        "kicker": "DOCUMENTATION · AGENT SKILLS",
        "title": "Agent Skills",
        "hero": {
          "variant": "book",
          "label": "SKILL.md"
        },
        "paras": [
          "Agent Skills는 Claude가 특정 작업을 더 잘 수행하도록 지침·스크립트·리소스를 폴더 단위로 묶은 기능입니다. 최소 구성은 `SKILL.md` 하나이며, YAML 프런트매터의 `name`과 `description`으로 언제 이 스킬을 꺼낼지 결정합니다.",
          "문서는 점진적 공개(progressive disclosure)를 강조합니다. 상시 로드되는 것은 이름과 설명뿐이고, 본문과 참고 파일은 필요할 때만 읽혀 컨텍스트를 아낍니다.",
          "스킬은 Claude.ai, Claude Code, API 어디서나 같은 폴더 구조를 씁니다. 평가는 실제 실패 사례를 모아 스킬 설명을 고치는 식으로 반복합니다."
        ],
        "sub": [
          "핵심 문장",
          "“스킬은 모델에게 주는 매뉴얼이 아니라, 모델이 필요할 때 꺼내 보는 작업 설명서다.”"
        ]
      }
    }
  },
  {
    "id": "S07",
    "code": "A-07",
    "type": "web",
    "stage": "done",
    "title": "Paperlogy — 페이퍼로지급 HTML 템플릿 제작 노트 (레퍼런스 분석)",
    "summary": "내 템플릿 갤러리를 만들 때 분석한 레퍼런스 3종. 자기완결·편집 계약·HUD 문법·타이포 대비 규칙을 뽑아냈다.",
    "source": "paperlogy.kr · 분석 노트",
    "date": "2026.11.29",
    "tags": [
      "템플릿",
      "HTML",
      "레퍼런스"
    ],
    "readingMinutes": 8,
    "progress": null,
    "memoCount": 5,
    "memo": "파일 크기 333KB~1.33MB. “재가공 계약이 상품의 절반”이라는 문장 — 강의에서 인용. 5종 템플릿의 기준점이 된 노트.",
    "links": [
      "R-02"
    ],
    "url": "https://paperlogy.kr/collection",
    "filePath": null,
    "fileName": null,
    "preview": {
      "web": {
        "site": "Paperlogy — Template Review",
        "url": "paperlogy.kr/collection",
        "author": "대경 · 분석 노트",
        "date": "2026.11.29",
        "readMin": 8,
        "kicker": "REFERENCE REVIEW · HTML TEMPLATES",
        "title": "숫자로 보는 물, 원석 향수, 그리고 PPT",
        "hero": {
          "variant": "stack",
          "label": "TEMPLATE"
        },
        "paras": [
          "페이퍼로지의 대표 템플릿 3종을 열어 본 공통점은 “완전 자기완결”이었습니다. 외부 CDN·폰트 요청이 0이고, WOFF 서브셋을 base64로 파일 안에 넣습니다.",
          "편집 계약(`PRESENTATION_EDIT_CONTRACT` 주석)으로 편집 가능한 영역과 불변 영역을 JSON으로 명시하고, 데이터 블록 하나만 고치면 내용이 바뀌게 만듭니다.",
          "연출은 “재질 + 관성 + 한 번의 사건”이 핵심입니다. 260~380px 숫자 하나와 11px 캡션의 극단적 대비도 기억할 규칙입니다."
        ],
        "sub": [
          "내 템플릿에 적용",
          "① 단일 HTML + 폰트 서브셋 임베드 ② 데이터 블록 JSON ③ HUD 4코너 문법 ④ 장면마다 한 번의 사건."
        ]
      }
    }
  },
  {
    "id": "S08",
    "code": "A-08",
    "type": "web",
    "stage": "learning",
    "title": "The Top 100 Gen AI Consumer Apps — 6th Edition",
    "summary": "a16z가 6개월마다 내는 소비자 AI 사용 순위. 새로 진입한 서비스와 기능별 분류(어시스턴트·이미지·영상·코딩)를 읽는 중.",
    "source": "a16z.com",
    "date": "2026.11.24",
    "tags": [
      "AI트렌드",
      "리포트",
      "소비자AI"
    ],
    "readingMinutes": 14,
    "progress": 55,
    "memoCount": 1,
    "memo": "6개월 반감기. 다음 에디션 2027.05 예상. 상위권 절반이 바뀐 표는 슬라이드 3장에 그래픽으로 재구성.",
    "links": [],
    "url": "https://a16z.com/top-100-gen-ai-consumer-apps-6",
    "filePath": null,
    "fileName": null,
    "preview": {
      "web": {
        "site": "a16z Consumer",
        "url": "a16z.com/top-100-gen-ai-consumer-apps-6",
        "author": "a16z Consumer Team",
        "date": "2026.11.24",
        "readMin": 14,
        "kicker": "CONSUMER AI · 6TH EDITION",
        "title": "The Top 100 Gen AI Consumer Apps",
        "hero": {
          "variant": "chart",
          "label": "TOP 100"
        },
        "paras": [
          "여섯 번째 에디션에서는 6개월 만에 상위권 절반의 순서가 바뀌었습니다. 일반 어시스턴트·이미지·비디오·코딩 네 갈래가 여전히 시장을 나눕니다.",
          "새로 진입한 서비스 중 두드러지는 것은 “작업물(artifact)을 남기는” 도구들입니다. 대화로 끝나지 않고 문서·슬라이드·영상으로 결과물을 내놓는 서비스의 체류 시간이 길어졌습니다.",
          "기능 번들링도 눈에 띕니다. 단일 모델 서비스가 아니라 워크플로 도구와 결합한 제품이 상위권에 안착했습니다."
        ],
        "sub": [
          "강의에 쓸 포인트",
          "“도구의 승부는 결과물을 얼마나 멀리 남기느냐” — 학습 아카이브와 결과물 연결의 근거로 인용 가능."
        ]
      }
    }
  },
  {
    "id": "S09",
    "code": "A-09",
    "type": "web",
    "stage": "done",
    "title": "MDN — Scroll-driven animations: 스크롤로 재생되는 CSS 애니메이션",
    "summary": "animation-timeline·view()·scroll()을 정리한 MDN 문서. 템플릿 갤러리의 장면 전환과 쇼츠 모션 키트에 바로 쓸 수 있는 예제.",
    "source": "developer.mozilla.org",
    "date": "2026.11.21",
    "tags": [
      "CSS",
      "애니메이션",
      "모션"
    ],
    "readingMinutes": 6,
    "progress": null,
    "memoCount": 3,
    "memo": "템플릿 03·04 장면 전환을 JS 스크롤 핸들러에서 CSS 타임라인으로 바꿀 수 있음. fallback은 @supports 분기.",
    "links": [
      "R-02",
      "R-05"
    ],
    "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations",
    "filePath": null,
    "fileName": null,
    "preview": {
      "web": {
        "site": "MDN Web Docs",
        "url": "developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations",
        "author": "MDN Contributors",
        "date": "2026.11",
        "readMin": 6,
        "kicker": "CSS · SCROLL-DRIVEN ANIMATIONS",
        "title": "애니메이션의 타임라인을 스크롤에 맡기기",
        "hero": {
          "variant": "lines",
          "label": "scroll()"
        },
        "paras": [
          "스크롤 연동 애니메이션은 스크롤의 진행도를 애니메이션의 타임라인으로 사용합니다. `animation-timeline: scroll()`은 스크롤 컨테이너의 진행도에, `view()`는 요소가 뷰포트에 들어오는 구간에 애니메이션을 묶습니다.",
          "예전처럼 `scroll` 이벤트를 듣고 requestAnimationFrame으로 위치를 계산할 필요가 없어, 메인 스레드를 막지 않고도 자연스러운 전환이 됩니다.",
          "`@keyframes` 안에서 `animation-range`로 시작·끝 지점을 지정하고, `@supports (animation-timeline: view())`로 분기해 미지원 브라우저를 대비합니다."
        ],
        "sub": [
          "코드",
          "animation-timeline: view(); animation-range: entry 0% cover 40%; — @supports (animation-timeline: view()) { … }"
        ]
      }
    }
  },
  {
    "id": "S10",
    "code": "A-10",
    "type": "pdf",
    "stage": "learning",
    "title": "AI Index Report 2026 — 핵심 요약 (24쪽)",
    "summary": "스탠퍼드 HAI의 연간 보고서 요약본. 산업계 투자, 생성형 AI 사용률, 오픈웨이트 모델 가격 하락 추이를 도표 중심으로 정리.",
    "source": "Stanford HAI · PDF",
    "date": "2026.12.06",
    "tags": [
      "AI트렌드",
      "통계",
      "강의자료"
    ],
    "readingMinutes": 18,
    "progress": 30,
    "memoCount": 2,
    "memo": "슬라이드 1장용 수치: 도입률 78%, 추론 비용 1/9. 출처 표기 — “Stanford HAI AI Index 2026, 요약본 p.1”.",
    "links": [],
    "url": null,
    "filePath": null,
    "fileName": "AI-Index-2026-Summary-KR.pdf",
    "preview": {
      "pdf": {
        "name": "AI-Index-2026-Summary-KR.pdf",
        "size": "8.4 MB · 24쪽",
        "pages": [
          {
            "kicker": "STANFORD HAI · AI INDEX 2026",
            "heading": "AI Index Report 2026 — 핵심 요약",
            "byline": "Stanford Institute for Human-Centered AI · 요약본",
            "paras": [
              "2026년 보고서는 생성형 AI가 “실험”을 넘어 일상 업무의 기본 도구로 자리 잡은 한 해를 기록합니다. 기업의 생성형 AI 도입률은 78%로 전년 대비 24%p 상승했습니다.",
              "동시에 추론 비용은 빠르게 낮아졌습니다. 같은 성능 수준의 모델 호출 비용은 18개월 사이 약 1/9로 줄어, 1인 개발자와 교사도 도구를 직접 만들 수 있게 되었습니다."
            ],
            "figure": {
              "type": "bars",
              "title": "기업 생성형 AI 도입률 (%)",
              "data": [
                [
                  "2023",
                  33
                ],
                [
                  "2024",
                  55
                ],
                [
                  "2025",
                  64
                ],
                [
                  "2026",
                  78
                ]
              ]
            }
          },
          {
            "kicker": "SECTION 02 · INVESTMENT",
            "heading": "투자와 오픈웨이트",
            "byline": "p.2 — 산업계 투자",
            "paras": [
              "민간 AI 투자 총액은 1,180억 달러로 집계됐습니다. 응용·에이전트 영역이 전체의 41%를 차지하며 첫 1위에 올랐습니다.",
              "오픈웨이트 모델과 프런티어 모델의 성능 격차는 6개월 이내로 좁혀졌다는 평가입니다. 강의 실습 환경을 무료 오픈 모델 중심으로 설계할 근거가 됩니다."
            ],
            "bullets": [
              "중국·EU의 AI 규제 집행 사례 14건 정리",
              "교육 분야 활용 — 교수 설계 보조 도구가 가장 빠른 증가세",
              "에이전트 평가 벤치마크 신설: 장기 과업 완료율 지표"
            ]
          },
          {
            "kicker": "SECTION 03 · EDUCATION",
            "heading": "교육 현장의 AI",
            "byline": "p.3 — 직업교육",
            "paras": [
              "직업교육·기업교육에서 생성형 AI는 “도구 교육”에서 “업무 재설계 교육”으로 이동하고 있습니다. 단순 프롬프트 강의는 줄고, 실제 문서로 결과물을 만드는 실습형 과정이 늘었습니다.",
              "강사의 역할은 도구 시연에서 검증·검토 피드백으로 옮겨갑니다."
            ],
            "bullets": [
              "실습 중심 과정 비중 62% (+11%p)",
              "수강생 산출물 평가 기준을 도입한 기관 38%"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "S11",
    "code": "A-11",
    "type": "pdf",
    "stage": "archive",
    "title": "생성형 AI 교육 활용 트렌드 리포트 2026 (18쪽)",
    "summary": "기업·기관 교육 담당자가 본 생성형 AI 활용 트렌드. 직무별 실습 사례와 교안 설계 프레임워크가 실려 있음.",
    "source": "HRD Insight · PDF",
    "date": "2026.12.04",
    "tags": [
      "교육",
      "생성형AI",
      "강의설계"
    ],
    "readingMinutes": 12,
    "progress": null,
    "memoCount": 0,
    "memo": "",
    "links": [
      "R-03"
    ],
    "url": null,
    "filePath": null,
    "fileName": "GenAI-Edu-Trend-2026.pdf",
    "preview": {
      "pdf": {
        "name": "GenAI-Edu-Trend-2026.pdf",
        "size": "5.1 MB · 18쪽",
        "pages": [
          {
            "kicker": "HRD INSIGHT · 2026 REPORT",
            "heading": "생성형 AI 교육 활용 트렌드 2026",
            "byline": "기업교육 리서치팀 · 요약본",
            "paras": [
              "2026년 기업교육의 생성형 AI 과정은 “버튼을 누르는 법”에서 “업무를 다시 설계하는 법”으로 이동했습니다. 요청 건수 기준 실습형 워크숍이 전체의 62%입니다.",
              "가장 많이 요청된 직무는 기획·마케팅, 인사·재무, 생산·품질 순이며, 공통 요구사항은 “우리 회사 문서로 실습”입니다."
            ],
            "figure": {
              "type": "bars",
              "title": "직무별 교육 요청 비중 (%)",
              "data": [
                [
                  "기획·마케팅",
                  31
                ],
                [
                  "인사·재무",
                  24
                ],
                [
                  "생산·품질",
                  22
                ],
                [
                  "영업",
                  14
                ],
                [
                  "기타",
                  9
                ]
              ]
            }
          },
          {
            "kicker": "FRAMEWORK",
            "heading": "교안 설계 4단계 프레임",
            "byline": "p.2 — 설계 프레임워크",
            "paras": [
              "리포트는 교안을 ① 진단(업무 과제) ② 시연(전문가 시연) ③ 실습(실제 자료) ④ 검토(결과 검증) 4단계로 설계할 것을 권합니다.",
              "특히 ④ 검토 단계에 전체 시간의 25%를 배정하라는 점이 눈에 띕니다. AI 결과물을 비판적으로 확인하는 경험이 교육 만족도를 좌우합니다."
            ],
            "bullets": [
              "한 세션에 도구 1개 · 결과물 1개 원칙",
              "실습 자료는 비식별화 후 사전 배포",
              "강사는 시연보다 검토 피드백에 시간 배분"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "S12",
    "code": "A-12",
    "type": "pdf",
    "stage": "done",
    "title": "한국어 TTS 엔진 음성 품질 비교 논문 — 낭독 중심 평가 (12쪽)",
    "summary": "온디바이스 TTS와 클라우드 엔진 5종의 한국어 낭독 품질·지연·오프라인 지원을 비교한 논문. 어르신 낭독 앱의 엔진 선택 근거.",
    "source": "KSC · PDF",
    "date": "2026.11.27",
    "tags": [
      "TTS",
      "음성",
      "논문"
    ],
    "readingMinutes": 15,
    "progress": null,
    "memoCount": 2,
    "memo": "온디바이스 TTS: MOS 4.02 vs 클라우드 4.21, 응답 지연은 오히려 온디바이스가 빠름(0.3s vs 0.9s). 개인정보 이유로 온디바이스 확정.",
    "links": [
      "R-01"
    ],
    "url": null,
    "filePath": null,
    "fileName": "Korean-TTS-Comparison.pdf",
    "preview": {
      "pdf": {
        "name": "Korean-TTS-Comparison.pdf",
        "size": "2.8 MB · 12쪽",
        "pages": [
          {
            "kicker": "JOURNAL OF SPEECH TECHNOLOGY",
            "heading": "한국어 TTS 엔진의 낭독 품질 비교 평가",
            "byline": "음성인식연구회 · 2026.10",
            "paras": [
              "이 연구는 한국어 문어 문장을 대상으로 온디바이스 TTS와 클라우드 TTS 5종의 MOS(평균 의견 점수)와 실시간 지연을 비교했습니다.",
              "온디바이스 엔진은 MOS 4.02로 클라우드 상위 엔진(4.21)과 0.2점 안팎 차이를 보였지만, 응답 시작 지연은 0.3초대 대 0.9초대로 온디바이스가 더 빨랐습니다."
            ],
            "figure": {
              "type": "bars",
              "title": "낭독 MOS (5점 만점)",
              "data": [
                [
                  "On-device A",
                  4.02
                ],
                [
                  "Cloud X",
                  4.21
                ],
                [
                  "Cloud Y",
                  4.08
                ],
                [
                  "Cloud Z",
                  3.85
                ]
              ]
            }
          },
          {
            "kicker": "SECTION 04 · CONCLUSION",
            "heading": "결론과 권고",
            "byline": "p.2 — 결론",
            "paras": [
              "저자들은 개인정보 민감도와 네트워크 불안정성을 고려할 때, 기기에 저장된 문서를 읽어 주는 앱에는 온디바이스 엔진이 합리적이라고 결론짓습니다.",
              "문단 단위 캐싱과 속도 조절(0.8x~1.3x)이 만족도에 기여했습니다."
            ],
            "bullets": [
              "긴 문단은 3문장 단위로 끊어 합성",
              "속도 조절 UI는 0.1x 스텝이 선호됨",
              "숫자·단위·약어는 읽기 전 표기 변환 필요"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "S13",
    "code": "A-13",
    "type": "pdf",
    "stage": "archive",
    "title": "로체샤르빌 2026년 12월 관리비 부과 내역 (스캔 PDF)",
    "summary": "12개 호실의 12월 부과·입금 내역 스캔본. villa-manager 앱 대조용 원장으로 쓰인다.",
    "source": "로체샤르빌 관리실 · PDF",
    "date": "2026.11.26",
    "tags": [
      "관리비",
      "장부",
      "부동산"
    ],
    "readingMinutes": 4,
    "progress": null,
    "memoCount": 1,
    "memo": "101호 입금자명 불일치 — 세대주 확인 필요. 203호 분할 입금 2건 합산 일치.",
    "links": [
      "R-04"
    ],
    "url": null,
    "filePath": null,
    "fileName": "로체샤르빌_2612_관리비부과.pdf",
    "preview": {
      "pdf": {
        "name": "로체샤르빌_2612_관리비부과.pdf",
        "size": "1.9 MB · 3쪽",
        "pages": [
          {
            "kicker": "ROCHE CHARVILLE · 2026.12",
            "heading": "12월 관리비 부과 내역 요약",
            "byline": "관리실 · 12개 호실",
            "paras": [
              "12월 부과 총액과 호실별 입금 여부를 대조한 요약입니다. 공용전기·청소·수선충당금 항목이 지난달과 동일한 기준으로 부과됐습니다.",
              "입금 완료 9개 호실, 확인 필요 2개 호실, 미납 1개 호실로 집계됩니다. 입금자명과 호실이 다른 건은 별도 대조가 필요합니다."
            ],
            "figure": {
              "type": "table",
              "head": [
                "구분",
                "호실 수",
                "금액(원)"
              ],
              "rows": [
                [
                  "입금 완료",
                  "9",
                  "4,860,000"
                ],
                [
                  "확인 필요",
                  "2",
                  "980,000"
                ],
                [
                  "미납",
                  "1",
                  "520,000"
                ]
              ]
            }
          },
          {
            "kicker": "DETAIL",
            "heading": "호실별 부과·입금 대조",
            "byline": "p.2 — 상세 표",
            "paras": [
              "호실별 부과액과 입금액 차이는 앱에서 자동 대조합니다. 부호화된 백업 파일은 앱 안에서만 복호화됩니다."
            ],
            "bullets": [
              "101호 입금자명 불일치 — 세대주 확인 필요",
              "203호 분할 입금 2건 합산 일치",
              "305호 12/10 입금 예정 안내"
            ]
          }
        ]
      }
    }
  },
  {
    "id": "S14",
    "code": "A-14",
    "type": "docx",
    "stage": "done",
    "title": "KGS_3H_생성형AI_실무활용_강의교안.docx",
    "summary": "한국가스안전공사 3시간 특강 교안. 도입·시연·실습·검토 4블록으로 구성, 실습에 쓸 비식별화 문서 예시 포함.",
    "source": "KGS_3H_교안.docx · 12쪽 · 384 KB",
    "date": "2026.12.02",
    "tags": [
      "강의교안",
      "한국가스안전공사",
      "3시간"
    ],
    "readingMinutes": 10,
    "progress": null,
    "memoCount": 3,
    "memo": "10:50 실습 블록에 비식별화 문서 2종 배포. 표지는 D 시스템(Architectural Noir)으로.",
    "links": [
      "R-03"
    ],
    "url": null,
    "filePath": null,
    "fileName": "KGS_3H_생성형AI_실무활용_강의교안.docx",
    "preview": {
      "docx": {
        "name": "KGS_3H_생성형AI_실무활용_강의교안.docx",
        "meta": "12쪽 · 384 KB · 수정 2026.12.02",
        "title": "3시간 특강 교안 — 생성형 AI 실무 활용",
        "sub": "한국가스안전공사 · 강사 김대경",
        "blocks": [
          {
            "t": "h",
            "text": "01. 과정 개요"
          },
          {
            "t": "p",
            "text": "생성형 AI를 “업무 문서로 결과물을 만드는 도구”로 다루는 3시간 실습형 특강. 강의 40%, 실습 40%, 검토·피드백 20%로 구성한다."
          },
          {
            "t": "ul",
            "items": [
              "대상: 본사·지사 실무자 40명",
              "준비물: 노트북, 기관 내 비식별화 문서",
              "결과물: 참석자별 업무 요약 보고서 1건"
            ]
          },
          {
            "t": "h",
            "text": "02. 시간 계획"
          },
          {
            "t": "table",
            "head": [
              "시간",
              "모듈",
              "내용"
            ],
            "rows": [
              [
                "09:30",
                "도입 (30분)",
                "AI 현황·가능성과 한계"
              ],
              [
                "10:00",
                "시연 (50분)",
                "문서 요약·표 추출·슬라이드 초안"
              ],
              [
                "10:50",
                "실습 (70분)",
                "기관 문서로 요약 보고서 작성"
              ],
              [
                "12:00",
                "검토 (30분)",
                "결과 검증 체크리스트·질의응답"
              ]
            ]
          },
          {
            "t": "h",
            "text": "03. 실습 미션"
          },
          {
            "t": "p",
            "text": "제공된 안전 점검 보고서 초안을 요약하고, 미비 항목을 표로 뽑아 슬라이드 1장과 함께 제출한다. 출처 표기와 수치 검증이 평가 포인트."
          },
          {
            "t": "quote",
            "text": "“AI가 쓴 문장보다, 내가 확인한 숫자가 신뢰를 만든다.” — 검토 단계 강조 문구"
          }
        ]
      }
    }
  },
  {
    "id": "S15",
    "code": "A-15",
    "type": "docx",
    "stage": "archive",
    "title": "관계를 디자인하라_2장_원고_초안.docx",
    "summary": "공저 도서 2장 “관계의 첫 문장” 초고. 사례 3건과 대화 구조 분석이 들어가고, 교정 메모가 주석으로 달려 있음.",
    "source": "관계를 디자인하라.docx · 22쪽 · 96 KB",
    "date": "2026.11.25",
    "tags": [
      "집필",
      "공저",
      "원고"
    ],
    "readingMinutes": 25,
    "progress": null,
    "memoCount": 0,
    "memo": "",
    "links": [],
    "url": null,
    "filePath": null,
    "fileName": "관계를_디자인하라_2장_초안.docx",
    "preview": {
      "docx": {
        "name": "관계를_디자인하라_2장_초안.docx",
        "meta": "22쪽 · 96 KB · 수정 2026.11.25",
        "title": "2장. 관계의 첫 문장",
        "sub": "공저 원고 초안 — 검토 필요",
        "blocks": [
          {
            "t": "h",
            "text": "2-1. 첫 문장이 관계의 온도를 정한다"
          },
          {
            "t": "p",
            "text": "첫 문장은 정보를 전달하는 문장이 아니라 관계의 가능성을 여는 문장이다. 상대가 “이 사람은 나를 안전하게 볼 수 있겠다”고 판단할 시간을 3초 안에 준다."
          },
          {
            "t": "quote",
            "text": "초안 메모: 사례 A(면접 컨설팅)의 도입부를 좀 더 짧게. 2문장 → 1문장."
          },
          {
            "t": "h",
            "text": "2-2. 질문의 세 층위"
          },
          {
            "t": "ul",
            "items": [
              "사실 질문 — 확인을 위한 질문",
              "경험 질문 — 이야기를 꺼내는 질문",
              "의미 질문 — 생각을 비추는 질문"
            ]
          },
          {
            "t": "p",
            "text": "면접과 상담 현장에서 자주 쓰는 세 층위의 질문 구조를 대화 예시와 함께 정리한다."
          }
        ]
      }
    }
  },
  {
    "id": "S16",
    "code": "A-16",
    "type": "docx",
    "stage": "done",
    "title": "어르신용 낭독 앱 기능정의서 v3.docx",
    "summary": "hwp-voice-reader의 화면 흐름·권한·접근성 기준을 정리한 정의서. 화면당 버튼 2~3개, 글자 24~36sp 원칙을 명문화.",
    "source": "기능정의서_v3.docx · 8쪽 · 112 KB",
    "date": "2026.11.22",
    "tags": [
      "기획",
      "앱",
      "hwp-voice-reader"
    ],
    "readingMinutes": 8,
    "progress": null,
    "memoCount": 2,
    "memo": "화면당 버튼 2~3개, 글씨 24~36sp, 문서가 도착하면 앱이 먼저 말을 건다 — 세 원칙을 명문화.",
    "links": [
      "R-01"
    ],
    "url": null,
    "filePath": null,
    "fileName": "어르신용_낭독앱_기능정의서_v3.docx",
    "preview": {
      "docx": {
        "name": "어르신용_낭독앱_기능정의서_v3.docx",
        "meta": "8쪽 · 112 KB · 수정 2026.11.22",
        "title": "소리로 읽어주는 한글 — 기능정의서 v3",
        "sub": "안드로이드 앱 · 온디바이스 원칙",
        "blocks": [
          {
            "t": "h",
            "text": "1. 설계 원칙"
          },
          {
            "t": "ul",
            "items": [
              "버튼은 화면당 2~3개",
              "글씨 24~36sp, 고대비",
              "문서가 도착하면 앱이 먼저 말을 건다",
              "문서·음성 모두 폰 밖으로 나가지 않는다"
            ]
          },
          {
            "t": "h",
            "text": "2. 화면 흐름"
          },
          {
            "t": "table",
            "head": [
              "화면",
              "주요 요소",
              "동작"
            ],
            "rows": [
              [
                "대기",
                "상태 배지 · 최근 문서 1건",
                "문서 감지 시 도착 안내"
              ],
              [
                "도착 안내",
                "“읽어드릴까요?” · 예/아니오",
                "예 → 낭독 화면"
              ],
              [
                "낭독",
                "큰 글씨 본문 · 재생/멈춤 · 속도",
                "문단 단위 TTS 재생"
              ]
            ]
          },
          {
            "t": "p",
            "text": "권한: 모든 파일 접근, 알림·전체화면 안내, 배터리 최적화 제외의 3종만 요청한다."
          }
        ]
      }
    }
  },
  {
    "id": "S17",
    "code": "A-17",
    "type": "gdoc",
    "stage": "learning",
    "title": "관계를 디자인하라 — 2장 집필 노트 (Google Docs)",
    "summary": "공저 집필 중 실시간으로 쌓는 메모. 사례 수집, 문장 후보, 편집자 피드백을 한 문서에서 관리.",
    "source": "docs.google.com · Google Docs",
    "date": "2026.12.07",
    "tags": [
      "집필",
      "메모",
      "공저"
    ],
    "readingMinutes": 12,
    "progress": 65,
    "memoCount": 3,
    "memo": "2장 도입은 사례로 시작 — 편집자 의견 반영. 익명 처리 확인 메일 11/28 회신 완료.",
    "links": [],
    "url": null,
    "filePath": null,
    "fileName": "관계를 디자인하라 — 2장 집필 노트",
    "preview": {
      "gdoc": {
        "name": "관계를 디자인하라 — 2장 집필 노트",
        "owner": "대경 · 공유 2명",
        "updated": "2026.12.07 23:40",
        "blocks": [
          {
            "t": "h",
            "text": "2장 핵심 주장 후보"
          },
          {
            "t": "p",
            "text": "“면접은 평가가 아니라 대화의 설계다.” 이 문장을 장 도입에 둘지, 소제목으로 뺄지 고민 중. 편집자 의견은 “도입은 사례부터”."
          },
          {
            "t": "hl",
            "text": "사례 A — 광주대 최종면접 컨설팅: 첫 질문을 바꿨더니 답변 길이가 2배가 된 학생 사례."
          },
          {
            "t": "h",
            "text": "문장 후보"
          },
          {
            "t": "ul",
            "items": [
              "첫 문장은 정보가 아니라 초대다.",
              "좋은 질문은 상대의 경험을 꺼내고, 좋은 침묵은 생각을 정리하게 한다.",
              "면접관의 메모는 답이 아니라 “확인하고 싶은 것”의 목록이다."
            ]
          },
          {
            "t": "p",
            "text": "교정 메모: 2-1 사례의 회사명은 익명 처리. 인터뷰 동의 메일 11/28 회신 완료."
          }
        ]
      }
    }
  },
  {
    "id": "S18",
    "code": "A-18",
    "type": "gdoc",
    "stage": "archive",
    "title": "2027 강의 포트폴리오·사업 기획안 (Google Docs)",
    "summary": "내년 강의 라인업과 패키지 구성을 정리할 초안 문서. 아직 열어 보지 않은 상태.",
    "source": "docs.google.com · Google Docs",
    "date": "2026.12.09",
    "tags": [
      "사업기획",
      "포트폴리오"
    ],
    "readingMinutes": 10,
    "progress": null,
    "memoCount": 0,
    "memo": "",
    "links": [],
    "url": null,
    "filePath": null,
    "fileName": "2027 강의 포트폴리오·사업 기획안",
    "preview": {
      "gdoc": {
        "name": "2027 강의 포트폴리오·사업 기획안",
        "owner": "대경 · 비공개",
        "updated": "2026.12.09 08:15",
        "blocks": [
          {
            "t": "h",
            "text": "2027 라인업 (초안)"
          },
          {
            "t": "p",
            "text": "① 생성형 AI 실무 활용 (기업 맞춤 3·6·12시간) ② AI 에이전트와 업무 자동화 ③ HTML로 만드는 발표·콘텐츠 ④ 대학 취업 면접 컨설팅 ⑤ HRFLIX 콘텐츠 시리즈."
          },
          {
            "t": "h",
            "text": "패키지 아이디어"
          },
          {
            "t": "ul",
            "items": [
              "진단 워크숍 + 본 과정 + 결과물 검토 3단 패키지",
              "강의 후 30일 하이브리드 팔로업 (자료 아카이브 제공)",
              "강사용 교안 템플릿 라이선스"
            ]
          },
          {
            "t": "p",
            "text": "작성 예정: 12월 마지막 주. 위 라인업은 임시 메모."
          }
        ]
      }
    }
  },
  {
    "id": "R-01",
    "code": "R-01",
    "type": "artifact",
    "stage": "built",
    "title": "소리로 읽어주는 한글 — 어르신용 낭독 앱",
    "summary": "카카오톡으로 온 한글 문서를 감지해 묻고, 한국어 음성으로 소리 내어 읽어 주는 안드로이드 앱. 파싱·음성 모두 온디바이스.",
    "source": "GitHub @Drayeden · APK v1.0",
    "date": "2026.12.13",
    "tags": [
      "Android",
      "TTS",
      "접근성"
    ],
    "readingMinutes": 0,
    "progress": null,
    "memoCount": 4,
    "memo": "실기기 테스트 2회 — 큰 글씨·속도 조절 만족. 카톡 파일 감지 권한 흐름만 한 번 더 다듬기.",
    "links": [
      "S12",
      "S16"
    ],
    "url": null,
    "filePath": null,
    "fileName": null,
    "preview": {
      "art": {
        "variant": "reader",
        "category": "ANDROID APP · APK",
        "status": "v1.0 배포",
        "desc": "스마트폰이 익숙하지 않은 어르신을 위해 만들었습니다. 버튼은 화면당 2~3개, 글씨는 24~36sp. 카카오톡으로 한글 파일(.hwp/.hwpx)이 오면 “새 글이 도착했어요. 읽어드릴까요?”라고 먼저 묻고, 문단 단위로 또박또박 읽어 줍니다. 문서는 폰 밖으로 나가지 않습니다.",
        "points": [
          "문단 단위 낭독 + 속도 조절(0.8x~1.3x)",
          "모든 파일 접근·알림·배터리 최적화 3종 권한만 요청",
          "로고 5연타(또는 3초 길게)로 보호자 설정 진입"
        ],
        "metrics": [
          [
            "APK",
            "약 15 MB"
          ],
          [
            "최소 버전",
            "Android 8.0+"
          ],
          [
            "화면 버튼",
            "2~3개"
          ],
          [
            "실기기 테스트",
            "2회"
          ]
        ],
        "stack": [
          "Kotlin",
          "온디바이스 TTS",
          "HWP/HWPX 파서"
        ],
        "links": [
          {
            "label": "GitHub 저장소"
          },
          {
            "label": "APK 받기"
          },
          {
            "label": "설치 가이드"
          }
        ]
      }
    }
  },
  {
    "id": "R-02",
    "code": "R-02",
    "type": "artifact",
    "stage": "built",
    "title": "나만의 HTML 템플릿 갤러리 — 페이퍼로지급 5종",
    "summary": "완전 자기완결 HTML 템플릿 5종(3D 축 회전, 다이내믹 앵글 등)을 모은 개인 갤러리. 편집 계약·데이터 블록·HUD 문법 적용.",
    "source": "로컬 · my-template-gallery.html",
    "date": "2026.12.05",
    "tags": [
      "HTML",
      "템플릿",
      "디자인"
    ],
    "readingMinutes": 0,
    "progress": null,
    "memoCount": 5,
    "memo": "01번 3D 축 회전이 가장 반응 좋음. 05번은 장면 전환을 scroll() 타임라인으로 교체 예정.",
    "links": [
      "S05",
      "S07",
      "S09"
    ],
    "url": null,
    "filePath": null,
    "fileName": null,
    "preview": {
      "art": {
        "variant": "gallery",
        "category": "WEB GALLERY · HTML",
        "status": "5종 완성",
        "desc": "페이퍼로지의 HTML 템플릿 3종을 뜯어보고 뽑아낸 규칙 — 완전 자기완결, 편집 계약, 데이터 블록, HUD 4코너 문법 — 을 그대로 적용해 만든 5종 템플릿 갤러리입니다. 브라우저 하나로 열리고, 데이터 블록만 고치면 내용이 바뀝니다.",
        "points": [
          "01 축 회전 3D · 02 다이내믹 앵글 · 03–05 편집·모션 템플릿",
          "외부 CDN 없이 폰트 서브셋 base64 내장",
          "프롬프트 파일로 재가공 계약 명시"
        ],
        "metrics": [
          [
            "템플릿",
            "5종"
          ],
          [
            "외부 요청",
            "0건"
          ],
          [
            "최대 파일",
            "1.3 MB"
          ],
          [
            "폰트",
            "서브셋 내장"
          ]
        ],
        "stack": [
          "HTML/CSS/JS",
          "단일 파일",
          "WOFF2 서브셋"
        ],
        "links": [
          {
            "label": "갤러리 열기"
          },
          {
            "label": "제작 노트"
          },
          {
            "label": "템플릿 01"
          }
        ]
      }
    }
  },
  {
    "id": "R-03",
    "code": "R-03",
    "type": "artifact",
    "stage": "built",
    "title": "Lecture Design System v1.2 — 슬라이드·영상 디자인 시스템 6종",
    "summary": "A·D·E·G·H·I 6종(보류 B·C) 슬라이드·영상용 디자인 시스템. 토큰·타이포·그리드·컴포넌트·12장 시안을 담은 단독 HTML.",
    "source": "lecture-design-systems.html · 2.5 MB",
    "date": "2026.12.05",
    "tags": [
      "디자인시스템",
      "슬라이드",
      "강의"
    ],
    "readingMinutes": 0,
    "progress": null,
    "memoCount": 3,
    "memo": "D(Architectural Noir)는 마스터클래스, G(Editorial Magazine)는 아트북 워크숍에 매칭. F는 제외.",
    "links": [
      "S14",
      "S11"
    ],
    "url": null,
    "filePath": null,
    "fileName": null,
    "preview": {
      "art": {
        "variant": "deck",
        "category": "DESIGN SYSTEM · DOC",
        "status": "v1.2",
        "desc": "강의 슬라이드와 강의 영상에 공통으로 쓰는 디자인 시스템. Obsidian Editorial(A), Architectural Noir(D), Luminous Glass(E), Editorial Magazine(G), Iridescent Prism(H), Sunlit Gallery(I) 여섯 스타일을 토큰 표·타이포·그리드·실제 시안과 함께 정리했습니다.",
        "points": [
          "스타일별 컬러·타이포 토큰과 CSS 스니펫",
          "1920×1080 시안 12장 → 4K PNG 렌더",
          "강의 교안·영상 제작에 공용 적용"
        ],
        "metrics": [
          [
            "스타일",
            "6종 채택"
          ],
          [
            "시안",
            "12장"
          ],
          [
            "문서",
            "2.5 MB 단독"
          ],
          [
            "렌더",
            "4K PNG"
          ]
        ],
        "stack": [
          "HTML/CSS",
          "Pretendard",
          "Noto Serif KR"
        ],
        "links": [
          {
            "label": "디자인 시스템 문서"
          },
          {
            "label": "대표 프레임 PNG"
          },
          {
            "label": "슬라이드 HTML"
          }
        ]
      }
    }
  },
  {
    "id": "R-04",
    "code": "R-04",
    "type": "artifact",
    "stage": "built",
    "title": "villa-manager — 로체샤르빌 관리비 대조 웹앱",
    "summary": "12개 호실의 관리비 부과·입금 내역을 복호화해 대조하는 관리실 웹앱. 호실별 미납 현황과 월별 산정을 한 화면에서 확인.",
    "source": "work/roche-villa-manager · 내부 운영",
    "date": "2026.12.13",
    "tags": [
      "웹앱",
      "관리비",
      "자동화"
    ],
    "readingMinutes": 0,
    "progress": null,
    "memoCount": 2,
    "memo": "입금자명 불일치 건 별도 표시 — 101호 확인 필요.",
    "links": [
      "S13"
    ],
    "url": null,
    "filePath": null,
    "fileName": null,
    "preview": {
      "art": {
        "variant": "villa",
        "category": "WEB APP · INTERNAL TOOL",
        "status": "운영 중",
        "desc": "매달 반복되는 관리비 대조를 앱으로 옮겼습니다. 부호화된 장부 파일을 앱 안에서만 복호화해 호실별 부과·입금을 맞춰 보고, 미납·입금자명 불일치를 표시합니다.",
        "points": [
          "입금자명과 호실이 다르면 별도 대조 표시",
          "월별 산정 결과를 문서로 인쇄",
          "장부 원본은 백업 후에만 갱신"
        ],
        "metrics": [
          [
            "호실",
            "12개"
          ],
          [
            "대조 항목",
            "부과·입금·미납"
          ],
          [
            "입금 반영",
            "자동 대조"
          ],
          [
            "접근",
            "관리자 로그인"
          ]
        ],
        "stack": [
          "Python 웹앱",
          "SQLite 장부",
          "복호화 파이프라인"
        ],
        "links": [
          {
            "label": "앱 저장소"
          },
          {
            "label": "운영 노트"
          },
          {
            "label": "요금 기준표"
          }
        ]
      }
    }
  },
  {
    "id": "R-05",
    "code": "R-05",
    "type": "artifact",
    "stage": "built",
    "title": "HTML 모션그래픽 쇼츠 스타터 키트",
    "summary": "HTML/CSS/JS 애니메이션을 프레임으로 렌더해 4:5·9:16 쇼츠로 묶는 파이프라인과 템플릿. BGM 믹스·내레이션까지 스크립트로.",
    "source": "work/shorts/kit · 파이프라인",
    "date": "2026.12.11",
    "tags": [
      "쇼츠",
      "모션그래픽",
      "파이프라인"
    ],
    "readingMinutes": 0,
    "progress": null,
    "memoCount": 3,
    "memo": "렌더 시간 편당 25분 → 15분으로 줄이는 게 다음 과제.",
    "links": [
      "S01",
      "S09"
    ],
    "url": null,
    "filePath": null,
    "fileName": null,
    "preview": {
      "art": {
        "variant": "shorts",
        "category": "PRODUCTION KIT · PIPELINE",
        "status": "쇼츠 5편 제작",
        "desc": "장면(composition.html)과 데이터(template)를 나눠 두고, 렌더 스크립트가 프레임을 뽑아 ffmpeg로 영상으로 묶습니다. 모션 그래픽·타이포 쇼츠를 매주 같은 형식으로 찍어낼 수 있습니다.",
        "points": [
          "장면마다 “한 번의 사건” — 전환·강조 규칙",
          "오디오 믹스(BGM+내레이션) 자동화",
          "QA 스크립트로 프레임 누락 검사"
        ],
        "metrics": [
          [
            "비율",
            "4:5 · 9:16"
          ],
          [
            "렌더",
            "headless Chromium"
          ],
          [
            "편당 제작",
            "약 25분"
          ],
          [
            "사운드",
            "BGM·내레이션 믹스"
          ]
        ],
        "stack": [
          "HTML 모션",
          "렌더 스크립트",
          "ffmpeg"
        ],
        "links": [
          {
            "label": "스타터 키트"
          },
          {
            "label": "제작 가이드"
          },
          {
            "label": "완성 쇼츠 5편"
          }
        ]
      }
    }
  },
  {
    "id": "R-06",
    "code": "R-06",
    "type": "artifact",
    "stage": "built",
    "title": "claude-skill-lab — 강의용 Claude 스킬 템플릿 3종",
    "summary": "Motionsites-AI/claude-skill 저장소를 분석해 강의 실습용으로 다듬은 Claude 스킬 템플릿. SKILL.md·예제·검증 체크리스트 포함.",
    "source": "GitHub @Drayeden · 실습 키트",
    "date": "2026.12.12",
    "tags": [
      "Claude",
      "스킬",
      "강의실습"
    ],
    "readingMinutes": 0,
    "progress": null,
    "memoCount": 3,
    "memo": "description 트리거 문장이 핵심. 45분 실습 기준 프롬프트 3단계로 정리.",
    "links": [
      "S01",
      "S06",
      "S03"
    ],
    "url": null,
    "filePath": null,
    "fileName": null,
    "preview": {
      "art": {
        "variant": "skill",
        "category": "GITHUB · TEACHING KIT",
        "status": "템플릿 3종",
        "desc": "claude-skill 저장소의 구조 — 트리거 문장, 편집 계약, 검증 체크리스트 — 를 강의 실습에 맞게 3종 스킬로 정리했습니다. 수강생이 자기 업무 폴더에 SKILL.md 하나를 넣고 끝까지 결과물을 내도록 설계했습니다.",
        "points": [
          "스킬 ① 문서 요약 보고서 ② 슬라이드 초안 ③ 모션 타이틀",
          "description에 트리거 문장을 명시하는 공식 유지",
          "45분 실습 기준의 단계별 프롬프트 포함"
        ],
        "metrics": [
          [
            "스킬",
            "3종"
          ],
          [
            "구성",
            "SKILL.md·예제·체크리스트"
          ],
          [
            "실습 시간",
            "45분"
          ],
          [
            "대상",
            "생성형 AI 실무 강의"
          ]
        ],
        "stack": [
          "SKILL.md",
          "Claude Code",
          "HTML 모션"
        ],
        "links": [
          {
            "label": "GitHub 저장소"
          },
          {
            "label": "실습 노트"
          },
          {
            "label": "데모 영상"
          }
        ]
      }
    }
  }
];
