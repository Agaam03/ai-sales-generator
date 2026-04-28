/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FadingVideo } from './components/FadingVideo';
import { BlurText } from './components/BlurText';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-6 sm:top-8 left-0 right-0 px-6 lg:px-16 z-50 flex flex-col pointer-events-auto">
      <div className="flex flex-row items-center justify-between w-full">
        <div className="w-12 h-12 liquid-glass flex-shrink-0 rounded-full flex items-center justify-center">
          <span className="font-heading italic text-3xl lowercase leading-none mt-1 text-white">a</span>
        </div>

        <div className="hidden lg:flex items-center p-1.5 liquid-glass rounded-full">
          {['Home', 'Voyages', 'Worlds', 'Innovation', 'Plan Launch'].map((link) => (
            <a key={link} href="#" className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors">
              {link}
            </a>
          ))}
          <button className="bg-white text-black px-4 py-2 text-sm font-medium rounded-full ml-2 flex items-center gap-1 whitespace-nowrap">
            Claim a Spot
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </button>
        </div>

        <div className="flex lg:hidden items-center liquid-glass rounded-full p-2">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white flex items-center justify-center p-1">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
               {isOpen ? (
                 <>
                   <line x1="18" y1="6" x2="6" y2="18" />
                   <line x1="6" y1="6" x2="18" y2="18" />
                 </>
               ) : (
                 <>
                   <line x1="3" y1="12" x2="21" y2="12" />
                   <line x1="3" y1="6" x2="21" y2="6" />
                   <line x1="3" y1="18" x2="21" y2="18" />
                 </>
               )}
            </svg>
          </button>
        </div>

        <div className="hidden lg:block w-12 h-12 invisible"></div>
      </div>

      <AnimatePresence>
        {isOpen && (
           <motion.div
             initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
             animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
             exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
             className="lg:hidden flex flex-col mt-4 p-5 liquid-glass-strong rounded-3xl gap-2 shadow-2xl"
           >
              {['Home', 'Voyages', 'Worlds', 'Innovation', 'Plan Launch'].map((link) => (
                <a key={link} href="#" className="px-4 py-3 text-lg font-medium text-white/90 font-body hover:text-white transition-colors border-b border-white/5 last:border-none" onClick={() => setIsOpen(false)}>
                  {link}
                </a>
              ))}
              <button className="bg-white text-black px-4 py-4 mt-2 text-base font-medium rounded-full flex items-center justify-center gap-2 shadow-lg">
                Claim a Spot
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </button>
           </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative w-full h-[100dvh] min-h-[700px] overflow-hidden flex flex-col items-center bg-black">
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
        className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
        style={{ width: "120%", height: "120%" }}
      />
      
      <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-center pt-24 pb-32 sm:pb-24 px-4 text-center">
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ ease: 'easeOut', duration: 0.8, delay: 0.4 }}
          className="hidden liquid-glass rounded-full sm:flex flex-col sm:flex-row items-center p-1 sm:pr-4 mb-6 gap-2 sm:gap-0"
        >
          <span className="bg-white text-black px-3 py-1 text-[10px] sm:text-xs font-semibold rounded-full sm:mr-3">New</span>
          <span className="text-[13px] sm:text-sm text-white/90 font-body px-3 sm:px-0 pb-1 sm:pb-0 text-center">Maiden Crewed Voyage to Mars Arrives 2026</span>
        </motion.div>

        <BlurText 
          text="Venture Past Our Sky Across the Universe" 
          className="text-[2.75rem] leading-[1] md:text-7xl lg:text-[5.5rem] font-heading italic text-white md:leading-[0.8] max-w-2xl text-center tracking-tight md:tracking-[-4px]"
        />

        <motion.p
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ ease: 'easeOut', duration: 0.8, delay: 0.8 }}
          className="mt-4 sm:mt-6 text-sm md:text-base text-white/90 max-w-2xl font-body font-light leading-relaxed md:leading-tight px-2 sm:px-0"
        >
          Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering bring deep-space exploration within reach—secure and extraordinary.
        </motion.p>

        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ ease: 'easeOut', duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-8 sm:mt-6 select-none w-full sm:w-auto px-4 sm:px-0"
        >
          <button className="w-full sm:w-auto justify-center liquid-glass-strong rounded-full px-5 py-3 sm:py-2.5 text-sm font-medium text-white flex items-center gap-2 hover:bg-white/10 transition-colors">
            Start Your Voyage
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7" /><path d="M7 7h10v10" />
            </svg>
          </button>
        </motion.div>

      </div>

    </section>
  );
}

function CapabilitiesSection() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden flex flex-col bg-black">
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      
      <div className="relative z-10 px-6 sm:px-8 md:px-16 lg:px-20 pt-20 sm:pt-24 pb-10 flex flex-col min-h-screen">
        <header className="mb-auto">
          <div className="text-sm font-body text-white/80 mb-6">// Capabilities</div>
          <h2 className="font-heading italic text-white text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-tight md:tracking-[-3px]">
            Production<br/>evolved
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {[
            {
              title: 'AI Scenery',
              desc: 'AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests.',
              icon: <path d="M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21H5Zm1-4h12l-3.75-5-3 4L9 13l-3 4Z" />,
              tags: ['Natural Context', 'Photo Realism', 'Infinite Settings', 'Eco-Vibe']
            },
            {
              title: 'Batch Production',
              desc: 'Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching.',
              icon: <path d="M4 6.47 5.76 10H20v8H4V6.47M22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.89-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4Z" />,
              tags: ['Scale Fast', 'Visual Consistency', 'Time Saver', 'Ready to Post']
            },
            {
              title: 'Smart Lighting',
              desc: 'Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight.',
              icon: <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1Zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7Z" />,
              tags: ['Ray Tracing', 'Physical Shadows', 'Studio Quality', 'Sunlight Sync']
            }
          ].map((card, idx) => (
            <div key={idx} className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col">
              <div className="flex items-start justify-between gap-4">
                <div className="w-11 h-11 liquid-glass rounded-[0.75rem] flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    {card.icon}
                  </svg>
                </div>
                <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
                  {card.tags.map(tag => (
                    <span key={tag} className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body whitespace-nowrap">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex-1"></div>
              <div className="mt-6">
                <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm text-white/90 font-body font-light leading-snug max-w-[32ch]">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="bg-black min-h-screen text-white font-body selection:bg-white/20 pb-20">
      <Navbar />
      <HeroSection />
      <CapabilitiesSection />
    </div>
  );
}
