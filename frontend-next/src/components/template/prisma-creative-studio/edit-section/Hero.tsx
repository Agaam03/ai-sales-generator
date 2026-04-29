'use client';

import React from 'react';
import { ArrowRight, Menu } from "lucide-react";
import { motion } from "motion/react";
import type { StructuredSalesData } from '../../../../types';
import { WordsPullUp } from '../lib/animations';

interface HeroProps {
  data: StructuredSalesData;
}

export default function Hero({ data }: HeroProps) {
  return (
    <section className="h-screen p-4 md:p-6 w-full relative text-[#E1E0CC] bg-black">
      <div className="w-full h-full relative rounded-[2rem] overflow-hidden bg-[#101010]">
        {data.heroImage ? (
          <img 
            src={data.heroImage} 
            alt={data.brandName} 
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <video 
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover" 
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />
        
        {/* Navbar */}
        <nav className="absolute top-0 left-1/2 -translate-x-1/2 bg-black rounded-b-2xl md:rounded-b-3xl px-6 py-1.5 md:py-2 md:px-8 z-10 flex items-center justify-center gap-6 md:gap-12 lg:gap-14 w-max max-w-[95vw] overflow-x-auto no-scrollbar">
          {(data.navLinks || ["Our story", "Workshops", "Programs", "Inquiries"]).map((item) => (
            <a 
              key={item} 
              href="#" 
              className="text-[10px] sm:text-xs md:text-sm whitespace-nowrap transition-colors text-[rgba(225,224,204,0.8)] hover:text-[#E1E0CC]"
            >
              {item}
            </a>
          ))}
        </nav>
        
        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end">
            <div className="lg:col-span-8 group relative">
              <WordsPullUp 
                text={data.brandName || "Prisma"} 
                showAsterisk 
                className="text-[15vw] sm:text-[12vw] md:text-[10vw] lg:text-[8vw] xl:text-[7vw] font-medium leading-[0.85] tracking-[-0.07em] text-[#E1E0CC]" 
              />
            </div>
            <div className="lg:col-span-4 pb-4 md:pb-8 flex flex-col items-start lg:items-start">
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-[rgba(222,219,200,0.7)] text-xs sm:text-sm md:text-base leading-[1.2] mb-8 max-w-md w-full"
              >
                {data.headline || "Prisma is a worldwide network of visual artists bound not by status but by passion."}
              </motion.p>
              <motion.button 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group/btn inline-flex items-center gap-2 bg-[#DEDBC8] text-black font-medium text-sm sm:text-base rounded-full pl-6 pr-1.5 py-1.5 hover:gap-3 transition-all duration-300 cursor-pointer"
              >
                {data.cta || "Join the lab"}
                <div className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center group-hover/btn:scale-110 transition-transform duration-300 ml-1">
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#E1E0CC]" />
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
