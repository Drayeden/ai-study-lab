'use client';

import { I } from './icons';
import { ThumbInner } from './previews';
import { TYPE_LABEL } from '@/lib/labels';
import type { StudyEntry } from '@/lib/types';

export function Gallery({ entries, onOpen, onToDashboard }: { entries: StudyEntry[]; onOpen: (id: string) => void; onToDashboard: () => void }) {
  const arts = entries.filter((e) => e.type === 'artifact');
  const linkedSet = new Set<string>();
  arts.forEach((a) => a.links.forEach((id) => linkedSet.add(id)));
  const pairs = arts.reduce((s, a) => s + a.links.length, 0);
  const sources = entries.filter((e) => e.type !== 'artifact');
  const unlinked = sources.length - linkedSet.size;

  return (
    <section className="view active" id="view-gallery">
      <div className="wrap">
        <div className="view-head">
          <div>
            <div className="eyebrow">OUTCOMES — WHAT BECAME OF IT</div>
            <h1 className="display">만들어본 결과물</h1>
            <p className="lead">어떤 자료를 읽고 무엇을 만들었는지 — 원자료와 산출물을 한눈에 잇는 갤러리.</p>
          </div>
          <div className="head-actions">
            <span className="pill">
              <i />
              {arts.length} OUTCOMES · {linkedSet.size} SOURCES LINKED
            </span>
          </div>
        </div>

        <div className="gal-summary">
          <div className="gs-item">
            <span>OUTCOMES · 결과물</span>
            <b>
              {arts.length}
              <small>건</small>
            </b>
            <em>만들어본 결과물</em>
          </div>
          <div className="gs-item">
            <span>SOURCES LINKED</span>
            <b>
              {linkedSet.size}
              <small>건</small>
            </b>
            <em>결과물로 이어진 원자료</em>
          </div>
          <div className="gs-item">
            <span>LINK PAIRS · 연결</span>
            <b>
              {pairs}
              <small>쌍</small>
            </b>
            <em>원자료 ↔ 결과물 다대다</em>
          </div>
          <div className="gs-item">
            <span>STILL UNLINKED</span>
            <b>
              {Math.max(0, unlinked)}
              <small>건</small>
            </b>
            <em>아직 결과물이 없는 자료</em>
          </div>
        </div>

        <div className="gal-list">
          {arts.map((a, idx) => {
            const links = a.links.map((id) => entries.find((e) => e.id === id)).filter((x): x is StudyEntry => Boolean(x));
            const art = a.preview?.art;
            return (
              <article className="art-row" key={a.id}>
                <div className="art-index">{String(idx + 1).padStart(2, '0')}</div>
                <button className="art-thumb" type="button" aria-label={`${a.title} 미리보기`} onClick={() => onOpen(a.id)}>
                  <div className={`thumb t-${art?.variant ?? 'deck'}`}>
                    <ThumbInner variant={art?.variant ?? 'deck'} />
                  </div>
                </button>
                <div className="art-info">
                  <div className="art-meta">
                    <span>{art?.category ?? '만든 결과물'}</span>
                    <span>·</span>
                    <span>{a.date}</span>
                    <span>·</span>
                    <span className="art-status">{art?.status ?? '저장됨'}</span>
                  </div>
                  <h3
                    className="art-title"
                    role="button"
                    tabIndex={0}
                    onClick={() => onOpen(a.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onOpen(a.id);
                      }
                    }}
                  >
                    {a.title}
                  </h3>
                  <p className="art-desc">{a.summary}</p>
                  <div className="art-src">
                    <span className="src-label">읽은 자료</span>
                    {links.map((s) => (
                      <button className={`src-chip t-${s.type}`} key={s.id} type="button" title={s.title} onClick={() => onOpen(s.id)}>
                        <i />
                        <span>{s.title}</span>
                      </button>
                    ))}
                    {links.length === 0 ? <span className="src-chip empty">아직 연결된 원자료 없음</span> : null}
                  </div>
                  <div className="art-foot">
                    <div className="art-stack">
                      {(art?.stack ?? a.tags).map((s, i) => (
                        <span className="mono-tag" key={i}>
                          {s}
                        </span>
                      ))}
                    </div>
                    <button className="link-btn" type="button" onClick={() => onOpen(a.id)}>
                      열어보기 {I.arrow}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="gal-more">
          <p>
            <b>아직 결과물로 이어지지 않은 원자료 {Math.max(0, unlinked)}건</b> — 읽는 중이거나 수집만 해 둔 자료가 더 있습니다.
          </p>
          <button className="btn btn-ghost btn-sm" type="button" onClick={onToDashboard}>
            대시보드에서 이어 읽기 →
          </button>
        </div>
        <p className="board-note">원자료 유형: {Array.from(new Set(sources.map((s) => TYPE_LABEL[s.type]))).join(' · ')}</p>
      </div>
    </section>
  );
}
