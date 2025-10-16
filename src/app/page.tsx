'use client';

import React, { useState } from 'react';

const WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbzXecXnJCfFqVEJ2bVvFVctWP8jDrYQqCbEy0vST4WjSdEUsz8o7XMaQVg1TrSx-tPr/exec';

export default function Home() {
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);

  // 간단한 전화번호 유효성(숫자 8~13자리 허용)
  const isValidPhone = (v: string) => /^\d{8,13}$/.test(v.replace(/\D/g, ''));

  async function submitPhoneNumber(p: string, c: boolean) {
    if (!isValidPhone(p)) {
      alert('전화번호를 숫자로 정확히 입력해주세요.');
      return;
    }
    if (!c) {
      alert('개인정보 수집 및 이용에 동의해주세요.');
      return;
    }
    try {
      setLoading(true);
      await fetch(WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          // ✅ no-cors 에서 허용되는 simple content-type
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify({
          phone: p,
          consent: c,
          time: new Date().toISOString(),
        }),
      });

      alert('접수되었습니다. 감사합니다!');
      setPhone('');
      setConsent(false);
    } catch (error) {
      console.error(error);
      alert('서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-cyan-300 to-blue-700">
      <div className="w-full max-w-md rounded-2xl bg-white/95 p-8 shadow-2xl">
        <h1 className="text-center text-3xl font-extrabold text-green-700 mb-1">카일로또</h1>
        <p className="text-center text-sm text-amber-600 mb-6">인생역전 · 서민탈출</p>
        <h2 className="text-center text-xl md:text-2xl font-bold mb-6">
          로또 1등 예상번호 받아보세요
        </h2>

        <input
          type="tel"
          inputMode="numeric"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="전화번호 입력 (숫자만)"
          className="w-full rounded border border-gray-300 p-3 mb-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <label className="flex items-center gap-2 text-sm mb-5">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="h-4 w-4"
          />
          [필수] 개인정보 수집 및 이용에 동의합니다.
        </label>

        <button
          onClick={() => submitPhoneNumber(phone, consent)}
          disabled={loading}
          className="w-full rounded bg-blue-600 py-3 text-white font-semibold hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? '전송 중...' : '확인'}
        </button>
      </div>
    </main>
  );
}
