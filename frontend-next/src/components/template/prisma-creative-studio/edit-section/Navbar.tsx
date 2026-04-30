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
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:py-6 transition-all duration-300">
      <div className={`max-w-5xl mx-auto flex items-center justify-between px-6 py-2.5 rounded-full border transition-all duration-300 ${
        scrolled 
          ? 'bg-black/90 backdrop-blur-md border-white/10 shadow-2xl' 
          : 'bg-black/40 backdrop-blur-sm border-white/5 shadow-xl'
      }`}>
        {/* Brand */}
        <div className="text-lg font-bold text-[#E1E0CC] tracking-tighter">
          {data.brandName}
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10">
          {(data.navLinks || []).map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
              className="text-[10px] font-bold uppercase tracking-[0.2em] transition-colors text-[rgba(225,224,204,0.6)] hover:text-[#E1E0CC]"
            >
              {item}
            </a>
          ))}
          <button className="bg-[#E1E0CC] text-black rounded-full px-5 py-2 text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all">
            {data.cta || 'Inquire'}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-[#E1E0CC] p-2" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 bg-black z-50 md:hidden transition-all duration-500 ease-in-out ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full p-10 pt-24">
          <div className="flex flex-col gap-8">
            {(data.navLinks || []).map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} 
                className="text-5xl font-bold tracking-tighter text-[#E1E0CC]/60 hover:text-[#E1E0CC]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
          <div className="mt-auto pb-10">
            <button className="w-full py-5 rounded-full bg-[#E1E0CC] text-black text-lg font-black uppercase tracking-widest">
              {data.cta || 'Inquire'}
            </button>
          </div>
        </div>
        <button 
          className="absolute top-8 right-8 text-[#E1E0CC] p-2"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
      </div>
    </nav>
  );
}
