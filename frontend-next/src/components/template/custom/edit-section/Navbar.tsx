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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
      scrolled ? 'bg-black/80 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="text-xl font-bold text-white tracking-tight">
          {data.brandName}
        </div>

        <div className="hidden md:flex items-center gap-8">
          {(data.navLinks || []).map((link, i) => (
            <a 
              key={i} 
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
              className="text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {link}
            </a>
          ))}
          <button className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-white/90 transition-all">
            {data.cta}
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-black z-50 md:hidden transition-all duration-500 ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full p-8 pt-24">
          <div className="flex flex-col gap-6">
            {(data.navLinks || []).map((link, i) => (
              <a 
                key={i} 
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
                className="text-4xl font-bold text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
          <div className="mt-auto pb-10">
            <button className="w-full py-5 rounded-xl bg-white text-black text-lg font-bold shadow-2xl">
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
