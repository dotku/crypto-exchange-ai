'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function WhitepaperPage() {
  return (
    <main className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white min-h-screen">
      <Header />
      
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              CryptoAI 技術白皮書
            </h1>
            <p className="text-xl text-gray-400 mb-6">
              v1.0 - 2025 年 12 月
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition">
                下載 PDF
              </button>
              <button className="px-8 py-3 border-2 border-cyan-500 rounded-full font-semibold hover:bg-cyan-500/10 transition">
                分享
              </button>
            </div>
          </div>

          {/* Table of Contents */}
          <div className="bg-slate-700/50 border border-slate-600/50 rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6">目錄</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { num: '1', title: '執行摘要', id: 'summary' },
                { num: '2', title: '市場分析', id: 'market' },
                { num: '3', title: '技術架構', id: 'architecture' },
                { num: '4', title: 'AI 算法', id: 'algorithm' },
                { num: '5', title: '安全機制', id: 'security' },
                { num: '6', title: '代幣經濟學', id: 'tokenomics' },
                { num: '7', title: '路線圖', id: 'roadmap' },
                { num: '8', title: '財務預測', id: 'financials' }
              ].map((item) => (
                <Link
                  key={item.id}
                  href={`#${item.id}`}
                  className="p-3 rounded-lg hover:bg-cyan-500/10 transition flex items-start gap-3"
                >
                  <span className="text-cyan-400 font-bold">{item.num}.</span>
                  <span className="hover:text-cyan-400 transition">{item.title}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Content Sections */}
          <div className="space-y-8">
            {/* Section 1 */}
            <section id="summary" className="bg-slate-700/50 border border-slate-600/50 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4">1. 執行摘要</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                CryptoAI 是一個基於人工智能的加密貨幣交易平台，結合機器學習、深度學習和區塊鏈技術，為用戶提供智能、安全和高效的交易體驗。
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                我們的平台已經在 Beta 測試階段達到 87% 的交易準確率，日均交易額超過 $500 萬，用戶超過 100,000 人。
              </p>
              <div className="grid md:grid-cols-4 gap-4 mt-6">
                {[
                  { label: '交易準確率', value: '87%' },
                  { label: '日均交易額', value: '$5M+' },
                  { label: '活躍用戶', value: '100K+' },
                  { label: '可用性', value: '99.99%' }
                ].map((stat) => (
                  <div key={stat.label} className="p-4 bg-slate-600/50 rounded-lg text-center">
                    <p className="text-2xl font-bold text-cyan-400">{stat.value}</p>
                    <p className="text-sm text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 2 */}
            <section id="market" className="bg-slate-700/50 border border-slate-600/50 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4">2. 市場分析</h2>
              <div className="space-y-4 text-gray-300">
                <p className="leading-relaxed">
                  <strong>全球加密貨幣交易市場規模：</strong> 2025 年達到 $15 萬億美元，年增長率 35%。
                </p>
                <p className="leading-relaxed">
                  <strong>AI 驅動交易需求：</strong> 機構投資者對自動化交易的需求增長 120%。
                </p>
                <p className="leading-relaxed">
                  <strong>目標市場份額：</strong> 2027 年達到 2% 全球市場份額（約 $3 億美元）。
                </p>
              </div>
            </section>

            {/* Section 3 */}
            <section id="architecture" className="bg-slate-700/50 border border-slate-600/50 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4">3. 技術架構</h2>
              <div className="space-y-4 text-gray-300">
                <p className="leading-relaxed">
                  我們的架構基於微服務設計，包括：
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>市場數據層：</strong> 連接全球 50+ 加密交易所</li>
                  <li><strong>AI 決策層：</strong> TensorFlow 驅動的深度學習模型</li>
                  <li><strong>執行層：</strong> 毫秒級延遲的交易執行引擎</li>
                  <li><strong>區塊鏈層：</strong> 基於以太坊和 Polygon 的智能合約</li>
                  <li><strong>安全層：</strong> 企業級加密和多重簽名</li>
                </ul>
              </div>
            </section>

            {/* Section 4 */}
            <section id="algorithm" className="bg-slate-700/50 border border-slate-600/50 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4">4. AI 算法</h2>
              <div className="space-y-4 text-gray-300">
                <p className="leading-relaxed">
                  <strong>模型組成：</strong> 集成了 15 個不同的機器學習模型，通過集合學習提高準確率。
                </p>
                <p className="leading-relaxed">
                  <strong>訓練數據：</strong> 使用 5 年的歷史市場數據和實時流數據進行持續訓練。
                </p>
                <p className="leading-relaxed">
                  <strong>風險管理：</strong> 集成了高級風險對沖機制，自動停止損失和獲利設置。
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section id="security" className="bg-slate-700/50 border border-slate-600/50 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4">5. 安全機制</h2>
              <div className="space-y-4 text-gray-300">
                <p className="leading-relaxed">
                  <strong>錢包安全：</strong> 多重簽名冷錢包，支持 Ledger 和 Trezor 硬件錢包。
                </p>
                <p className="leading-relaxed">
                  <strong>智能合約審計：</strong> 已通過 Certik 和 Slow Mist 的完整安全審計。
                </p>
                <p className="leading-relaxed">
                  <strong>用戶身份驗證：</strong> 支持 2FA、生物識別和安全密鑰認證。
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section id="tokenomics" className="bg-slate-700/50 border border-slate-600/50 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4">6. 代幣經濟學</h2>
              <div className="grid md:grid-cols-2 gap-6 text-gray-300">
                <div>
                  <p className="font-bold mb-3">供應機制</p>
                  <ul className="space-y-2 text-sm">
                    <li>• 初始供應：10 億 CAI</li>
                    <li>• 年通脹率：5%</li>
                    <li>• 質押獎勵：35%/年</li>
                    <li>• 銷毀機制：50% 交易費用</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold mb-3">用途</p>
                  <ul className="space-y-2 text-sm">
                    <li>• 交易手續費支付</li>
                    <li>• 治理投票</li>
                    <li>• 質押和獎勵</li>
                    <li>• 流動性挖礦</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 7 */}
            <section id="roadmap" className="bg-slate-700/50 border border-slate-600/50 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4">7. 路線圖</h2>
              <div className="space-y-3">
                {[
                  { quarter: 'Q1 2025', items: ['MVP 發布', '100K 用戶'] },
                  { quarter: 'Q2 2025', items: ['$5M 融資', '機構支持'] },
                  { quarter: 'Q3 2025', items: ['全球擴展', '1M 用戶'] },
                  { quarter: 'Q4 2025', items: ['DEX 集成', '跨鏈部署'] }
                ].map((item) => (
                  <div key={item.quarter} className="p-3 bg-slate-600/50 rounded-lg flex items-start gap-4">
                    <span className="text-cyan-400 font-bold whitespace-nowrap">{item.quarter}</span>
                    <ul className="text-sm text-gray-300">
                      {item.items.map((i) => (
                        <li key={i}>• {i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 8 */}
            <section id="financials" className="bg-slate-700/50 border border-slate-600/50 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-4">8. 財務預測</h2>
              <div className="space-y-4 text-gray-300">
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { year: '2025', revenue: '$2.5M', profit: '-$1M' },
                    { year: '2026', revenue: '$15M', profit: '$3M' },
                    { year: '2027', revenue: '$50M', profit: '$15M' }
                  ].map((item) => (
                    <div key={item.year} className="p-4 bg-slate-600/50 rounded-lg text-center">
                      <p className="font-bold text-lg mb-2">{item.year}</p>
                      <p className="text-sm mb-2">營收: {item.revenue}</p>
                      <p className="text-sm">利潤: {item.profit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* CTA */}
          <div className="mt-12 p-8 bg-gradient-to-r from-cyan-900/30 to-purple-900/30 border border-cyan-500/30 rounded-lg text-center">
            <h2 className="text-2xl font-bold mb-4">準備投資嗎？</h2>
            <p className="text-gray-300 mb-6">
              加入 CryptoAI 的投資者社區，成為未來加密交易的一部分
            </p>
            <Link
              href="/invest"
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition inline-block"
            >
              開始投資
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
