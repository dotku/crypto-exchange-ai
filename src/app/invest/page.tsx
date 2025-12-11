'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function InvestPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    investmentAmount: '',
    investorType: 'angel',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({
      name: '',
      email: '',
      company: '',
      investmentAmount: '',
      investorType: 'angel',
      message: ''
    });
  };

  return (
    <main className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white min-h-screen">
      <Header />
      
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              加入我們的投資者社區
            </h1>
            <p className="text-xl text-gray-400">
              成為 CryptoAI 革命的一部分，獲得獨家投資機會
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <div className="bg-slate-700/50 border border-slate-600/50 rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-6">投資詢問表</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">姓名 *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 rounded-lg bg-slate-600/50 border border-slate-500/50 focus:border-cyan-500 outline-none transition"
                        placeholder="您的姓名"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">電郵 *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 rounded-lg bg-slate-600/50 border border-slate-500/50 focus:border-cyan-500 outline-none transition"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">公司/機構</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg bg-slate-600/50 border border-slate-500/50 focus:border-cyan-500 outline-none transition"
                        placeholder="公司名稱"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">投資者類型 *</label>
                      <select
                        name="investorType"
                        value={formData.investorType}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg bg-slate-600/50 border border-slate-500/50 focus:border-cyan-500 outline-none transition"
                      >
                        <option value="angel">天使投資者</option>
                        <option value="venture">風險投資基金</option>
                        <option value="corporate">企業投資</option>
                        <option value="community">社區投資者</option>
                        <option value="other">其他</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">投資金額（USD）*</label>
                    <input
                      type="text"
                      name="investmentAmount"
                      value={formData.investmentAmount}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg bg-slate-600/50 border border-slate-500/50 focus:border-cyan-500 outline-none transition"
                      placeholder="例如：$100,000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">其他信息</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-2 rounded-lg bg-slate-600/50 border border-slate-500/50 focus:border-cyan-500 outline-none transition resize-none"
                      placeholder="請告訴我們您對 CryptoAI 的看法或任何其他信息..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition"
                  >
                    提交詢問
                  </button>

                  {submitted && (
                    <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400">
                      ✓ 感謝您的詢問！我們將在 24 小時內聯繫您
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-6">
              <div className="bg-slate-700/50 border border-slate-600/50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">📊 投資快訊</h3>
                <ul className="space-y-3 text-sm text-gray-300">
                  <li>• 籌資目標：$1,000,000</li>
                  <li>• 已籌集：$500,000 (50%)</li>
                  <li>• 投資者：15+</li>
                  <li>• 平均回報：35%/年</li>
                </ul>
              </div>

              <div className="bg-gradient-to-b from-cyan-900/30 to-purple-900/30 border border-cyan-500/30 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">🎯 投資亮點</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ AI 交易準確率 87%</li>
                  <li>✓ 香港 SFC 牌照</li>
                  <li>✓ 50% 月增長</li>
                  <li>✓ 風險對沖機制</li>
                </ul>
              </div>

              <div className="bg-slate-700/50 border border-slate-600/50 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">❓ 常見問題</h3>
                <p className="text-sm text-gray-400 mb-4">
                  有疑問？查看我們的常見問題頁面或直接聯繫我們。
                </p>
                <button className="w-full px-4 py-2 border border-cyan-500 rounded-full text-sm hover:bg-cyan-500/10 transition">
                  查看 FAQ
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
