'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="rounded-lg bg-gradient-to-r from-cyan-900/50 to-purple-900/50 border border-cyan-500/30 p-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            獲取最新資訊
          </h2>
          <p className="text-gray-300 mb-8">
            訂閱我們的新聞通訊，第一時間了解平台更新和市場動態
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="輸入您的郵箱"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-3 rounded-full bg-slate-700/50 border border-slate-600/50 focus:border-cyan-500 outline-none transition placeholder-gray-500"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition whitespace-nowrap"
            >
              訂閱
            </button>
          </form>

          {submitted && (
            <p className="mt-4 text-green-400 text-sm">
              ✓ 感謝您的訂閱！請檢查您的郵箱
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
