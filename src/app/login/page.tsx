'use client';

import { useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    if (!supabase) {
      setState('error');
      setMessage('Supabase 환경변수가 없습니다. .env.local 에 URL과 ANON KEY를 넣어 주세요.');
      return;
    }
    setState('sending');
    setMessage('');
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) {
      setState('error');
      setMessage(error.message);
      return;
    }
    setState('sent');
  }

  return (
    <main className="gate">
      <div className="gate-card">
        <div className="eyebrow">SIGN IN · EMAIL MAGIC LINK</div>
        <h1 className="display">매직링크로 들어오기</h1>
        <p className="lead">비밀번호는 없습니다. 아래에 이메일을 적으면 로그인 링크가 메일로 갑니다. 링크를 누르면 이 기기에 세션이 남습니다.</p>

        {!configured ? (
          <div className="gate-warn">
            <b>아직 Supabase가 연결되지 않았습니다.</b>
            <p>
              <code>NEXT_PUBLIC_SUPABASE_URL</code> · <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> 를 설정하면 로그인이 켜집니다. 지금은{' '}
              <Link href="/?demo=1">샘플 데이터로 둘러보기</Link>로 화면을 확인할 수 있습니다.
            </p>
          </div>
        ) : null}

        {state === 'sent' ? (
          <div className="gate-done">
            <b>메일을 보냈습니다 — {email}</b>
            <p>메일함에서 “AI Study Lab” 로그인 링크를 눌러 주세요. 몇 분 안에 오지 않으면 스팸함도 확인해 주세요.</p>
            <p className="mono">Supabase → Authentication → URL Configuration 에서 {typeof window !== 'undefined' ? window.location.origin : '이 사이트 주소'} 가 Redirect URL에 있어야 합니다.</p>
          </div>
        ) : (
          <form className="gate-form" onSubmit={submit}>
            <label htmlFor="email">이메일</label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={!configured || state === 'sending'}
            />
            <button className="btn btn-primary" type="submit" disabled={!configured || state === 'sending' || !email.trim()}>
              {state === 'sending' ? '보내는 중…' : '로그인 링크 받기'}
            </button>
            {message ? <p className="gate-error">{message}</p> : null}
          </form>
        )}

        <div className="gate-actions">
          <Link className="btn btn-ghost btn-sm" href="/?demo=1">
            샘플 데이터로 둘러보기
          </Link>
          <Link className="btn btn-ghost btn-sm" href="/">
            처음으로
          </Link>
        </div>
      </div>
    </main>
  );
}
