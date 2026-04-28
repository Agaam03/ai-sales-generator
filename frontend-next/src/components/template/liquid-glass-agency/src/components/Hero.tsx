import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';
import { BlurText } from './ui/blur-text';
import { VideoBackground } from './ui/video-background';

export function Hero() {
  return (
    <section className="relative overflow-visible h-[1000px] w-full bg-transparent">
      {/* Background Video directly passing CloudFront MP4 */}
      <VideoBackground 
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4" 
        poster="/images/hero_bg.jpeg"
        className="object-cover"
      />
      
      {/* Overlays */}
      <div className="absolute inset-0 bg-[#050505]/5 z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[300px] bg-gradient-to-b from-transparent to-[#050505] z-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full pt-20 px-6 text-center">
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="liquid-glass rounded-full px-1 py-1 flex items-center gap-2 pr-4 mb-8"
        >
          <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold font-body uppercase tracking-wider">
            New
          </span>
          <span className="text-white text-sm font-body">Introducing AI-powered web design.</span>
        </motion.div>

        {/* Heading */}
        <BlurText 
          text="The Website Your Brand Deserves"
          className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-foreground leading-[0.8] max-w-2xl tracking-[-4px] mb-6"
          delay={100}
        />

        {/* Subtext */}
        <motion.p
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-sm md:text-base text-white/80 font-body font-light leading-tight max-w-lg mb-10"
        >
          Stunning design. Blazing performance. Built by AI, refined by experts. This is web design, wildly reimagined.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <button className="liquid-glass-strong rounded-full px-5 py-2.5 flex items-center gap-2 text-white font-body font-medium hover:scale-105 transition-transform duration-300">
            Get Started
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 text-white font-body font-medium px-4 py-2 hover:text-white/80 transition-colors">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white text-black pl-0.5">
              <Play className="w-4 h-4" fill="currentColor" />
            </span>
            Watch the Film
          </button>
        </motion.div>

        {/* Partners Bar */}
        <div className="mt-auto pb-8 pt-16 flex flex-col items-center w-full">
          <span className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-8">
            Trusted by the teams behind
          </span>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16 text-2xl md:text-3xl font-heading italic text-white/50 w-full max-w-4xl opacity-80 mix-blend-plus-lighter">
            <span>Stripe</span>
            <span>Vercel</span>
            <span>Linear</span>
            <span>Notion</span>
            <span>Figma</span>
          </div>
        </div>
      </div>
    </section>
  );
}
