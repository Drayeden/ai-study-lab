'use client';

import { I } from './icons';
import { MiniThumb } from './previews';
import { STAGE_LABEL, TYPE_ICO, TYPE_LABEL } from '@/lib/labels';
import type { StudyEntry } from '@/lib/types';

export function Card({
  entry,
  index,
  byId,
  onOpen,
}: {
  entry: StudyEntry;
  index: number;
  byId: Map<string, StudyEntry>;
  onOpen: (id: string) => void;
}) {
  const linked = entry.links ?? [];
  const isArt = entry.type === 'artifact';
  let linkLine: React.ReactNode = null;
  if (isArt && linked.length) {
    linkLine = (
      <div className="card-link">
        {I.note}
        <span>원자료 {linked.length}건에서 나온 결과물</span>
      </div>
    );
  } else if (!isArt && linked.length) {
    const names = linked.map((c) => byId.get(c)?.title ?? c).join(' · ');
    linkLine = (
      <div className="card-link">
        {I.arrow}
        <span>
          만들어본 결과물 {linked.length} · {names}
        </span>
      </div>
    );
  }
  const progress =
    entry.stage === 'learning' && entry.progress ? (
      <div className="card-prog">
        <span className="bar">
          <i style={{ width: `${entry.progress}%` }} />
        </span>
        <em>{entry.progress}% 읽음</em>
      </div>
    ) : null;

  return (
    <article
      className="card"
      data-type={entry.type}
      tabIndex={0}
      role="button"
      aria-label={`${entry.title} — ${TYPE_LABEL[entry.type]}`}
      style={{ ['--i' as string]: Math.min(index, 14) }}
      onClick={() => onOpen(entry.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(entry.id);
        }
      }}
    >
      <div className="card-top">
        <span className={`tchip t-${entry.type}`}>{TYPE_LABEL[entry.type]}</span>
        <span className="card-date">{entry.date.slice(5)}</span>
      </div>
      <h3 className="card-title">{entry.title}</h3>
      <p className="card-ex">{entry.summary}</p>
      <div className="card-src">
        <span className="src-ico">{TYPE_ICO[entry.type]}</span>
        <span>{entry.source}</span>
      </div>
      {progress}
      <div className="card-foot">
        <span className="tags">
          {entry.tags.slice(0, 2).map((t, i) => (
            <span className="tag" key={i}>
              #{t}
            </span>
          ))}
        </span>
        <span className={`stage s-${entry.stage}`}>{STAGE_LABEL[entry.stage]}</span>
      </div>
      {linkLine}
    </article>
  );
}

export function Board({
  entries,
  total,
  byId,
  onOpen,
  filtered,
  onReset,
}: {
  entries: StudyEntry[];
  total: number;
  byId: Map<string, StudyEntry>;
  onOpen: (id: string) => void;
  filtered: boolean;
  onReset: () => void;
}) {
  return (
    <>
      <div className="result-line" style={{ marginTop: 12 }}>
        {filtered ? (
          <span>
            표시 <b>{entries.length}</b>건 / 전체 {total}건
          </span>
        ) : (
          <span>
            전체 <b>{total}</b>건
          </span>
        )}
        <button className={`reset ${filtered ? 'show' : ''}`} type="button" onClick={onReset}>
          필터 초기화
        </button>
      </div>
      {entries.length ? (
        <div className="cards">
          {entries.map((entry, i) => (
            <Card key={entry.id} entry={entry} index={i} byId={byId} onOpen={onOpen} />
          ))}
        </div>
      ) : (
        <div className="cards">
          <div className="empty">
            <b>조건에 맞는 자료가 없습니다</b>
            <p>검색어나 필터를 바꿔 보세요.</p>
            <button className="btn btn-ghost btn-sm" type="button" onClick={onReset}>
              필터 초기화
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export { MiniThumb };
