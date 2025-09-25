'use client';
import { useState } from 'react';

export default function Page() {
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle'|'loading'|'ok'|'error'>('idle');
  const [message, setMessage] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setMessage('');
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, consent })
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || '제출 실패');
      setStatus('ok');
      setMessage('신청이 완료되었습니다!');
      setPhone('');
      setConsent(false);
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message);
    }
  }

  // 배경에 보이는 로또공 6개의 위치(겹치지 않게 고정)
  const balls = [
    { top: '6%', left: '12%' },
    { top: '26%', left: '72%' },
    { top: '52%', left: '40%' },
    { top: '74%', left: '80%' },
    { top: '20%', left: '52%' },
    { top: '62%', left: '20%' },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* 배경 그라데이션 */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-400 via-sky-500 to-blue-700" />

      {/* 배경 로또공 6개 */}
      <div className="pointer-events-none absolute inset-0">
        {balls.map((pos, i) => (
          <div
            key={i}
            className="absolute w-28 h-28 md:w-32 md:h-32 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
            style={{ top: pos.top, left: pos.left }}
          >
            <span className="text-white/70 text-5xl md:text-6xl font-extrabold select-none">?</span>
          </div>
        ))}
      </div>

      {/* 중앙 카드 */}
      <div className="relative z-10 flex items-center justify-center p-6 min-h-screen">
        <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8">
          <h1 className="text-3xl font-extrabold text-center text-green-700">카일로또</h1>
          <p className="text-center text-sm font-semibold text-yellow-500 mt-2">인생역전 · 서민탈출</p>
          <h2 className="text-xl md:text-2xl font-bold text-center mt-4">로또 1등 예상번호 받아보세요</h2>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <input
                type="tel"
                inputMode="tel"
                placeholder="전화번호 입력"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <label className="flex items-start gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1"
                required
              />
              <span>[필수] 개인정보 수집 및 이용에 동의합니다.</span>
            </label>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-bold py-3 hover:scale-[1.02] active:scale-[0.99] transition disabled:opacity-60"
            >
              {status === 'loading' ? '전송 중…' : '확인'}
            </button>

            {status !== 'idle' && (
              <p className={
                status === 'ok' ? 'text-green-600 text-sm' :
                status === 'error' ? 'text-red-600 text-sm' : 'text-gray-600 text-sm'
              }>
                {message}
              </p>
            )}
          </form>
        </div>
      </div>
    </main>
  );
}
