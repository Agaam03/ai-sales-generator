import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans w-full">
      {/* Background Video */}
      <div className="fixed inset-0 w-full h-screen z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
            type="video/mp4"
          />
        </video>
        <div className="cinematic-bg"></div>
      </div>

      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 flex flex-row items-center justify-between px-6 py-6 md:px-12 md:py-8 w-full max-w-7xl mx-auto">
        <div className="text-3xl tracking-tight text-foreground font-heading relative z-50">
          Velorah<sup className="text-xs ml-0.5">®</sup>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm text-white transition-colors">Home</a>
          <a href="#" className="text-sm text-muted-foreground/60 hover:text-white transition-colors">Studio</a>
          <a href="#" className="text-sm text-muted-foreground/60 hover:text-white transition-colors">About</a>
          <a href="#" className="text-sm text-muted-foreground/60 hover:text-white transition-colors">Journal</a>
          <a href="#" className="text-sm text-muted-foreground/60 hover:text-white transition-colors">Reach Us</a>
        </nav>

        <button className="hidden md:block liquid-glass rounded-full px-6 py-2 text-sm font-medium hover:scale-[1.03] transition-transform">
          Begin Journey
        </button>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-foreground p-2 -mr-2 relative z-50 transition-transform active:scale-95"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu Dropdown */}
        <div className={`absolute top-0 left-0 w-full bg-background/95 backdrop-blur-xl border-b border-border/20 flex flex-col items-center pt-24 pb-12 gap-8 md:hidden shadow-2xl transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'}`}>
          <a href="#" className="text-lg text-white transition-colors">Home</a>
          <a href="#" className="text-lg text-muted-foreground/60 hover:text-white transition-colors">Studio</a>
          <a href="#" className="text-lg text-muted-foreground/60 hover:text-white transition-colors">About</a>
          <a href="#" className="text-lg text-muted-foreground/60 hover:text-white transition-colors">Journal</a>
          <a href="#" className="text-lg text-muted-foreground/60 hover:text-white transition-colors">Reach Us</a>
          <button className="liquid-glass rounded-full px-8 py-3 text-sm font-medium hover:scale-[1.03] transition-transform mt-4">
            Begin Journey
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 md:px-24 h-screen pt-20">
        <h1 className="animate-fade-rise text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-[-0.04em] max-w-4xl font-normal mb-6 md:mb-8 font-heading">
          Where <em className="text-muted-foreground/50 italic">dreams</em> rise<br />
          through the <em className="text-muted-foreground/50 italic">silence.</em>
        </h1>
        
        <p className="animate-fade-rise-delay text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed font-sans opacity-0">
          We're designing tools for deep thinkers, bold creators, and quiet rebels.
          Amid the chaos, we build digital spaces for sharp focus and inspired work.
        </p>

        <div className="animate-fade-rise-delay-2 mt-10 md:mt-12 opacity-0">
          <button className="liquid-glass rounded-full px-10 sm:px-12 py-4 sm:py-5 text-base sm:text-lg font-medium hover:scale-[1.03] cursor-pointer transition-transform">
            Begin Journey
          </button>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:translate-x-0 md:bottom-8 md:left-12 z-20 flex gap-3 md:gap-4 text-[10px] uppercase tracking-[0.2em] text-muted-foreground/40 whitespace-nowrap animate-fade-rise delay-1000 opacity-0">
          <span>Est. 2024</span>
          <span className="opacity-30">/</span>
          <span>Built for Focus</span>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative z-20 bg-background/90 backdrop-blur-3xl px-6 md:px-24 py-24 md:py-32 border-t border-white/5 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading mb-6 tracking-tight leading-[1.1]">The Art of Subtraction</h2>
              <p className="text-muted-foreground leading-relaxed text-lg md:text-xl mb-10 max-w-lg">
                We believe that less is more. By stripping away the unessential, we reveal the core truth of your project. Our approach is rooted in clarity, purpose, and deliberate design choices that elevate your brand.
              </p>
              <button className="flex items-center gap-3 text-white hover:text-muted-foreground transition-colors group font-medium tracking-wide">
                Learn more <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <div className="aspect-video relative overflow-hidden group rounded-md">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                alt="Minimalist workspace" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: 'Clarity', desc: 'Distilling complex ideas into simple, elegant solutions that resonate instantly and create lasting impact.' },
              { title: 'Focus', desc: 'Directing attention to what truly matters, creating spaces for deep work and undisturbed thought processes.' },
              { title: 'Purpose', desc: 'Every line of code and design choice has a reason, function, and aesthetic intention behind it.' }
            ].map(item => (
              <div key={item.title} className="p-8 md:p-10 border border-white/[0.08] rounded-3xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors relative overflow-hidden group">
                 <div className="absolute -inset-px bg-gradient-to-b from-white/[0.08] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                 <h3 className="text-3xl font-heading mb-4 relative z-10">{item.title}</h3>
                 <p className="text-muted-foreground leading-relaxed text-base relative z-10">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="relative z-20 border-t border-white/5 bg-background px-6 md:px-24 py-16 md:py-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
          <div>
            <div className="text-4xl tracking-tight text-foreground font-heading mb-4">
              Velorah<sup className="text-sm ml-1">®</sup>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
              Designing tools for deep thinkers, bold creators, and quiet rebels.
            </p>
          </div>
          
          <div className="flex gap-6 md:gap-10 text-sm text-muted-foreground">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-muted-foreground/50 uppercase tracking-[0.2em]">
          <span>© 2024 Velorah Studio. All rights reserved.</span>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
