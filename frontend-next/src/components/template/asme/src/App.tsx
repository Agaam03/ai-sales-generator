import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Globe, Instagram, Twitter, Menu, X } from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const opacityRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const fadingOutRef = useRef(false);

  const animateOpacity = (target: number, duration: number, callback?: () => void) => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
    }

    const startOpacity = opacityRef.current;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      opacityRef.current = startOpacity + (target - startOpacity) * progress;

      if (videoRef.current) {
        videoRef.current.style.opacity = opacityRef.current.toString();
      }

      if (progress < 1) {
        rafIdRef.current = requestAnimationFrame(animate);
      } else {
        rafIdRef.current = null;
        if (callback) callback();
      }
    };

    rafIdRef.current = requestAnimationFrame(animate);
  };

  const handleLoadedData = () => {
    fadingOutRef.current = false;
    animateOpacity(0.6, 500);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    
    // Safety check in case duration is NaN or not full loaded
    if (isNaN(video.duration)) return;

    const timeLeft = video.duration - video.currentTime;

    if (timeLeft <= 0.55 && !fadingOutRef.current) {
      fadingOutRef.current = true;
      animateOpacity(0, 500);
    }
  };

  const handleEnded = () => {
    if (videoRef.current) {
      videoRef.current.style.opacity = "0";
      opacityRef.current = 0;
    }
    
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play();
        fadingOutRef.current = false;
        animateOpacity(0.6, 500);
      }
    }, 100);
  };

  // Clean up animation frames on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full bg-black overflow-x-hidden font-sans text-white">
      {/* Hero Section */}
      <div className="min-h-[768px] h-screen w-full relative flex flex-col">
        {/* Background Video */}
        <video
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4"
          className="absolute inset-0 w-full h-full object-cover translate-y-[17%] opacity-60 pointer-events-none"
          style={{ opacity: 0 }}
          muted
          playsInline
          autoPlay
          onLoadedData={handleLoadedData}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
        />

        {/* Navigation Bar */}
        <nav className="relative z-20 px-4 py-4 md:px-6 md:py-6 w-full">
          <div className="no-glass-on-mobile liquid-glass rounded-full px-2 py-2 md:px-6 md:py-3 flex items-center justify-between max-w-5xl mx-auto">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2 font-semibold text-lg">
                <Globe className="text-white bg-transparent" size={24} />
                <span>Asme</span>
              </div>
              
              <div className="hidden md:flex items-center gap-8">
                <a href="#" className="text-white/80 hover:text-white transition-colors text-sm font-medium">Features</a>
                <a href="#" className="text-white/80 hover:text-white transition-colors text-sm font-medium">Pricing</a>
                <a href="#" className="text-white/80 hover:text-white transition-colors text-sm font-medium">About</a>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-4">
                <button className="text-white text-sm font-medium">Sign Up</button>
                <button className="liquid-glass rounded-full px-6 py-2 text-sm font-medium">Login</button>
              </div>
              <button 
                className="md:hidden text-white hover:text-white/80 transition-colors p-2 border-0 outline-none relative z-[60]" 
                aria-label="Toggle menu"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          <div 
            className={`fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex flex-col items-center justify-center gap-8 transition-opacity duration-300 md:hidden ${
              isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            <a href="#" className="text-white text-2xl font-medium tracking-wide" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
            <a href="#" className="text-white text-2xl font-medium tracking-wide" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
            <a href="#" className="text-white text-2xl font-medium tracking-wide" onClick={() => setIsMobileMenuOpen(false)}>About</a>
            <div className="flex flex-col items-center gap-4 mt-8 w-full px-8">
              <button className="w-full max-w-[200px] border border-white/20 rounded-full px-6 py-3 text-white text-lg font-medium">Sign Up</button>
              <button className="w-full max-w-[200px] bg-white text-black rounded-full px-6 py-3 text-lg font-medium">Login</button>
            </div>
          </div>
        </nav>

        {/* Hero Content Area */}
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 md:px-6 text-center -translate-y-[5%] md:-translate-y-[10%]">
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl text-white mb-6 md:mb-8 tracking-tight leading-[1.1]"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Built for the curious
          </h1>
          
          <div className="max-w-xl w-full space-y-6">
            <div className="hidden md:flex no-glass-on-mobile liquid-glass border border-white/20 md:border-none rounded-full pl-6 pr-2 py-2 items-center gap-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent flex-1 outline-none text-white placeholder:text-white/40 text-base min-w-0"
              />
              <button aria-label="Submit" className="bg-white rounded-full p-2.5 md:p-3 text-black shrink-0 hover:bg-gray-200 transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
            
            <p className="text-white/70 text-sm leading-relaxed px-4 md:px-12">
              Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates.
            </p>
            
            <button className="no-glass-on-mobile border border-white/20 md:border-none liquid-glass rounded-full px-8 md:px-10 py-3 text-white text-sm font-medium hover:bg-white/10 transition-colors">
              Our Manifesto
            </button>
          </div>
        </main>
      </div>

      {/* CONTENT SECTION (Sesi isi) */}
      <section className="py-16 md:py-24 px-6 max-w-6xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl mb-6 tracking-tight leading-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
              Elegance in every interaction.
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-8">
              Our platform is designed to provide seamless experiences. We believe that technology should empower creativity without getting in the way. Focus on what matters, and let our tools handle the complexity.
            </p>
            <ul className="space-y-4">
              {[
                "Intuitive design tools",
                "Real-time collaboration",
                "Advanced analytics",
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                  <span className="text-white/90 text-lg">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden relative">
               <img 
                 src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop" 
                 alt="Abstract placeholder" 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / ACTION BOOSTER SECTION */}
      <section className="py-24 md:py-32 px-6 w-full relative z-10 border-t border-white/5 bg-gradient-to-b from-transparent to-white/[0.02]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl mb-6 tracking-tight" style={{ fontFamily: "'Instrument Serif', serif" }}>
            Ready to dive in?
          </h2>
          <p className="text-white/70 tracking-wide text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of creators who are already using our platform to build the future. Start for free today.
          </p>
          <button className="liquid-glass rounded-full px-12 py-4 text-white text-base md:text-lg font-medium hover:bg-white/10 transition-colors border border-white/20">
            Get Started For Free
          </button>
        </div>
      </section>

      {/* FOOTER SECTION (Sesi akhir footer) */}
      <footer className="pt-16 pb-12 px-6 border-t border-white/10 relative z-10 w-full bg-black">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2 font-semibold text-xl opacity-90">
            <Globe className="text-white bg-transparent" size={24} />
            <span>Asme</span>
          </div>
          
          <div className="flex justify-center gap-6">
            <button aria-label="Instagram" className="liquid-glass rounded-full p-4 text-white/70 hover:text-white hover:bg-white/10 transition-all border border-white/10">
              <Instagram size={20} />
            </button>
            <button aria-label="Twitter" className="liquid-glass rounded-full p-4 text-white/70 hover:text-white hover:bg-white/10 transition-all border border-white/10">
              <Twitter size={20} />
            </button>
            <button aria-label="Globe" className="liquid-glass rounded-full p-4 text-white/70 hover:text-white hover:bg-white/10 transition-all border border-white/10">
              <Globe size={20} />
            </button>
          </div>
          
          <div className="text-white/50 text-sm md:text-base">
            &copy; {new Date().getFullYear()} Asme Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
