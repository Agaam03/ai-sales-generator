import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatedHeading } from './components/AnimatedHeading';
import { FadeIn } from './components/FadeIn';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-black text-white font-sans overflow-x-hidden">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center">
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-8 right-8 text-white p-2"
          >
            <X size={32} />
          </button>
          <div className="flex flex-col items-center gap-8 text-2xl font-light">
            <a href="#" className="hover:text-gray-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Story</a>
            <a href="#" className="hover:text-gray-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Investing</a>
            <a href="#" className="hover:text-gray-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Building</a>
            <a href="#" className="hover:text-gray-300 transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Advisory</a>
          </div>
        </div>
      )}

      {/* Hero Section Container */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4"
        />

        {/* Navbar */}
        <nav className="absolute top-0 left-0 w-full z-50 px-6 md:px-12 lg:px-16 pt-6">
          <div className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between">
            <div className="text-2xl font-semibold tracking-tight">VEX</div>
            
            <div className="hidden md:flex items-center gap-8 text-sm">
              <a href="#" className="hover:text-gray-300 transition-colors">Story</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Investing</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Building</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Advisory</a>
            </div>

            <div className="flex items-center gap-4">
              <button className="hidden md:block bg-white text-black px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                Start a Chat
              </button>
              <button 
                className="md:hidden text-white p-1"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 w-full h-screen px-6 md:px-12 lg:px-16 flex flex-col justify-end pb-12 lg:pb-16 pointer-events-none">
          <div className="lg:grid lg:grid-cols-2 lg:items-end gap-12 w-full">
            {/* Left Column */}
            <div className="pointer-events-auto flex flex-col">
              <AnimatedHeading
                text={"Shaping tomorrow\nwith vision and action."}
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal mb-4"
                style={{ letterSpacing: '-0.04em' }}
              />
              
              <FadeIn delay={800} duration={1000} className="mb-5">
                <p className="text-base md:text-lg text-gray-300 max-w-xl">
                  We back visionaries and craft ventures that define what comes next.
                </p>
              </FadeIn>

              <FadeIn delay={1200} duration={1000}>
                <div className="flex flex-wrap gap-4">
                  <button className="hidden md:block bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                    Start a Chat
                  </button>
                  <button className="liquid-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition-colors duration-300">
                    Explore Now
                  </button>
                </div>
              </FadeIn>
            </div>

            {/* Right Column */}
            <div className="pointer-events-auto hidden lg:flex justify-end lg:justify-end mt-12 lg:mt-0">
              <FadeIn delay={1400} duration={1000}>
                <div className="liquid-glass border border-white/20 px-6 py-3 rounded-xl whitespace-nowrap">
                  <span className="text-lg md:text-xl lg:text-2xl font-light">
                    Investing. Building. Advisory.
                  </span>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Second Section: Content Layer */}
      <section className="relative z-10 w-full bg-neutral-950 py-24 px-6 md:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-light mb-12 tracking-tight">Our Focus</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
              <h3 className="text-xl font-medium mb-4 tracking-tight">Investing</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                Capital and strategic support for the next generation of visionary ideas and industry leaders. We believe in founders who challenge the status quo.
              </p>
            </div>
            <div className="p-8 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
              <h3 className="text-xl font-medium mb-4 tracking-tight">Building</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                Incubating ideas from inception to scale with our in-house expertise. We are hands-on builders committed to crafting exceptional products.
              </p>
            </div>
            <div className="p-8 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300">
              <h3 className="text-xl font-medium mb-4 tracking-tight">Advisory</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                Partnering with founders to navigate complex growth and strategy hurdles. Our network and experience help accelerate your trajectory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Third Section: Footer */}
      <footer className="w-full bg-black py-12 px-6 md:px-12 lg:px-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-semibold tracking-tight">VEX</div>
          <div className="flex items-center gap-6 text-sm text-gray-500 font-light">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <p className="text-sm text-gray-600 font-light">© 2026 VEX. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
