'use client';

import React, { useState, useEffect } from 'react';
import { Globe, Menu, X } from 'lucide-react';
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
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-6 md:py-6 transition-all duration-300">
      <div className={`max-w-6xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl border transition-all duration-300 ${
        scrolled 
          ? 'bg-black/80 backdrop-blur-md border-white/10 shadow-xl' 
          : 'bg-transparent border-transparent'
      }`}>
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-2.5 font-bold text-xl text-white">
            <div className="bg-white p-1 rounded-lg">
              <Globe className="text-black" size={20} />
            </div>
            <span className="tracking-tight">{data.brandName}</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {(data.navLinks || []).map((link, i) => (
              <a 
                key={i} 
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
                className="text-white/70 hover:text-white transition-colors text-sm font-medium"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6">
            <button className="text-white/80 text-sm font-medium hover:text-white transition-colors">Sign In</button>
            <button className="bg-white text-black rounded-xl px-6 py-2.5 text-sm font-bold hover:bg-gray-100 transition-all active:scale-95 shadow-lg">
              {data.cta || 'Get Started'}
            </button>
          </div>
          
          <button 
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-xl transition-colors" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black/95 backdrop-blur-2xl z-50 md:hidden transition-all duration-500 ${
        isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <div className="flex flex-col h-full p-8 pt-24">
          <div className="flex flex-col gap-6">
            {(data.navLinks || []).map((link, i) => (
              <a 
                key={i} 
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
                className="text-3xl font-bold text-white/90"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
          <div className="mt-auto pb-10 flex flex-col gap-4">
            <button className="w-full py-4 rounded-xl border border-white/20 text-white font-bold text-lg">Sign In</button>
            <button className="w-full py-4 rounded-xl bg-white text-black font-bold text-lg shadow-xl">
              {data.cta || 'Get Started'}
            </button>
          </div>
        </div>
        <button 
          className="absolute top-8 right-8 text-white p-2 hover:bg-white/10 rounded-xl"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
      </div>
    </nav>
  );
}
