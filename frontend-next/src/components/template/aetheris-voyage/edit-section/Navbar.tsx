'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import type { StructuredSalesData } from '../../../../types';

interface NavbarProps {
  data: StructuredSalesData;
}

export default function Navbar({ data }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:py-6 transition-all duration-500">
      <div className={`max-w-7xl mx-auto flex items-center justify-between px-6 py-3 rounded-full border transition-all duration-500 ${
        scrolled 
          ? 'bg-black/60 backdrop-blur-2xl border-white/20 shadow-2xl' 
          : 'bg-white/5 backdrop-blur-md border-white/10 mt-2'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
            <span className="italic text-2xl lowercase text-white" style={{ fontFamily: "'Instrument Serif', serif" }}>
              {data.brandName?.[0]?.toLowerCase() || 'a'}
            </span>
          </div>
          <span className="text-xl italic text-white hidden sm:block" style={{ fontFamily: "'Instrument Serif', serif" }}>
            {data.brandName}
          </span>
        </div>

        {/* Links */}
        <div className="hidden lg:flex items-center gap-2 p-1 bg-white/5 rounded-full border border-white/5">
          {(data.navLinks || []).map((link, i) => (
            <a 
              key={i} 
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
              className="px-5 py-2 text-sm font-medium text-white/70 hover:text-white transition-all rounded-full hover:bg-white/10"
            >
              {link}
            </a>
          ))}
          <button className="bg-white text-black px-6 py-2 text-sm font-bold rounded-full ml-2 hover:bg-white/90 transition-all active:scale-95 shadow-lg">
            {data.cta}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-[#050505]/95 backdrop-blur-3xl z-50 lg:hidden transition-all duration-500 ease-in-out ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full p-10 pt-24">
          <div className="flex flex-col gap-10">
            {(data.navLinks || []).map((link, i) => (
              <a 
                key={i} 
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
                className="text-6xl italic text-white/40 hover:text-white transition-all"
                style={{ fontFamily: "'Instrument Serif', serif" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
          <div className="mt-auto pb-10">
            <button className="w-full py-6 rounded-full bg-white text-black text-2xl font-bold italic shadow-2xl" style={{ fontFamily: "'Instrument Serif', serif" }}>
              {data.cta}
            </button>
          </div>
        </div>
        <button 
          className="absolute top-8 right-8 text-white p-2"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
      </div>
    </nav>
  );
}
