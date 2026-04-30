'use client';

import React, { useState, useEffect } from 'react';
import { Search, Menu, X } from 'lucide-react';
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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
      scrolled ? 'bg-black/40 backdrop-blur-md py-3' : 'bg-transparent'
    }`}>
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        <div className="text-xl md:text-2xl font-black tracking-tighter text-white">
          {data.brandName?.toUpperCase()}
        </div>
        
        <div className="hidden lg:flex items-center gap-12">
          {(data.navLinks || []).map((link, i) => (
            <a 
              key={i} 
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
              className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors" 
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white transition-all">
            <Search size={14} className="opacity-60" /><span>Search</span>
          </button>
          <button 
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black z-50 lg:hidden transition-all duration-500 ease-out ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full p-10 pt-24">
          <div className="flex flex-col gap-8">
            {(data.navLinks || []).map((link, i) => (
              <a 
                key={i} 
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
                className="text-5xl font-black tracking-tighter text-white/90 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
          <div className="mt-auto pb-10">
            <button className="w-full py-5 rounded-full bg-white text-black font-black uppercase tracking-[0.2em] text-sm shadow-2xl">
              {data.cta || 'Get Started'}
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
