'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              CryptoAI
            </div>
          </Link>

          <nav className="hidden md:flex gap-8">
            <Link href="#features" className="text-gray-300 hover:text-white transition">
              功能
            </Link>
            <Link href="#how-it-works" className="text-gray-300 hover:text-white transition">
              工作方式
            </Link>
            <Link href="#tokenomics" className="text-gray-300 hover:text-white transition">
              代幣
            </Link>
            <Link href="#fundraising" className="text-gray-300 hover:text-white transition">
              籌款
            </Link>
            <Link href="#team" className="text-gray-300 hover:text-white transition">
              團隊
            </Link>
            <Link href="#news" className="text-gray-300 hover:text-white transition">
              新聞
            </Link>
            <Link href="/whitepaper" className="text-gray-300 hover:text-white transition">
              白皮書
            </Link>
          </nav>

          <div className="hidden md:flex gap-3">
            <Link href="/invest" className="px-4 py-2 border border-cyan-500 rounded-full text-sm hover:bg-cyan-500/10 transition">
              投資者
            </Link>
            <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition">
              立即加入
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="#features" className="text-gray-300 hover:text-white transition">
              功能
            </Link>
            <Link href="#how-it-works" className="text-gray-300 hover:text-white transition">
              工作方式
            </Link>
            <Link href="#tokenomics" className="text-gray-300 hover:text-white transition">
              代幣
            </Link>
            <Link href="#fundraising" className="text-gray-300 hover:text-white transition">
              籌款
            </Link>
            <Link href="#team" className="text-gray-300 hover:text-white transition">
              團隊
            </Link>
            <Link href="#news" className="text-gray-300 hover:text-white transition">
              新聞
            </Link>
            <Link href="/whitepaper" className="text-gray-300 hover:text-white transition">
              白皮書
            </Link>
            <Link href="/invest" className="w-full px-4 py-2 border border-cyan-500 rounded-full text-sm hover:bg-cyan-500/10 transition text-center">
              投資者
            </Link>
            <button className="w-full px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-semibold">
              立即加入
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
