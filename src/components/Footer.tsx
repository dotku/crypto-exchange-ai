import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-4">
              CryptoAI
            </h3>
            <p className="text-gray-400 text-sm">
              AI 驅動的加密貨幣交易所，改變交易方式
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">快速鏈接</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-white transition">首頁</Link></li>
              <li><Link href="#features" className="hover:text-white transition">功能</Link></li>
              <li><Link href="#tokenomics" className="hover:text-white transition">代幣</Link></li>
              <li><Link href="#team" className="hover:text-white transition">團隊</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">關於我們</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-white transition">關於</Link></li>
              <li><Link href="#" className="hover:text-white transition">博客</Link></li>
              <li><Link href="#" className="hover:text-white transition">職業機會</Link></li>
              <li><Link href="#" className="hover:text-white transition">聯絡我們</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">社交媒體</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-white transition">Twitter</Link></li>
              <li><Link href="#" className="hover:text-white transition">Discord</Link></li>
              <li><Link href="#" className="hover:text-white transition">Telegram</Link></li>
              <li><Link href="#" className="hover:text-white transition">LinkedIn</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2025 CryptoAI 交易所。保留所有權利。</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white transition">隱私政策</Link>
              <Link href="#" className="hover:text-white transition">服務條款</Link>
              <Link href="#" className="hover:text-white transition">Cookie 政策</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
