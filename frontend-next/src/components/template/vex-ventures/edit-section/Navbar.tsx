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
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300">
      <div className={`max-w-[1440px] mx-auto flex items-center justify-between px-6 py-3 rounded-2xl border transition-all duration-300 ${
        scrolled 
          ? 'bg-black/90 backdrop-blur-xl border-white/20 shadow-2xl' 
          : 'bg-white/5 backdrop-blur-md border-white/10'
      }`}>
        <div className="text-2xl font-black tracking-tighter text-white uppercase">
          {data.brandName}
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10">
          {(data.navLinks || []).map((link, i) => (
            <a 
              key={i} 
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
              className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-white transition-all"
            >
              {link}
            </a>
          ))}
          <button className="bg-white text-black px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gray-200 transition-all active:scale-95 shadow-lg">
            {data.cta}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2 hover:bg-white/10 rounded-xl transition-colors" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-black z-50 md:hidden transition-all duration-500 ease-in-out ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full p-10 pt-24">
          <div className="flex flex-col gap-8">
            {(data.navLinks || []).map((link, i) => (
              <a 
                key={i} 
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
                className="text-6xl font-black tracking-tighter text-white/40 hover:text-white transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
          <div className="mt-auto pb-10">
            <button className="w-full py-6 rounded-2xl bg-white text-black text-xl font-black uppercase tracking-widest shadow-2xl">
              {data.cta}
            </button>
          </div>
        </div>
        <button 
          className="absolute top-8 right-8 text-white p-2 hover:bg-white/10 rounded-xl transition-colors"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
      </div>
    </nav>
  );
}
