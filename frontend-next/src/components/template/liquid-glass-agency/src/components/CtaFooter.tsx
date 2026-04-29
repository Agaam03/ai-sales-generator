import React from 'react';
import { VideoBackground } from './ui/video-background';

export function CtaFooter() {
  return (
    <section className="relative w-full overflow-hidden bg-transparent pt-32 pb-8 px-6 flex flex-col items-center">
      {/* Background Video */}
      <VideoBackground 
        src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
      />
      
      {/* Fades */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-[#050505] to-transparent z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-[#050505] to-transparent z-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center w-full max-w-4xl mx-auto flex-1">
        
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white leading-[0.85] mb-6">
          Your next website starts here.
        </h2>
        
        <p className="text-white/60 font-body font-light text-sm md:text-base max-w-md mx-auto mb-10">
          Book a free strategy call. See what AI-powered design can do. No commitment, no pressure. Just possibilities.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mb-24">
          <button className="liquid-glass-strong rounded-full px-6 py-3 text-white font-body font-medium hover:scale-105 transition-transform duration-300">
            Book a Call
          </button>
          <button className="bg-white text-black rounded-full px-6 py-3 font-body font-medium hover:bg-white/90 transition-colors">
            View Pricing
          </button>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-8 border-t border-white/10 w-full flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs font-body font-light">
            &copy; 2026 Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Contact'].map(link => (
              <a key={link} href="#" className="text-white/40 text-xs font-body font-light hover:text-white/80 transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
