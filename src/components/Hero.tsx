export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-8 left-20 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          AI 驅動的加密貨幣交易所
        </h1>
        
        <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          使用最先進的人工智能技術，進行更智能、更快速、更安全的加密貨幣交易
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-bold text-lg hover:shadow-lg hover:shadow-cyan-500/50 transition transform hover:scale-105">
            開始交易
          </button>
          <button className="px-8 py-4 border-2 border-cyan-500 rounded-full font-bold text-lg hover:bg-cyan-500/10 transition">
            瞭解更多
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          <div>
            <p className="text-3xl font-bold text-cyan-400">$2.5B</p>
            <p className="text-gray-400">交易額</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-purple-400">100K+</p>
            <p className="text-gray-400">活躍用戶</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-pink-400">24/7</p>
            <p className="text-gray-400">全天運營</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-cyan-400">99.99%</p>
            <p className="text-gray-400">可用性</p>
          </div>
        </div>
      </div>
    </section>
  );
}
