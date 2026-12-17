import { PLAN_INNER } from './plan-html';

/**
 * 기획안 · 무료 아키텍처 탭 — 승인된 1안(Vercel Hobby + Supabase Free) 설계 문서.
 * 목업에서 그대로 옮긴 정적 문서이므로 dangerouslySetInnerHTML 로 렌더합니다(외부 입력 없음).
 */
export function PlanView() {
  return (
    <section className="view active" id="view-plan">
      <div dangerouslySetInnerHTML={{ __html: PLAN_INNER }} />
    </section>
  );
}
