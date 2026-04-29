import React from 'react';
import { VideoBackground } from './ui/video-background';

export function Stats() {
  return (
    <section className="relative w-full overflow-hidden bg-transparent py-32 px-6">
      {/* Background Video desaturated */}
      <VideoBackground 
        src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
        isDesaturated
      />
      
      {/* Fades */}
      <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-[#050505] to-transparent z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-[#050505] to-transparent z-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <div className="liquid-glass rounded-3xl p-12 md:p-16 w-full">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
            
            <div className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white drop-shadow-md">
                200+
              </span>
              <span className="text-white/60 font-body font-light text-sm">
                Sites launched
              </span>
            </div>
            
            <div className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white drop-shadow-md">
                98%
              </span>
              <span className="text-white/60 font-body font-light text-sm">
                Client satisfaction
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white drop-shadow-md">
                3.2x
              </span>
              <span className="text-white/60 font-body font-light text-sm">
                More conversions
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white drop-shadow-md">
                5 days
              </span>
              <span className="text-white/60 font-body font-light text-sm">
                Average delivery
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
