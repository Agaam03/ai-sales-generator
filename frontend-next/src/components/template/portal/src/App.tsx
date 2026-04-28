import React, { useState } from 'react';
import { 
  Search, 
  User, 
  Menu, 
  X, 
  Star, 
  Clock, 
  Calendar, 
  Play, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Movies", delay: 100 },
    { name: "TV Series", delay: 150 },
    { name: "Editor's Pick", delay: 200 },
    { name: "Interviews", delay: 250 },
    { name: "User Reviews", delay: 300 },
  ];

  return (
    <div className="relative min-h-screen w-full bg-black text-white font-sans flex flex-col">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4"
      />

      {/* Bottom Blur Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-[1] backdrop-blur-3xl"
        style={{
          WebkitMaskImage: 'linear-gradient(to top, black 0%, transparent 45%)',
          maskImage: 'linear-gradient(to top, black 0%, transparent 45%)'
        }}
      />

      {/* Content Container (z-index 10) */}
      <div className="relative z-10 flex flex-col w-full">
        
        {/* Header Section */}
        <header className="w-full flex flex-col min-h-screen">
          <nav className="relative z-50 flex justify-between items-center px-4 sm:px-6 md:px-12 py-4 md:py-6">
          {/* Logo */}
          <div 
            className="text-xl md:text-2xl font-bold tracking-tighter animate-blur-fade-up h-8 md:h-10 flex items-center" 
            style={{ animationDelay: '0ms' }}
          >
            CINEMATIC
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href="#"
                className="text-sm font-medium tracking-wide text-white hover:text-gray-300 transition-colors animate-blur-fade-up"
                style={{ animationDelay: `${link.delay}ms` }}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3 md:gap-4">
            <button 
              className="hidden sm:flex items-center gap-2 rounded-full liquid-glass px-4 md:px-6 py-2 text-sm font-medium animate-blur-fade-up transition-opacity hover:opacity-80"
              style={{ animationDelay: '350ms' }}
            >
              <Search size={18} />
              <span>Search</span>
            </button>
            <button 
              className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full liquid-glass animate-blur-fade-up transition-opacity hover:opacity-80"
              style={{ animationDelay: '400ms' }}
              aria-label="Profile"
            >
              <User size={18} />
            </button>
            <button
              className="lg:hidden relative flex items-center justify-center w-10 h-10 rounded-full liquid-glass text-orange-500 animate-blur-fade-up transition-opacity hover:opacity-80"
              style={{ animationDelay: '350ms' }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
            >
              <Menu 
                size={18} 
                className={`absolute transition-all duration-500 ease-out ${isMobileMenuOpen ? 'rotate-180 opacity-0 scale-50' : 'rotate-0 opacity-100 scale-100'}`} 
              />
              <X 
                size={18} 
                className={`absolute transition-all duration-500 ease-out ${isMobileMenuOpen ? 'rotate-0 opacity-100 scale-100' : '-rotate-180 opacity-0 scale-50'}`} 
              />
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div 
          className={`absolute lg:hidden top-[72px] left-0 right-0 mx-4 sm:mx-6 z-40 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 ease-out ${
            isMobileMenuOpen 
              ? 'translate-y-0 opacity-100 pointer-events-auto' 
              : '-translate-y-4 opacity-0 pointer-events-none'
          }`}
        >
          <div className="flex flex-col p-4 gap-1">
            {navLinks.map((link, idx) => (
              <div
                key={link.name}
                style={{
                  transitionDelay: isMobileMenuOpen ? `${idx * 50}ms` : '0ms',
                  transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-10px)',
                  opacity: isMobileMenuOpen ? 1 : 0,
                  transition: 'all 500ms ease-out'
                }}
              >
                <a
                  href="#"
                  className="block text-sm font-medium text-orange-500 hover:text-orange-400 py-3 px-3 rounded-lg transition-colors"
                >
                  {link.name}
                </a>
              </div>
            ))}
          </div>
          
          <div 
            className="sm:hidden p-4 flex flex-col gap-3"
            style={{
              transitionDelay: isMobileMenuOpen ? `250ms` : '0ms',
              transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-10px)',
              opacity: isMobileMenuOpen ? 1 : 0,
              transition: 'all 500ms ease-out'
            }}
          >
            <button className="flex items-center gap-3 w-full rounded-lg bg-transparent px-4 py-3 text-sm font-medium text-orange-500 transition-colors hover:bg-orange-500/10">
              <Search size={18} />
              <span>Search</span>
            </button>
            <button className="flex items-center gap-3 w-full rounded-lg bg-transparent px-4 py-3 text-sm font-medium text-orange-500 transition-colors hover:bg-orange-500/10">
              <User size={18} />
              <span>Profile</span>
            </button>
          </div>
        </div>

        {/* Hero Content */}
        <div className="flex-1 flex flex-col justify-end px-4 sm:px-6 md:px-12 pb-8 md:pb-16 z-10 w-full mx-auto">
          <div className="flex flex-col md:flex-row items-end gap-8 justify-between w-full">
            
            {/* Left side */}
            <div className="flex-1 w-full relative">
              {/* Metadata */}
              <div 
                className="flex flex-wrap items-center gap-3 sm:gap-6 mb-6 md:mb-8 text-xs sm:text-sm animate-blur-fade-up"
                style={{ animationDelay: '300ms' }}
              >
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" />
                  <span className="font-medium">8.7/10 IMDB</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-white/30 hidden sm:block"></div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>132 min</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-white/30 hidden sm:block"></div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>April, 2025</span>
                </div>
              </div>

              {/* Title */}
              <h1 
                className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-[-0.04em] leading-[0.9] mb-4 md:mb-8 animate-blur-fade-up"
                style={{ animationDelay: '400ms' }}
              >
                Step Through.<br/>Work Smarter.
              </h1>

              {/* Description */}
              <p 
                className="text-base sm:text-lg md:text-xl text-gray-400 mb-6 md:mb-12 max-w-2xl leading-relaxed animate-blur-fade-up"
                style={{ animationDelay: '500ms' }}
              >
                A voyage through forgotten realms, where past and future intertwine.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <button 
                  className="group flex items-center justify-center gap-2 bg-white text-black rounded-full font-semibold px-6 sm:px-8 py-2.5 sm:py-3 transition-colors hover:bg-gray-200 animate-blur-fade-up text-sm sm:text-base"
                  style={{ animationDelay: '600ms' }}
                >
                  <Play size={20} className="fill-black" />
                  <span>Watch Now</span>
                </button>
                <button 
                  className="flex items-center justify-center rounded-full font-semibold liquid-glass px-6 sm:px-8 py-2.5 sm:py-3 transition-opacity hover:opacity-80 animate-blur-fade-up text-sm sm:text-base text-white"
                  style={{ animationDelay: '700ms' }}
                >
                  Learn More
                </button>
              </div>
            </div>

          </div>
        </div>
        </header>

        {/* Content Section */}
        <section className="w-full bg-black/80 backdrop-blur-xl px-4 sm:px-6 md:px-12 py-16 lg:py-24 border-t border-white/5 relative z-20">
          <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
            <div className="flex-1 space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">The Vision Behind The Architecture</h2>
              <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
                Step into a world where the boundaries of time and space are reimagined. "Step Through. Work Smarter." explores the intricate threads that connect our past decisions to our future realities.
              </p>
              <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
                Filmed on location in stunning forgotten landscapes and featuring cutting-edge visual effects, this cinematic experience challenges everything you know about reality and structural design.
              </p>
              <button className="rounded-full liquid-glass px-8 py-3 text-white font-medium hover:opacity-80 transition-opacity mt-4 inline-block">
                Read the Synopsis
              </button>
            </div>
            <div className="flex-1 w-full grid grid-cols-2 gap-4">
               <div className="w-full aspect-[4/5] rounded-2xl bg-gray-900 border border-white/10 mt-8 relative overflow-hidden group">
                 <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800" alt="Cinematic Architecture" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/40 to-transparent pointer-events-none"></div>
               </div>
               <div className="w-full aspect-[4/5] rounded-2xl bg-gray-900 border border-white/10 -mt-8 relative overflow-hidden group">
                 <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800" alt="Forgotten Realms" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" referrerPolicy="no-referrer" />
                 <div className="absolute inset-0 bg-gradient-to-bl from-blue-500/40 to-transparent pointer-events-none"></div>
               </div>
            </div>
          </div>
        </section>

        {/* Footer Section */}
        <footer className="w-full bg-[#050505] border-t border-white/10 px-4 sm:px-6 md:px-12 py-12 relative z-20">
          <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-xl font-bold tracking-tighter">
              CINEMATIC
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
            </div>
            <div className="text-sm text-gray-500">
              &copy; 2026 Cinematic. All rights reserved.
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
