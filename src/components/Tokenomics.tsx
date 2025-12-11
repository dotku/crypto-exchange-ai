export default function Tokenomics() {
  return (
    <section id="tokenomics" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            代幣經濟學
          </h2>
          <p className="text-xl text-gray-400">
            CAI 代幣 - 平台治理和獎勵的核心
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="space-y-6">
              <div className="p-4 rounded-lg bg-slate-700/50 border border-slate-600/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">初始供應量</span>
                  <span className="text-cyan-400">1,000,000,000 CAI</span>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-slate-700/50 border border-slate-600/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">代幣符號</span>
                  <span className="text-purple-400">CAI</span>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-slate-700/50 border border-slate-600/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">區塊鏈</span>
                  <span className="text-pink-400">以太坊 & Polygon</span>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-slate-700/50 border border-slate-600/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">IDO 價格</span>
                  <span className="text-cyan-400">$0.05</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold">代幣分配</h3>
            <div className="space-y-3">
              {[
                { label: '社區交易獎勵', value: '30%', color: 'bg-cyan-500' },
                { label: '開發團隊', value: '20%', color: 'bg-purple-500' },
                { label: '投資者', value: '25%', color: 'bg-pink-500' },
                { label: '流動性', value: '15%', color: 'bg-blue-500' },
                { label: '行銷推廣', value: '10%', color: 'bg-green-500' }
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span>{item.label}</span>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className={`${item.color} h-2 rounded-full`} style={{width: item.value}}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="p-6 rounded-lg bg-slate-700/50 border border-slate-600/50 text-center">
            <p className="text-3xl font-bold text-cyan-400 mb-2">10%</p>
            <p className="text-gray-400">交易手續費折扣</p>
          </div>
          <div className="p-6 rounded-lg bg-slate-700/50 border border-slate-600/50 text-center">
            <p className="text-3xl font-bold text-purple-400 mb-2">年 35%</p>
            <p className="text-gray-400">質押獲利</p>
          </div>
          <div className="p-6 rounded-lg bg-slate-700/50 border border-slate-600/50 text-center">
            <p className="text-3xl font-bold text-pink-400 mb-2">無限</p>
            <p className="text-gray-400">治理投票權</p>
          </div>
        </div>
      </div>
    </section>
  );
}
