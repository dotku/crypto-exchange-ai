import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Tokenomics from '@/components/Tokenomics';
import Fundraising from '@/components/Fundraising';
import Team from '@/components/Team';
import News from '@/components/News';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Tokenomics />
      <Fundraising />
      <Team />
      <News />
      <Newsletter />
      <Footer />
    </main>
  );
}
