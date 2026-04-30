'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-500">
      <div className={`max-w-7xl mx-auto flex justify-between items-center px-6 py-3 rounded-full border transition-all duration-500 ${
        scrolled 
          ? 'bg-white/10 backdrop-blur-xl border-white/20 shadow-2xl mt-2' 
          : 'bg-transparent border-transparent mt-4'
      }`}>
        {/* Left Logo */}
        <div className="text-2xl font-semibold tracking-tight font-heading italic text-white">
          {data.brandName}
        </div>
        
        {/* Center Navigation */}
        <div className="hidden md:flex items-center gap-2">
          {(data.navLinks || []).map((link, i) => (
            <a 
              key={i} 
              href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
              className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-all hover:bg-white/10 rounded-full"
            >
              {link}
            </a>
          ))}
          <button className="bg-white text-black rounded-full px-6 py-2.5 text-sm font-bold flex items-center gap-2 ml-4 hover:scale-[1.05] transition-all active:scale-95 shadow-lg">
            {data.cta || 'Get Started'} <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black/95 backdrop-blur-3xl z-50 md:hidden transition-all duration-500 ease-in-out ${
        isMobileMenuOpen ? 'translate-y-0 opacity-100 visible' : '-translate-y-full opacity-0 invisible'
      }`}>
        <div className="flex flex-col h-full p-10 pt-24">
          <div className="flex flex-col gap-8">
            {(data.navLinks || []).map((link, i) => (
              <a 
                key={i} 
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} 
                className="text-4xl font-heading italic text-white/90 hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
          <div className="mt-auto pb-10">
            <button 
              className="w-full py-5 rounded-full bg-white text-black text-xl font-bold flex items-center justify-center gap-3 shadow-2xl"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {data.cta || 'Get Started'} <ArrowUpRight className="w-6 h-6" />
            </button>
          </div>
        </div>
        <button 
          className="absolute top-8 right-8 text-white p-2 hover:bg-white/10 rounded-full"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
      </div>
    </nav>
  );
}
