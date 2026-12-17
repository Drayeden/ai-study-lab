'use client';

import { useMemo } from 'react';
import { I } from './icons';
import { Board } from './board';
import { buildHeatmap } from './heatmap';
import { STAGE_LABEL, TYPES, TYPE_LABEL, type TypeFilter } from '@/lib/labels';
import type { Stage, StudyEntry } from '@/lib/types';

export interface DashboardProps {
  entries: StudyEntry[];
  visible: StudyEntry[];
  byId: Map<string, StudyEntry>;
  typeFilter: TypeFilter;
  stageFilter: Stage | 'all';
  query: string;
  todayISO: string;
  onType: (t: TypeFilter) => void;
  onStage: (s: Stage | 'all') => void;
  onQuery: (q: string) => void;
  onReset: () => void;
  onOpen: (id: string) => void;
  onAdd: () => void;
}

export function Dashboard(props: DashboardProps) {
  const { entries, visible, byId, typeFilter, stageFilter, query, todayISO, onType, onStage, onQuery, onReset, onOpen, onAdd } = props;

  const counts = useMemo(() => {
    const learning = entries.filter((e) => e.stage === 'learning').length;
    const done = entries.filter((e) => e.stage === 'done').length;
    const built = entries.filter((e) => e.stage === 'built' || e.type === 'artifact').length;
    const archived = entries.filter((e) => e.stage === 'archive').length;
    const sources = entries.filter((e) => e.type !== 'artifact').length;
    return { total: entries.length, learning, done, built, archived, sources };
  }, [entries]);

  const heat = useMemo(() => buildHeatmap(todayISO), [todayISO]);
  const filtered = typeFilter !== 'all' || stageFilter !== 'all' || query.trim() !== '';
  const todayDate = new Date(`${todayISO}T00:00:00`);
  const eyebrowDate = `${todayISO.replace(/-/g, '.')} ${['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][todayDate.getDay()]}`;

  const pipe: { key: Stage; no: string; name: string; sub: string; count: number }[] = [
    { key: 'archive', no: '01', name: '아카이브', sub: '모아 둔 자료 — 링크 · 파일 · 문서', count: counts.archived },
    { key: 'learning', no: '02', name: '학습 중', sub: '지금 읽고 메모하는 중', count: counts.learning },
    { key: 'built', no: '03', name: '만들어봄', sub: '직접 만들어 본 결과물', count: counts.built },
    { key: 'done', no: '04', name: '완료', sub: '학습을 마친 자료', count: counts.done },
  ];

  return (
    <section className={`view ${'active'}`} id="view-dashboard">
      <div className="wrap">
        <div className="view-head">
          <div>
            <div className="eyebrow">OVERVIEW — {eyebrowDate}</div>
            <h1 className="display">오늘의 학습 보드</h1>
            <p className="lead">읽고 싶은 것을 모아 두고, 앱 안에서 바로 읽고, 메모와 결과물로 쌓는 1인용 AI 학습 아카이브.</p>
          </div>
          <div className="head-actions">
            <button className="btn btn-primary" type="button" onClick={onAdd}>
              ＋ 자료 수집
            </button>
          </div>
        </div>

        {/* KPI */}
        <div className="kpi-band">
          <div className="kpi-cell">
            <div className="kpi-top">
              <span className="kpi-label">아카이빙 · ARCHIVED</span>
              <span className="kpi-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3.5" y="4" width="17" height="4.5" rx="1.2" />
                  <path d="M5 8.5v10A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5v-10M10 12.5h4" />
                </svg>
              </span>
            </div>
            <div className="kpi-num">
              <b>{counts.total}</b>
              <span>건</span>
            </div>
            <div className="kpi-sub">
              모아 둔 자료 전체 · 자료 {counts.sources} + 결과물 {counts.built}
            </div>
          </div>
          <div className="kpi-cell">
            <div className="kpi-top">
              <span className="kpi-label">학습 중 · READING</span>
              <span className="kpi-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 6.5C10.5 5 8 4.3 4 4.5v13c4-.2 6.5.5 8 2 1.5-1.5 4-2.2 8-2v-13c-4-.2-6.5.5-8 2z" />
                  <path d="M12 6.5v13" />
                </svg>
              </span>
            </div>
            <div className="kpi-num">
              <b>{counts.learning}</b>
              <span>건</span>
            </div>
            <div className="kpi-sub">지금 읽고 정리하는 중</div>
          </div>
          <div className="kpi-cell">
            <div className="kpi-top">
              <span className="kpi-label">완료 · COMPLETED</span>
              <span className="kpi-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="8.5" />
                  <path d="m8.3 12.3 2.5 2.5 4.9-5.1" />
                </svg>
              </span>
            </div>
            <div className="kpi-num">
              <b>{counts.done + counts.built}</b>
              <span>건</span>
            </div>
            <div className="kpi-sub">학습 완료 · 결과물 {counts.built}건 포함</div>
          </div>
          <div className="kpi-cell accent">
            <div className="kpi-top">
              <span className="kpi-label">만들어본 결과 · MADE</span>
              <span className="kpi-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3.5c.6 3.8 1.8 5 5.5 5.5-3.7.6-4.9 1.8-5.5 5.5-.6-3.7-1.8-4.9-5.5-5.5 3.7-.5 4.9-1.7 5.5-5.5z" />
                  <path d="M18.5 14.5c.3 1.8.9 2.4 2.5 2.7-1.6.3-2.2.9-2.5 2.6-.3-1.7-.9-2.3-2.5-2.6 1.6-.3 2.2-.9 2.5-2.7z" />
                </svg>
              </span>
            </div>
            <div className="kpi-num">
              <b>{counts.built}</b>
              <span>건</span>
            </div>
            <div className="kpi-sub">직접 만들어 본 것 — 원자료와 연결</div>
          </div>
        </div>

        {/* OVERVIEW GRID */}
        <div className="overview-grid">
          <div className="panel">
            <div className="panel-head">
              <div>
                <div className="panel-kicker">ACTIVITY · 12 WEEKS</div>
                <div className="panel-title">최근 12주 학습 활동</div>
              </div>
              <div className="panel-meta">
                <span>{heat.range}</span>
                <br />
                <b>총 {heat.total}회</b> · 연속 6일
              </div>
            </div>
            <div className="hm">
              <div className="hm-months">
                {heat.months.map((m) => (
                  <span key={m.label + m.col} style={{ gridColumn: m.col + 1 }}>
                    {m.label}
                  </span>
                ))}
              </div>
              <div className="hm-body">
                <div className="hm-days">
                  <span />
                  <span>월</span>
                  <span />
                  <span>수</span>
                  <span />
                  <span>금</span>
                  <span />
                </div>
                <div className="hm-cols">
                  {Array.from({ length: 12 }).map((_, w) => (
                    <div className="hm-col" key={w}>
                      {heat.cells.slice(w * 7, w * 7 + 7).map((c) => (
                        <div
                          key={c.key}
                          className={`hm-cell${c.future ? ' future' : ''}${c.level === 0 ? ' zero' : ''}`}
                          data-l={c.future ? '0' : String(c.level)}
                          title={c.tip}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="hm-foot">
              <div className="hm-stat">
                <div>
                  <b>{heat.total}</b> 학습 이벤트 (12주)
                </div>
                <div>
                  <b>6일</b> 연속 학습
                </div>
                <div>
                  <b>{heat.avg}</b> 주 평균
                </div>
              </div>
              <div className="hm-legend">
                적음
                <i style={{ background: 'var(--bg-2)' }} />
                <i style={{ background: 'rgba(27,135,96,.22)' }} />
                <i style={{ background: 'rgba(27,135,96,.42)' }} />
                <i style={{ background: 'rgba(27,135,96,.68)' }} />
                <i style={{ background: 'var(--accent)' }} />
                많음
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-head">
              <div>
                <div className="panel-kicker">PIPELINE</div>
                <div className="panel-title">4단계 학습 파이프라인</div>
              </div>
              <div className="panel-meta">
                클릭해서
                <br />
                목록 필터
              </div>
            </div>
            <div className="pipe">
              {pipe.map((p) => {
                const own = stageFilter === p.key;
                const pct = Math.max(4, Math.round((p.count / Math.max(1, counts.total)) * 100));
                return (
                  <button
                    className={`pipe-step ${own ? 'active' : ''}`}
                    type="button"
                    key={p.key}
                    aria-pressed={own}
                    onClick={() => onStage(own ? 'all' : p.key)}
                  >
                    <span className="ps-no">{p.no}</span>
                    <span className="ps-main">
                      <span className="ps-name">{p.name}</span>
                      <span className="ps-sub">{p.sub}</span>
                    </span>
                    <span className="ps-right">
                      <span className="ps-count">{p.count}</span>
                    </span>
                    <span className="ps-bar">
                      <i style={{ width: `${pct}%` }} />
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="pipe-hint">
              {I.info}
              <span>단계를 누르면 아래 카드가 그 단계만 보여 줍니다.</span>
            </div>
          </div>
        </div>

        {/* BOARD */}
        <div className="board-head">
          <h2 className="board-title">
            <em>ARCHIVE · {counts.total} ITEMS</em>아카이브 보드
          </h2>
          <div className="board-tools">
            <div className="search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="m20 20-3.6-3.6" />
              </svg>
              <input
                type="search"
                placeholder="제목 · 출처 · 태그 검색"
                autoComplete="off"
                aria-label="아카이브 검색"
                value={query}
                onChange={(e) => onQuery(e.target.value)}
              />
              {query ? (
                <button className="clear show" type="button" aria-label="검색 지우기" onClick={() => onQuery('')}>
                  {I.close}
                </button>
              ) : null}
            </div>
          </div>
        </div>
        <div className="chips" role="tablist" aria-label="자료 유형 필터">
          {TYPES.map(([key, label]) => {
            const n = key === 'all' ? entries.length : entries.filter((e) => e.type === key).length;
            return (
              <button
                className={`chip ${key === 'all' ? '' : `t-${key}`} ${typeFilter === key ? 'active' : ''}`}
                key={key}
                data-chip={key}
                role="tab"
                aria-selected={typeFilter === key}
                type="button"
                onClick={() => onType(key)}
              >
                {key === 'all' ? null : <i />}
                <span>{label}</span>
                <b>{n}</b>
              </button>
            );
          })}
        </div>
        <Board entries={visible} total={entries.length} byId={byId} onOpen={onOpen} filtered={filtered} onReset={onReset} />
        <p className="board-note">
          유형 {TYPES.length - 1}종(웹·SNS·PDF·DOCX·구글 문서·결과물) · 단계 {Object.values(STAGE_LABEL).join(' · ')}
          {typeFilter !== 'all' ? ` · 필터: ${TYPE_LABEL[typeFilter]}` : ''}
        </p>
      </div>
    </section>
  );
}
