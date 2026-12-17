'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { I } from './icons';
import { Dashboard } from './dashboard';
import { Gallery } from './gallery';
import { PlanView } from './plan-view';
import { Viewer } from './viewer';
import { addNote, setStage, signedFileUrl, signOut } from '@/lib/actions';
import { STAGE_LABEL, type TypeFilter } from '@/lib/labels';
import type { Stage, StudyEntry } from '@/lib/types';

type Tab = 'dashboard' | 'gallery' | 'plan';

const CRUMB: Record<Tab, string> = { dashboard: '대시보드', gallery: '만들어본 결과물', plan: '기획안 · 아키텍처' };

export function StudyLab({
  initialEntries,
  mode,
  email,
  todayISO,
}: {
  initialEntries: StudyEntry[];
  mode: 'demo' | 'live';
  email: string | null;
  todayISO: string;
}) {
  const [entries, setEntries] = useState<StudyEntry[]>(initialEntries);
  const [tab, setTab] = useState<Tab>('dashboard');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [stageFilter, setStageFilter] = useState<Stage | 'all'>('all');
  const [query, setQuery] = useState('');
  const [viewerId, setViewerId] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [fileUrl, setFileUrl] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; id: number } | null>(null);

  const byId = useMemo(() => new Map(entries.map((e) => [e.id, e])), [entries]);
  const viewer = viewerId ? byId.get(viewerId) ?? null : null;

  const showToast = useCallback((message: string) => {
    setToast({ message, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('asl-theme') : null;
    const next = saved === 'dark' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem('asl-theme', next);
    } catch {
      /* 저장 실패는 무시 */
    }
  };

  // 뷰어에서 파일(PDF/DOCX)을 열 때 Storage Signed URL 발급 (실데이터 모드)
  const viewerPath = viewer?.filePath ?? null;
  useEffect(() => {
    let alive = true;
    setFileUrl(null);
    if (!viewerPath || mode !== 'live') return;
    (async () => {
      const url = await signedFileUrl(viewerPath);
      if (alive) setFileUrl(url);
    })();
    return () => {
      alive = false;
    };
  }, [viewerPath, mode]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [tab]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && viewerId) setViewerId(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [viewerId]);

  const open = useCallback((id: string) => setViewerId(id), []);

  const resetFilters = useCallback(() => {
    setTypeFilter('all');
    setStageFilter('all');
    setQuery('');
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries
      .filter((e) => (typeFilter === 'all' ? true : e.type === typeFilter))
      .filter((e) => (stageFilter === 'all' ? true : e.stage === stageFilter))
      .filter((e) => {
        if (!q) return true;
        const hay = [e.title, e.summary, e.source, e.tags.join(' '), e.code].join(' ').toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => b.date.localeCompare(a.date) || a.code.localeCompare(b.code));
  }, [entries, typeFilter, stageFilter, query]);

  const handleAddNote = useCallback(
    async (id: string, content: string) => {
      const createdAt = new Date().toISOString();
      const optimisticId = `local-${Date.now()}`;
      if (mode === 'demo') {
        setEntries((prev) =>
          prev.map((e) =>
            e.id === id
              ? { ...e, notes: [...(e.notes ?? []), { id: optimisticId, content, createdAt }], memoCount: (e.notes?.length ?? 0) + 1, memo: content }
              : e,
          ),
        );
        showToast('메모를 저장했습니다 (데모 — 새로고침하면 초기화됩니다)');
        return;
      }
      const result = await addNote(id, content);
      if (!result.ok || !result.note) {
        showToast(result.error ?? '메모 저장에 실패했습니다.');
        return;
      }
      setEntries((prev) =>
        prev.map((e) =>
          e.id === id
            ? {
                ...e,
                notes: [...(e.notes ?? []), { id: result.note!.id, content: result.note!.content, createdAt: result.note!.createdAt }],
                memoCount: (e.notes?.length ?? 0) + 1,
                memo: result.note!.content,
              }
            : e,
        ),
      );
      showToast('메모를 저장했습니다.');
    },
    [mode, showToast],
  );

  const handleStage = useCallback(
    async (id: string, stage: Stage) => {
      const previous = byId.get(id);
      if (!previous || previous.stage === stage) return;
      setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, stage } : e)));
      if (mode === 'demo') {
        showToast(`학습 단계를 “${STAGE_LABEL[stage]}”(으)로 바꿨습니다 (데모)`);
        return;
      }
      const result = await setStage(id, stage);
      if (!result.ok) {
        setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, stage: previous.stage } : e)));
        showToast(result.error ?? '단계 변경에 실패했습니다.');
        return;
      }
      showToast(`학습 단계를 “${STAGE_LABEL[stage]}”(으)로 바꿨습니다.`);
    },
    [byId, mode, showToast],
  );

  const today = new Date(todayISO + 'T00:00:00');
  const weekLabel = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][today.getDay()];
  const todayShort = `${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getDate()).padStart(2, '0')} ${weekLabel}`;

  const learning = entries.filter((e) => e.stage === 'learning').slice(0, 3);

  return (
    <>
      <div className="app">
        {/* RAIL */}
        <aside className="rail">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              {I.mark}
            </div>
            <div className="brand-text">
              <b>AI Study Lab</b>
              <span>ARCHIVE &amp; LAB</span>
            </div>
          </div>

          <div className="rail-label">WORKSPACE</div>
          <nav className="rail-nav" aria-label="주요 화면">
            <button className={`nav-btn ${tab === 'dashboard' ? 'active' : ''}`} type="button" onClick={() => setTab('dashboard')}>
              <span className="nav-ico">{I.grid}</span>
              <span>대시보드</span>
              <span className="nav-badge">{entries.length}</span>
            </button>
            <button className={`nav-btn ${tab === 'gallery' ? 'active' : ''}`} type="button" onClick={() => setTab('gallery')}>
              <span className="nav-ico">{I.box}</span>
              <span>만들어본 결과물</span>
              <span className="nav-badge hot">{entries.filter((e) => e.type === 'artifact').length}</span>
            </button>
            <button className={`nav-btn ${tab === 'plan' ? 'active' : ''}`} type="button" onClick={() => setTab('plan')}>
              <span className="nav-ico">{I.compass}</span>
              <span>기획안 · 아키텍처</span>
              <span className="nav-badge">무료</span>
            </button>
          </nav>

          <div className="rail-today">
            <div className="rt-head">
              <span>오늘의 학습</span>
              <b>{todayShort}</b>
            </div>
            {learning.length ? (
              learning.map((e) => (
                <button className="rt-item" key={e.id} type="button" onClick={() => open(e.id)}>
                  <div className="rt-k">{e.progress ? `이어 읽기 · ${e.progress}%` : `메모 ${e.memoCount}개`}</div>
                  <div className="rt-t">{e.title}</div>
                  {e.progress ? (
                    <div className="rt-bar">
                      <i style={{ width: `${e.progress}%` }} />
                    </div>
                  ) : null}
                </button>
              ))
            ) : (
              <div className="rt-item">
                <div className="rt-k">학습 중인 자료 없음</div>
                <div className="rt-t">아카이브에서 읽을 자료를 골라 보세요.</div>
              </div>
            )}
          </div>

          <div className="rail-foot">
            <button className="theme-btn" type="button" aria-label="라이트/다크 테마 전환" onClick={toggleTheme}>
              {theme === 'dark' ? I.sun : I.moon}
              <span>{theme === 'dark' ? '라이트 모드로 보기' : '다크 모드로 보기'}</span>
            </button>
            <div className="profile">
              <div className="avatar">대</div>
              <div>
                <b>김대경</b>
                <span>{email ?? '@kimdaegyeong1'} · 무료 $0</span>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <div className="main">
          {mode === 'demo' ? (
            <div className="mode-banner">
              <i />
              <span>
                <b>데모 모드</b> — Supabase 환경변수가 없어 샘플 24건을 읽기 전용으로 보여 줍니다. 메모·단계 변경은 이 화면에서만 유지됩니다.
              </span>
            </div>
          ) : null}

          <header className="topbar">
            <div className="topbar-in">
              <div className="crumbs">
                STUDY LAB<span className="sep">/</span>
                <b>{CRUMB[tab]}</b>
              </div>
            </div>
            <div className="top-actions">
              <span className="pill">
                <i />
                {mode === 'demo' ? '샘플 데이터 · 데모' : `Supabase 연결됨 · ${email ?? ''}`}
              </span>
              <button className="icon-btn" type="button" aria-label="테마 전환" onClick={toggleTheme}>
                {theme === 'dark' ? I.sun : I.moon}
              </button>
              <button
                className="btn btn-primary btn-sm"
                type="button"
                onClick={() => showToast('자료 수집은 /api/ingest 로 들어옵니다. README의 curl 예시를 참고하세요.')}
              >
                {I.plus}
                <span>자료 수집</span>
              </button>
              {mode === 'live' ? (
                <form action={signOut}>
                  <button className="btn btn-ghost btn-sm" type="submit">
                    로그아웃
                  </button>
                </form>
              ) : (
                <Link className="btn btn-ghost btn-sm" href="/login">
                  로그인
                </Link>
              )}
            </div>
          </header>

          {tab === 'plan' ? <PlanView /> : null}
          {tab === 'dashboard' ? (
            <Dashboard
              entries={entries}
              visible={visible}
              byId={byId}
              typeFilter={typeFilter}
              stageFilter={stageFilter}
              query={query}
              todayISO={todayISO}
              onType={setTypeFilter}
              onStage={setStageFilter}
              onQuery={setQuery}
              onReset={resetFilters}
              onOpen={open}
              onAdd={() => showToast('자료 수집은 피클이 /api/ingest 로 적재합니다. README 참고.')}
            />
          ) : null}
          {tab === 'gallery' ? <Gallery entries={entries} onOpen={open} onToDashboard={() => setTab('dashboard')} /> : null}

          <footer className="foot">
            <span>AI STUDY LAB — v0.1 · {mode === 'demo' ? '데모(샘플 데이터)' : 'Supabase 실데이터'}</span>
            <span>FREE STACK: VERCEL HOBBY + SUPABASE FREE · $0 / MONTH</span>
          </footer>
        </div>
      </div>

      {/* mobile bottom nav */}
      <nav className="mnav" aria-label="주요 화면 (모바일)">
        <button className={`mnav-btn ${tab === 'dashboard' ? 'active' : ''}`} type="button" onClick={() => setTab('dashboard')}>
          {I.grid}
          <span>대시보드</span>
        </button>
        <button className={`mnav-btn ${tab === 'gallery' ? 'active' : ''}`} type="button" onClick={() => setTab('gallery')}>
          {I.box}
          <span>결과물</span>
        </button>
        <button className={`mnav-btn ${tab === 'plan' ? 'active' : ''}`} type="button" onClick={() => setTab('plan')}>
          {I.compass}
          <span>기획안</span>
        </button>
      </nav>

      <Viewer
        entry={viewer}
        byId={byId}
        fileUrl={fileUrl}
        onClose={() => setViewerId(null)}
        onOpen={open}
        onAddNote={handleAddNote}
        onStage={handleStage}
        onToast={showToast}
      />

      <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">
        {toast?.message ?? ''}
      </div>
    </>
  );
}
