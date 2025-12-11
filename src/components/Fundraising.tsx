export default function Fundraising() {
  const milestones = [
    {
      amount: '$100K',
      goal: '開發 MVP',
      status: '已完成',
      progress: 100
    },
    {
      amount: '$500K',
      goal: '產品開發和安全審計',
      status: '進行中',
      progress: 75
    },
    {
      amount: '$1M',
      goal: '全球市場推廣',
      status: '籌備中',
      progress: 0
    },
    {
      amount: '$5M',
      goal: '機構投資者融資',
      status: '計劃中',
      progress: 0
    }
  ];

  const investors = [
    {
      name: '頂級風投基金',
      amount: '$300K',
      date: '2025-10月'
    },
    {
      name: '天使投資者',
      amount: '$150K',
      date: '2025-09月'
    },
    {
      name: '加密社區',
      amount: '$50K',
      date: '2025-08月'
    }
  ];

  return (
    <section id="fundraising" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto">
        {/* Main Fundraising Goal */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            我們正在籌集 $1,000,000
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            用於加速全球擴展和產品創新
          </p>

          {/* Progress Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex justify-between mb-3 text-sm">
              <span className="text-gray-400">已籌集</span>
              <span className="font-semibold">$500,000 / $1,000,000 (50%)</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
              <div className="h-full w-1/2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full"></div>
            </div>
          </div>

          <button className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition">
            現在投資
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Milestones */}
          <div>
            <h3 className="text-2xl font-bold mb-6">融資里程碑</h3>
            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-slate-700/50 border border-slate-600/50"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-bold text-lg">{milestone.amount}</p>
                      <p className="text-gray-400 text-sm">{milestone.goal}</p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                      milestone.status === '已完成' ? 'bg-green-500/20 text-green-400' :
                      milestone.status === '進行中' ? 'bg-cyan-500/20 text-cyan-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {milestone.status}
                    </span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600"
                      style={{width: `${milestone.progress}%`}}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Investors */}
          <div>
            <h3 className="text-2xl font-bold mb-6">支持者</h3>
            <div className="space-y-4 mb-8">
              {investors.map((investor, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-slate-700/50 border border-slate-600/50 hover:border-cyan-500/50 transition"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold">{investor.name}</p>
                      <p className="text-gray-400 text-sm">{investor.date}</p>
                    </div>
                    <p className="text-cyan-400 font-bold">{investor.amount}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-lg bg-gradient-to-r from-cyan-900/30 to-purple-900/30 border border-cyan-500/30">
              <p className="font-semibold mb-3">📈 為什麼投資 CryptoAI？</p>
              <ul className="text-sm text-gray-300 space-y-2">
                <li>✓ AI 交易準確率高達 87%</li>
                <li>✓ 月活躍用戶增長 50%</li>
                <li>✓ 已獲得香港牌照</li>
                <li>✓ 年化收益率 35%+</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Use of Funds */}
        <div className="bg-slate-700/30 border border-slate-600/50 rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold mb-8">資金使用計劃</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '🔧',
                title: '產品開發',
                amount: '$400,000',
                items: ['AI 算法優化', '移動應用增強', '安全基礎設施']
              },
              {
                icon: '📢',
                title: '市場推廣',
                amount: '$350,000',
                items: ['全球市場拓展', '品牌推廣', '社區建設']
              },
              {
                icon: '🏢',
                title: '運營與團隊',
                amount: '$250,000',
                items: ['技術人才招聘', '合規與法律', '客戶支持']
              }
            ].map((item, index) => (
              <div key={index} className="p-4 rounded-lg bg-slate-700/50 border border-slate-600/50">
                <p className="text-3xl mb-2">{item.icon}</p>
                <p className="font-bold text-lg mb-1">{item.title}</p>
                <p className="text-cyan-400 font-semibold mb-4">{item.amount}</p>
                <ul className="text-sm text-gray-400 space-y-1">
                  {item.items.map((subitem, idx) => (
                    <li key={idx}>• {subitem}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Investment Options */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-center">投資方案</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: '天使投資',
                min: '$10,000',
                benefit: '享受 20% 額外代幣獎勵',
                highlight: false
              },
              {
                name: '機構投資',
                min: '$100,000',
                benefit: '獲得董事會觀察員席位',
                highlight: true
              },
              {
                name: '社區投資',
                min: '$1,000',
                benefit: '享受 10% 交易手續費折扣',
                highlight: false
              }
            ].map((option, index) => (
              <div
                key={index}
                className={`p-6 rounded-lg border transition ${
                  option.highlight
                    ? 'bg-gradient-to-b from-cyan-500/20 to-purple-500/20 border-cyan-500/50 transform scale-105'
                    : 'bg-slate-700/50 border-slate-600/50 hover:border-cyan-500/50'
                }`}
              >
                <h4 className="text-xl font-bold mb-4">{option.name}</h4>
                <p className="text-2xl font-bold text-cyan-400 mb-4">
                  {option.min}+
                </p>
                <p className="text-gray-300 mb-6">{option.benefit}</p>
                <button className={`w-full py-2 rounded-full font-semibold transition ${
                  option.highlight
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:shadow-lg hover:shadow-cyan-500/50'
                    : 'border border-cyan-500 hover:bg-cyan-500/10'
                }`}>
                  了解更多
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
