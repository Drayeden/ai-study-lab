import { StudyLab } from '@/components/lab/study-lab';
import { LoginGate } from '@/components/lab/login-gate';
import { loadEntries } from '@/lib/data';

export const dynamic = 'force-dynamic';

function seoulToday(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

export default async function HomePage({ searchParams }: { searchParams: Promise<{ demo?: string }> }) {
  const params = await searchParams;
  const result = await loadEntries({ demo: params?.demo === '1' });

  if (result.mode === 'live' && !result.signedIn) {
    return <LoginGate />;
  }

  return <StudyLab initialEntries={result.entries} mode={result.mode} email={result.email} todayISO={seoulToday()} />;
}
