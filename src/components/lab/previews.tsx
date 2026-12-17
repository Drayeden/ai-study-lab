'use client';

import { useEffect, useMemo, useState } from 'react';
import { I } from './icons';
import { TYPE_GLYPH, TYPE_LABEL, fmtNum, toGooglePreviewUrl } from '@/lib/labels';
import type { ArtPreview, DocBlock, DocxPreview, GdocPreview, PdfPreview, SnsPreview, StudyEntry, WebPreview } from '@/lib/types';

/* ------------------------------------------------------------------ 공통 */

/** `백틱` 코드 표기를 살린 문단 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('`') && p.endsWith('`') && p.length > 2 ? <code key={i}>{p.slice(1, -1)}</code> : <span key={i}>{p}</span>,
      )}
    </>
  );
}

export function DocBlocks({ blocks }: { blocks: DocBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'h':
            return (
              <div className="docx-h" key={i}>
                {b.text}
              </div>
            );
          case 'p':
            return (
              <p className="docx-p" key={i}>
                <RichText text={b.text} />
              </p>
            );
          case 'hl':
            return (
              <span className="gdoc-hl" key={i}>
                <RichText text={b.text} />
              </span>
            );
          case 'ul':
            return (
              <ul className="docx-ul" key={i}>
                {b.items.map((x, j) => (
                  <li key={j}>
                    <RichText text={x} />
                  </li>
                ))}
              </ul>
            );
          case 'quote':
            return (
              <div className="docx-quote" key={i}>
                <RichText text={b.text} />
              </div>
            );
          case 'table':
            return (
              <table className="docx-table" key={i}>
                <thead>
                  <tr>
                    {b.head.map((h, j) => (
                      <th key={j}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((r, j) => (
                    <tr key={j}>
                      {r.map((c, k) => (
                        <td key={k}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            );
          default:
            return null;
        }
      })}
    </>
  );
}

/* ------------------------------------------------------------------ 썸네일 */

export function ThumbInner({ variant }: { variant: string }) {
  switch (variant) {
    case 'reader':
      return (
        <>
          <div className="ph">
            <div className="ph-notch" />
            <div className="ph-screen">
              <div className="ph-badge">● 새 글이 도착했어요</div>
              <div className="ph-text">
                사랑은
                <br />
                오래 참고
              </div>
              <div className="ph-wave">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="ph-btn">▶ 읽어드릴까요?</div>
            </div>
          </div>
          <span className="t-float t-f1">24–36sp</span>
          <span className="t-float t-f2">온디바이스</span>
        </>
      );
    case 'gallery':
      return (
        <>
          <div className="tp tp1">
            <span>01</span>
            <b>
              AXIS
              <br />
              TURN
            </b>
            <i>3D · X/Y</i>
          </div>
          <div className="tp tp2">
            <span>02</span>
            <b>
              DYNAMIC
              <br />
              ANGLE
            </b>
            <i>VIEW</i>
          </div>
          <div className="tp tp3">
            <span>03</span>
            <b>
              NOIR
              <br />
              FILM
            </b>
            <i>EDITORIAL</i>
          </div>
        </>
      );
    case 'deck':
      return (
        <>
          <div className="ds ds-a">A</div>
          <div className="ds ds-d">D</div>
          <div className="ds ds-e">E</div>
          <div className="ds ds-g">G</div>
          <div className="ds ds-h">H</div>
          <div className="ds ds-i">I</div>
        </>
      );
    case 'villa':
      return (
        <div className="tv-win">
          <div className="tv-bar">
            <i />
            <i />
            <i />
            <span>villa-manager · 2026.12</span>
          </div>
          <div className="tv-rows">
            <div className="tv-row">
              <b>101</b>
              <span>520,000</span>
              <em className="ok">입금</em>
            </div>
            <div className="tv-row">
              <b>102</b>
              <span>520,000</span>
              <em className="wait">확인</em>
            </div>
            <div className="tv-row">
              <b>201</b>
              <span>490,000</span>
              <em className="ok">입금</em>
            </div>
            <div className="tv-row">
              <b>305</b>
              <span>520,000</span>
              <em className="no">미납</em>
            </div>
          </div>
        </div>
      );
    case 'shorts':
      return (
        <>
          <div className="ts-phone">
            <div className="ts-canvas">
              <span className="ts-n">4</span>
              <b>AI AGENTS</b>
              <i>4:5 · 00:32</i>
            </div>
          </div>
          <div className="ts-track">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </>
      );
    case 'skill':
      return (
        <div className="tk-win">
          <div className="tk-bar">
            <span>claude-skill-lab</span>
            <em>SKILL.md</em>
          </div>
          <div className="tk-code">
            <div>
              <span className="m">---</span>
            </div>
            <div>
              <span className="k">name:</span> motion-title
            </div>
            <div>
              <span className="k">description:</span> 영상 타이틀을 만들어…
            </div>
            <div>
              <span className="m">---</span>
            </div>
            <div>
              <span className="p">$</span> claude “30초 인트로 만들어 줘”
            </div>
            <div className="tk-out">▸ 렌더 중… 24fps · 00:30 ✓</div>
          </div>
        </div>
      );
    default:
      return null;
  }
}

export function MiniThumb({ entry }: { entry: StudyEntry }) {
  if (entry.type === 'artifact') {
    return (
      <div className="mini-thumb">
        <div className={`thumb t-${entry.preview?.art?.variant ?? 'deck'}`}>
          <ThumbInner variant={entry.preview?.art?.variant ?? 'deck'} />
        </div>
      </div>
    );
  }
  return (
    <div className="mini-thumb">
      <div className={`type-tile t-${entry.type}`}>
        {TYPE_GLYPH[entry.type]}
        <small>{TYPE_LABEL[entry.type]}</small>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ PDF */

function Figure({ figure }: { figure: NonNullable<PdfPreview['pages'][number]['figure']> }) {
  if (figure.type === 'table') {
    return (
      <div className="pdf-fig">
        <table className="fig-table">
          <thead>
            <tr>
              {(figure.head ?? []).map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(figure.rows ?? []).map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  const data = figure.data ?? [];
  const max = Math.max(...data.map((d) => d[1]));
  return (
    <div className="pdf-fig">
      <div className="fig-title">{figure.title ?? ''}</div>
      <div className="fig-bars">
        {data.map((d, i) => (
          <div className="fig-row" key={i}>
            <span>{d[0]}</span>
            <div className="fig-track">
              <i style={{ width: `${Math.round((d[1] / max) * 100)}%` }} />
            </div>
            <b>{d[1]}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

function PdfPage({ preview, index }: { preview: PdfPreview; index: number }) {
  const pg = preview.pages[index];
  const pad = (x: number) => String(x).padStart(2, '0');
  return (
    <div className="pdf-paper">
      <div className="pdf-kicker">
        <span>{pg.kicker}</span>
        <span>
          {pad(index + 1)} / {pad(preview.pages.length)}
        </span>
      </div>
      <h4>{pg.heading}</h4>
      <div className="pdf-byline">{pg.byline}</div>
      <div className="pdf-cols">
        <div>
          {pg.paras.map((p, i) => (
            <p key={i}>
              <RichText text={p} />
            </p>
          ))}
        </div>
        {pg.figure ? <Figure figure={pg.figure} /> : null}
      </div>
      {pg.bullets ? (
        <ul className="pdf-bullets">
          {pg.bullets.map((b, i) => (
            <li key={i}>
              <RichText text={b} />
            </li>
          ))}
        </ul>
      ) : null}
      <div className="pdf-foot">
        <span>AI STUDY ARCHIVE · 요약 보관본</span>
        <span>p.{index + 1}</span>
      </div>
    </div>
  );
}

export function PdfPreviewView({ entry, fileUrl }: { entry: StudyEntry; fileUrl?: string | null }) {
  const preview = entry.preview?.pdf;
  const [page, setPage] = useState(0);

  // 실제 업로드 파일이 있으면 브라우저 내장 PDF 뷰어(Signed URL)를 그대로 씁니다.
  if (fileUrl) {
    return (
      <div className="pv pv-pdf">
        <div className="pdf-bar">
          <div className="pdf-file">
            {I.doc}
            <b>{entry.fileName || preview?.name || 'document.pdf'}</b>
            <span>{preview?.size ?? 'Supabase Storage'}</span>
          </div>
          <div className="pdf-ctrl">
            <a className="pbtn" href={fileUrl} target="_blank" rel="noopener noreferrer" aria-label="새 창에서 PDF 열기">
              ↗
            </a>
          </div>
        </div>
        <iframe className="pdf-native" src={fileUrl} title={`${entry.title} PDF`} />
        <div className="pv-note">브라우저 내장 PDF 뷰어 · Supabase Storage 비공개 버킷의 Signed URL(1시간)</div>
      </div>
    );
  }

  if (!preview) {
    return <EmptyPreview text="PDF 미리보기 데이터가 없습니다. 파일을 업로드하면 여기에서 바로 열립니다." />;
  }

  const n = preview.pages.length;
  const move = (delta: number) => setPage((p) => (p + delta + n) % n);

  return (
    <div className="pv pv-pdf">
      <div className="pdf-bar">
        <div className="pdf-file">
          {I.doc}
          <b>{preview.name}</b>
          <span>{preview.size}</span>
        </div>
        <div className="pdf-ctrl">
          <button className="pbtn" type="button" onClick={() => move(-1)} aria-label="이전 페이지">
            ‹
          </button>
          <span>
            {page + 1} / {n}
          </span>
          <button className="pbtn" type="button" onClick={() => move(1)} aria-label="다음 페이지">
            ›
          </button>
        </div>
      </div>
      <div className="pdf-stage">
        <PdfPage preview={preview} index={page} />
      </div>
      <div className="pv-note">요약 보관본 렌더 · 업로드 원본은 Supabase Storage 비공개 버킷에 보존</div>
    </div>
  );
}

/* ------------------------------------------------------------------ DOCX */

export function DocxPreviewView({ entry, fileUrl }: { entry: StudyEntry; fileUrl?: string | null }) {
  const preview: DocxPreview | undefined = entry.preview?.docx;
  const [html, setHtml] = useState<string | null>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'error'>(fileUrl ? 'loading' : 'idle');

  useEffect(() => {
    if (!fileUrl) return;
    let alive = true;
    (async () => {
      try {
        const mammoth = await import('mammoth');
        const res = await fetch(fileUrl);
        if (!res.ok) throw new Error(`파일을 불러오지 못했습니다 (${res.status})`);
        const buffer = await res.arrayBuffer();
        const out = await mammoth.convertToHtml({ arrayBuffer: buffer });
        if (alive) {
          setHtml(out.value);
          setState('idle');
        }
      } catch {
        if (alive) setState('error');
      }
    })();
    return () => {
      alive = false;
    };
  }, [fileUrl]);

  if (fileUrl) {
    return (
      <div className="pv pv-docx">
        <div className="docx-bar">
          <span className="docx-ico">W</span>
          <b>{entry.fileName || preview?.name || 'document.docx'}</b>
          <span className="docx-meta">{preview?.meta ?? 'Supabase Storage'}</span>
        </div>
        <div className="docx-sheet">
          <div className="docx-tag">DOCX → HTML · mammoth.js</div>
          {state === 'loading' ? <p className="pv-loading">문서를 변환하는 중…</p> : null}
          {state === 'error' ? <p className="pv-loading">변환에 실패했습니다. 원본 파일을 확인해 주세요.</p> : null}
          {html ? <div className="docx-html" dangerouslySetInnerHTML={{ __html: html }} /> : null}
        </div>
        <div className="pv-note">mammoth.js 변환 미리보기 · 원본 .docx는 Storage에 보존</div>
      </div>
    );
  }

  if (!preview) return <EmptyPreview text="DOCX 미리보기 데이터가 없습니다. 파일을 업로드하면 mammoth.js로 변환해 보여 줍니다." />;

  return (
    <div className="pv pv-docx">
      <div className="docx-bar">
        <span className="docx-ico">W</span>
        <b>{preview.name}</b>
        <span className="docx-meta">{preview.meta}</span>
      </div>
      <div className="docx-sheet">
        <div className="docx-tag">DOCX → HTML · mammoth.js</div>
        <h4>{preview.title}</h4>
        <div className="docx-sub">{preview.sub}</div>
        <DocBlocks blocks={preview.blocks} />
      </div>
      <div className="pv-note">mammoth.js 변환 미리보기 · 제목·표·목록 서식 유지 · 원본 .docx는 Storage에 보존</div>
    </div>
  );
}

/* ------------------------------------------------------------------ Google Docs */

export function GdocPreviewView({ entry }: { entry: StudyEntry }) {
  const preview: GdocPreview | undefined = entry.preview?.gdoc;
  const embed = toGooglePreviewUrl(entry.url);
  const blocks = useMemo(() => preview?.blocks ?? [], [preview]);

  return (
    <div className="pv pv-gdoc">
      <div className="gdoc-bar">
        <span className="gdoc-ico">{I.docSm}</span>
        <div className="gdoc-title">
          <b>{preview?.name || entry.fileName || entry.title}</b>
          <span>{preview ? `${preview.owner} · ${preview.updated}` : '공유 링크 문서'}</span>
        </div>
        <span className="gdoc-menu">파일 · 수정 · 보기 · 삽입</span>
      </div>
      {embed ? (
        <>
          <iframe className="gdoc-frame" src={embed} title={`${entry.title} Google Docs 미리보기`} />
          <div className="pv-note">docs.google.com/…/preview iframe 임베드 · 편집은 Google Docs에서</div>
        </>
      ) : (
        <>
          <div className="gdoc-sheet">
            <DocBlocks blocks={blocks} />
            <span className="gdoc-cursor" />
          </div>
          <div className="pv-note">저장된 본문 스냅샷 · 원본 문서 URL을 등록하면 /preview 임베드로 전환됩니다</div>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ SNS */

export function SnsPreviewView({ entry }: { entry: StudyEntry }) {
  const s: SnsPreview | undefined = entry.preview?.sns;
  if (!s) return <EmptyPreview text="SNS 스냅샷이 아직 없습니다. 포스트 URL을 적재하면 본문·링크 카드가 보관됩니다." />;
  return (
    <div className="pv pv-sns">
      <div className="x-card">
        <div className="x-top">
          <div className="x-av" style={{ ['--av' as string]: s.av }}>
            {s.name[0]}
          </div>
          <div className="x-who">
            <div className="x-name">
              {s.name} {s.verified ? I.verified : null}
            </div>
            <div className="x-handle">{s.handle}</div>
          </div>
          <div className="x-mark">{I.x}</div>
        </div>
        <div className="x-text">
          {s.text.map((p, i) => (
            <p key={i}>
              <RichText text={p} />
            </p>
          ))}
        </div>
        {s.quote ? (
          <div className="x-quote">
            <div className="xq-kicker">LINK CARD</div>
            <div className="xq-title">{s.quote.title}</div>
            <div className="xq-desc">{s.quote.desc}</div>
            <div className="xq-meta">{s.quote.meta}</div>
          </div>
        ) : null}
        <div className="x-time">
          {s.time} · 조회 {s.stats.views}
        </div>
        <div className="x-actions">
          <span className="xa">
            {I.reply}
            {fmtNum(s.stats.replies)}
          </span>
          <span className="xa">
            {I.repost}
            {fmtNum(s.stats.reposts)}
          </span>
          <span className="xa">
            {I.heart}
            {fmtNum(s.stats.likes)}
          </span>
          <span className="xa">{I.bookmark}</span>
          <span className="xa">{I.share}</span>
        </div>
      </div>
      <div className="pv-note">X 포스트 스냅샷 · 본문 + 링크 카드 메타 보관 · 원문이 삭제돼도 열람 가능</div>
    </div>
  );
}

/* ------------------------------------------------------------------ 웹 */

export function WebPreviewView({ entry }: { entry: StudyEntry }) {
  const w: WebPreview | undefined = entry.preview?.web;
  if (!w) return <EmptyPreview text="본문 스냅샷이 아직 없습니다. 링크를 적재하면 리더 뷰로 보관됩니다." />;
  return (
    <div className="pv pv-web">
      <div className="web-bar">
        <span className="web-dot" />
        <span className="web-url">{w.url}</span>
        <span className="web-mode">READER MODE</span>
      </div>
      <div className="web-article">
        <div className="web-kicker">{w.kicker}</div>
        <h4>{w.title}</h4>
        <div className="web-by">
          {w.author} · {w.date} · {w.readMin}분
        </div>
        <div className={`web-hero hero-${w.hero.variant}`}>
          <span>{w.hero.label}</span>
        </div>
        {w.paras.map((p, i) => (
          <p key={i}>
            <RichText text={p} />
          </p>
        ))}
        {w.sub ? (
          <>
            <h5>{w.sub[0]}</h5>
            <div className="web-q">
              <RichText text={w.sub[1]} />
            </div>
          </>
        ) : null}
      </div>
      <div className="pv-note">본문 추출 + OG 이미지 보관 · 원문이 바뀌어도 저장 시점 그대로 열람</div>
    </div>
  );
}

/* ------------------------------------------------------------------ 결과물 */

export function ArtifactPreviewView({ entry }: { entry: StudyEntry }) {
  const a: ArtPreview | undefined = entry.preview?.art;
  if (!a) return <EmptyPreview text="결과물 정보가 아직 없습니다." />;
  return (
    <div className="pv pv-artifact">
      <div className="art-cover">
        <div className={`thumb t-${a.variant}`}>
          <ThumbInner variant={a.variant} />
        </div>
      </div>
      <div className="art-body">
        <div className="art-row1">
          <span className="art-cat">{a.category}</span>
          <span className="art-status">● {a.status}</span>
        </div>
        <h4>{entry.title}</h4>
        <p>
          <RichText text={a.desc} />
        </p>
        <ul className="art-points">
          {a.points.map((p, i) => (
            <li key={i}>
              <RichText text={p} />
            </li>
          ))}
        </ul>
        <div className="art-metrics">
          {a.metrics.map((m, i) => (
            <div key={i}>
              <span>{m[0]}</span>
              <b>{m[1]}</b>
            </div>
          ))}
        </div>
        <div className="art-stack">
          {a.stack.map((s, i) => (
            <span className="mono-tag" key={i}>
              {s}
            </span>
          ))}
        </div>
        <div className="art-links" style={{ marginTop: 12 }}>
          {a.links.map((l, i) =>
            l.href ? (
              <a className={`art-btn ${i ? 'alt' : ''}`} key={i} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label} ↗
              </a>
            ) : (
              <span className={`art-btn ${i ? 'alt' : ''}`} key={i}>
                {l.label}
              </span>
            ),
          )}
        </div>
      </div>
      <div className="pv-note">GitHub 저장소 · 라이브 데모 · 배포 파일로 연결됩니다</div>
    </div>
  );
}

export function EmptyPreview({ text }: { text: string }) {
  return <div className="pv-empty">{text}</div>;
}
