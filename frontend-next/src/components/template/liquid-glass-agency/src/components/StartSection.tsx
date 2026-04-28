import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { VideoBackground } from './ui/video-background';

export function StartSection() {
  return (
    <section id="process" className="relative w-full overflow-hidden bg-transparent py-32">
      {/* Background Video */}
      <VideoBackground 
        src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
        className="object-cover"
      />
      
      {/* Fades */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-[#050505] to-transparent z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-[#050505] to-transparent z-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 min-h-[500px] flex flex-col items-center justify-center text-center px-6">
        <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-6">
          How It Works
        </div>
        
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] mb-6">
          You dream it. We ship it.
        </h2>
        
        <p className="text-white/60 font-body font-light text-sm md:text-base max-w-md mx-auto mb-10">
          Share your vision. Our AI handles the rest&mdash;wireframes, design, code, launch. All in days, not quarters.
        </p>
        
        <button className="liquid-glass-strong rounded-full px-6 py-3 flex items-center gap-2 text-white font-body font-medium hover:scale-105 transition-transform duration-300">
          Get Started
          <ArrowUpRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
