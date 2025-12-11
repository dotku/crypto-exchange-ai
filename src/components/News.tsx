export default function News() {
  const news = [
    {
      date: '2025-12-10',
      title: 'CryptoAI 完成 $50 百萬 A 輪融資',
      description: '來自頂級風投的融資，將用於技術開發和市場擴展',
      category: '融資'
    },
    {
      date: '2025-12-05',
      title: '宣布與主流交易所的戰略合作',
      description: '整合流動性，為用戶提供更好的交易體驗',
      category: '合作'
    },
    {
      date: '2025-12-01',
      title: 'AI 交易算法準確率達 87%',
      description: '獨立測試確認，領先行業同類產品',
      category: '產品'
    },
    {
      date: '2025-11-25',
      title: '正式上線移動應用',
      description: '支持 iOS 和 Android，隨時隨地交易',
      category: '發布'
    },
    {
      date: '2025-11-20',
      title: '獲得香港虛擬資產交易牌照',
      description: '通過完整監管審查，獲得正式許可',
      category: '監管'
    },
    {
      date: '2025-11-15',
      title: 'Beta 版本用戶突破 10 萬',
      description: '社區反饋積極，準備全面公測',
      category: '里程碑'
    }
  ];

  return (
    <section id="news" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            最新動態
          </h2>
          <p className="text-xl text-gray-400">
            關注我們最新的發展進展和重要公告
          </p>
        </div>

        <div className="space-y-4">
          {news.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-lg bg-slate-700/50 border border-slate-600/50 hover:border-cyan-500/50 transition group cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-500">{item.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-cyan-400 transition">
                    {item.title}
                  </h3>
                  <p className="text-gray-400">
                    {item.description}
                  </p>
                </div>
                <div className="text-2xl group-hover:translate-x-2 transition">
                  →
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 border-2 border-cyan-500 rounded-full font-semibold hover:bg-cyan-500/10 transition">
            查看所有新聞
          </button>
        </div>
      </div>
    </section>
  );
}
