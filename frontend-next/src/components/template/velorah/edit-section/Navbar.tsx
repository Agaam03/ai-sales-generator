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
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
        scrolled ? 'bg-black/60 backdrop-blur-md py-3' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl tracking-tight text-white font-(--font-heading)">
          {data.brandName}<sup className="text-[10px] ml-0.5">®</sup>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {(data.navLinks || []).map((link, i) => (
              <a 
                key={i} 
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
                className="text-xs font-medium uppercase tracking-widest text-white/60 hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
          <button className="bg-white text-black px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/90 transition-all active:scale-95">
            {data.cta}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-black z-40 md:hidden transition-all duration-500 ease-in-out ${
        isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}>
        <div className="flex flex-col h-full p-8 pt-24">
          <div className="flex flex-col gap-6">
            {(data.navLinks || []).map((link, i) => (
              <a 
                key={i} 
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
                className="text-3xl font-bold text-white hover:text-white/60 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
          <div className="mt-auto pb-12">
            <button 
              className="w-full bg-white text-black py-5 rounded-xl text-lg font-bold uppercase tracking-widest"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {data.cta}
            </button>
          </div>
        </div>
        <button 
          className="absolute top-6 right-6 text-white p-2"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
      </div>
    </nav>
  );
}
