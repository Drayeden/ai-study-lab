import Link from 'next/link';
import { I } from './icons';

/** Supabase 는 연결됐지만 로그인 전일 때 보이는 화면 */
export function LoginGate() {
  return (
    <main className="gate">
      <div className="gate-card">
        <div className="brand gate-brand">
          <div className="brand-mark" aria-hidden="true">
            {I.mark}
          </div>
          <div className="brand-text">
            <b>AI Study Lab</b>
            <span>ARCHIVE &amp; LAB</span>
          </div>
        </div>

        <div className="eyebrow">PRIVATE ARCHIVE · MAGIC LINK</div>
        <h1 className="display">내 학습 아카이브는 나만 봅니다</h1>
        <p className="lead">
          Supabase 프로젝트는 연결되어 있지만 아직 로그인하지 않았습니다. 이메일 매직링크로 들어오면 내 자료만 보이는 대시보드가 열립니다.
        </p>

        <div className="gate-actions">
          <Link className="btn btn-primary" href="/login">
            이메일 매직링크로 로그인
          </Link>
          <Link className="btn btn-ghost" href="/?demo=1">
            샘플 데이터로 둘러보기
          </Link>
        </div>

        <ul className="gate-list">
          <li>
            <span className="n">01</span>
            <span>
              <b>내 계정에만</b> — 모든 행은 RLS로 <code>auth.uid()</code> 본인 것만 읽고 씁니다.
            </span>
          </li>
          <li>
            <span className="n">02</span>
            <span>
              <b>카드 등록 없이</b> — Supabase Free + Vercel Hobby, 월 $0.
            </span>
          </li>
          <li>
            <span className="n">03</span>
            <span>
              <b>자동 적재</b> — 피클이 <code>/api/ingest</code> 로 X 소식·추천 과정·링크를 매일 넣습니다.
            </span>
          </li>
        </ul>
      </div>
    </main>
  );
}
