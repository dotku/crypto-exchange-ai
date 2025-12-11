export default function Team() {
  const team = [
    {
      name: '李明',
      role: '首席執行官',
      bio: '前 Binance 產品總監，10 年加密貨幣行業經驗',
      avatar: '👔'
    },
    {
      name: '王芳',
      role: '首席技術官',
      bio: '斯坦福計算機博士，AI/ML 領域專家',
      avatar: '👨‍💻'
    },
    {
      name: '張海',
      role: '首席財務官',
      bio: '前高盛分析師，金融科技投資背景',
      avatar: '📊'
    },
    {
      name: '陳雨',
      role: '安全負責人',
      bio: '網絡安全博士，3 次 Bug Bounty 冠軍',
      avatar: '🔒'
    },
    {
      name: '周強',
      role: '產品負責人',
      bio: '前 Coinbase 用戶體驗設計師',
      avatar: '🎨'
    },
    {
      name: '林靜',
      role: '社區負責人',
      bio: '加密社區意見領袖，200K+ 粉絲',
      avatar: '👥'
    }
  ];

  return (
    <section id="team" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            核心團隊
          </h2>
          <p className="text-xl text-gray-400">
            來自全球頂級科技和金融公司的行業專家
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="p-6 rounded-lg bg-slate-700/50 border border-slate-600/50 hover:border-cyan-500/50 transition text-center group"
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition inline-block">
                {member.avatar}
              </div>
              <h3 className="text-xl font-semibold mb-1">
                {member.name}
              </h3>
              <p className="text-cyan-400 font-medium mb-3">
                {member.role}
              </p>
              <p className="text-gray-400 text-sm">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
