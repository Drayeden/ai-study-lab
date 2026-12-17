'use client';

import { useEffect, useRef, useState } from 'react';
import { I } from './icons';
import { ArtifactPreviewView, DocxPreviewView, GdocPreviewView, MiniThumb, PdfPreviewView, SnsPreviewView, WebPreviewView } from './previews';
import { STAGE_LABEL, STAGE_ORDER, TYPE_LABEL } from '@/lib/labels';
import type { Stage, StudyEntry } from '@/lib/types';

const KIND_HINT: Record<StudyEntry['type'], string> = {
  pdf: 'PDF.js / 브라우저 뷰어',
  docx: 'mammoth.js',
  gdoc: 'iframe /preview',
  sns: 'X 스냅샷',
  web: 'Readability 리더',
  artifact: '결과물 카드',
};

export function Viewer({
  entry,
  byId,
  fileUrl,
  onClose,
  onOpen,
  onAddNote,
  onStage,
  onToast,
}: {
  entry: StudyEntry | null;
  byId: Map<string, StudyEntry>;
  fileUrl?: string | null;
  onClose: () => void;
  onOpen: (id: string) => void;
  onAddNote: (id: string, content: string) => Promise<void>;
  onStage: (id: string, stage: Stage) => void;
  onToast: (message: string) => void;
}) {
  const [draft, setDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const entryId = entry?.id ?? null;

  useEffect(() => {
    setDraft('');
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    if (!entryId) return;
    const t = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60);
    return () => clearTimeout(t);
  }, [entryId]);

  useEffect(() => {
    document.body.classList.toggle('viewer-open', Boolean(entry));
    return () => document.body.classList.remove('viewer-open');
  }, [entry]);

  const submit = async () => {
    if (!entry || !draft.trim() || saving) return;
    setSaving(true);
    try {
      await onAddNote(entry.id, draft.trim());
      setDraft('');
    } finally {
      setSaving(false);
    }
  };

  const linked = entry ? entry.links.map((id) => byId.get(id)).filter((x): x is StudyEntry => Boolean(x)) : [];
  const isArt = entry?.type === 'artifact';
  const linkTitle = isArt ? '이 결과물이 나오기까지 읽은 자료' : '이 자료로 만든 결과물';

  return (
    <>
      <div className={`scrim ${entry ? 'open' : ''}`} onClick={onClose} />
      <aside
        className={`viewer ${entry ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="아카이브 뷰어"
        aria-hidden={entry ? 'false' : 'true'}
      >
        <div className="viewer-head">
          <div className="v-eyebrow">
            <i />
            ARCHIVE VIEWER · <b>{entry?.code ?? '—'}</b>
          </div>
          <button className="v-close" type="button" aria-label="뷰어 닫기" onClick={onClose} ref={closeRef}>
            {I.close}
          </button>
        </div>

        <div className="viewer-scroll" ref={scrollRef}>
          {entry ? (
            <>
              <div className="v-top">
                <span className={`tchip t-${entry.type}`}>{TYPE_LABEL[entry.type]}</span>
                <span className={`stage s-${entry.stage}`}>{STAGE_LABEL[entry.stage]}</span>
                {entry.tags.slice(0, 3).map((t, i) => (
                  <span className="tag" key={i}>
                    #{t}
                  </span>
                ))}
              </div>
              <h2 className="v-title">{entry.title}</h2>
              <div className="v-meta">
                <span>
                  {I.cal}
                  {entry.date}
                </span>
                <span>
                  {I.link}
                  {entry.source}
                </span>
                {entry.readingMinutes ? (
                  <span>
                    {I.clock}
                    읽기 {entry.readingMinutes}분
                  </span>
                ) : null}
                <span>
                  {I.note}
                  메모 {entry.notes?.length ?? entry.memoCount}
                </span>
              </div>
              <div className="v-actions">
                {entry.url ? (
                  <a className="btn btn-ghost btn-sm" href={entry.url} target="_blank" rel="noopener noreferrer">
                    {I.ext}원본 열기
                  </a>
                ) : (
                  <span className="btn btn-ghost btn-sm" aria-disabled="true">
                    {I.ext}원본 없음
                  </span>
                )}
                <button
                  className="btn btn-ghost btn-sm"
                  type="button"
                  onClick={async () => {
                    if (!entry.url) {
                      onToast('이 자료에는 원본 링크가 없습니다.');
                      return;
                    }
                    try {
                      await navigator.clipboard.writeText(entry.url);
                      onToast('링크를 복사했습니다.');
                    } catch {
                      onToast('복사 권한이 없습니다. 원본 열기로 이동해 주세요.');
                    }
                  }}
                >
                  {I.link}링크 복사
                </button>
              </div>

              <div className="v-sec">
                <h3>Preview · {TYPE_LABEL[entry.type]}</h3>
                <span className="hint">{KIND_HINT[entry.type]}</span>
              </div>
              {entry.type === 'pdf' ? <PdfPreviewView entry={entry} fileUrl={fileUrl} /> : null}
              {entry.type === 'docx' ? <DocxPreviewView entry={entry} fileUrl={fileUrl} /> : null}
              {entry.type === 'gdoc' ? <GdocPreviewView entry={entry} /> : null}
              {entry.type === 'sns' ? <SnsPreviewView entry={entry} /> : null}
              {entry.type === 'web' ? <WebPreviewView entry={entry} /> : null}
              {entry.type === 'artifact' ? <ArtifactPreviewView entry={entry} /> : null}

              <div className="v-sec">
                <h3>학습 메모</h3>
                <span className="hint">{entry.notes?.length ? `저장된 메모 ${entry.notes.length}개` : '아직 메모 없음'}</span>
              </div>

              {entry.notes?.length ? (
                <ul className="memo-list">
                  {entry.notes.map((n) => (
                    <li key={n.id}>
                      <div className="memo-item-head">
                        <span className="mono">{new Date(n.createdAt).toLocaleString('ko-KR', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                      </div>
                      <p>{n.content}</p>
                    </li>
                  ))}
                </ul>
              ) : entry.memo && !entry.notes?.length ? (
                <ul className="memo-list">
                  <li>
                    <p>{entry.memo}</p>
                  </li>
                </ul>
              ) : null}

              <div className="memo-box">
                <textarea
                  className="memo-ta"
                  ref={textareaRef}
                  placeholder="이 자료에서 기억할 것, 강의·업무에 쓸 포인트를 적어 두세요…"
                  spellCheck={false}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                      e.preventDefault();
                      void submit();
                    }
                  }}
                />
                <div className="memo-foot">
                  <span className="memo-count">{draft.length}자 · Ctrl/⌘ + Enter 저장</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                    <button className="btn btn-accent btn-sm" type="button" onClick={submit} disabled={!draft.trim() || saving}>
                      {saving ? '저장 중…' : '메모 저장'}
                    </button>
                  </span>
                </div>
              </div>

              <div className="v-sec">
                <h3>학습 단계</h3>
                <span className="hint">바꾸면 KPI와 파이프라인에 바로 반영</span>
              </div>
              <div className="seg" role="group" aria-label="학습 단계 변경">
                {STAGE_ORDER.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={entry.stage === s ? 'on' : ''}
                    onClick={() => onStage(entry.id, s)}
                    disabled={isArt}
                  >
                    {STAGE_LABEL[s]}
                  </button>
                ))}
              </div>
              {isArt ? <p className="v-hint-note">결과물은 「만들어봄」 단계에 고정됩니다.</p> : null}

              <div className="v-sec">
                <h3>{linkTitle}</h3>
                <span className="hint">{linked.length}개 연결</span>
              </div>
              {linked.length ? (
                <div className="v-links">
                  {linked.map((x) => (
                    <button className="v-link" key={x.id} type="button" onClick={() => onOpen(x.id)}>
                      <MiniThumb entry={x} />
                      <span>
                        <span className={`v-link-k t-${x.type}`}>
                          <i />
                          {x.type === 'artifact' ? 'RESULT · 결과물' : TYPE_LABEL[x.type]}
                        </span>
                        <span className="v-link-t">{x.title}</span>
                        <span className="v-link-s">
                          {x.type === 'artifact' ? x.preview?.art?.category ?? '' : `${TYPE_LABEL[x.type]} · ${x.date} · ${STAGE_LABEL[x.stage]}`}
                        </span>
                      </span>
                      <span className="v-link-arrow">{I.arrow}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="v-empty">
                  <p>{isArt ? '아직 연결된 원자료가 없습니다.' : '아직 이 자료로 만든 결과물이 없습니다. 읽고 정리한 뒤 결과물로 이어 보세요.'}</p>
                </div>
              )}
            </>
          ) : null}
        </div>
      </aside>
    </>
  );
}
