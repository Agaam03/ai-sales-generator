import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { Services } from '@/components/landing/Services';
import { FAQ } from '@/components/landing/FAQ';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen font-sans selection:bg-[var(--sage-accent)] selection:text-white">
      <Navbar />
      <Hero />
      <Features />
      <Services />
      <FAQ />
      <Footer />
    </div>
  );
}
