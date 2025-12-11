export default function Features() {
  const features = [
    {
      icon: '🤖',
      title: 'AI 交易助手',
      description: '基於機器學習的智能交易建議和自動執行'
    },
    {
      icon: '⚡',
      title: '超高速交易',
      description: '毫秒級延遲，確保您抓住每個市場機會'
    },
    {
      icon: '🔒',
      title: '企業級安全',
      description: '軍事級加密和多重簽名錢包保護'
    },
    {
      icon: '📊',
      title: '實時分析',
      description: '深度的市場數據和技術分析工具'
    },
    {
      icon: '💰',
      title: '低手續費',
      description: '行業最低的交易手續費和提現手續費'
    },
    {
      icon: '🌐',
      title: '全球覆蓋',
      description: '支持 150+ 個國家和地區的交易'
    }
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            強大的功能
          </h2>
          <p className="text-xl text-gray-400">
            為您打造最完善的加密貨幣交易體驗
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-lg bg-slate-700/50 border border-slate-600/50 hover:border-cyan-500/50 transition group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
