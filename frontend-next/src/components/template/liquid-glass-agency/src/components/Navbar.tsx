import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-4 left-0 right-0 z-50 px-4 md:px-8 lg:px-16 py-3 flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center z-50">
          <div className="h-10 w-10 md:h-12 md:w-12 rounded-full overflow-hidden flex items-center justify-center bg-white/10 shrink-0">
            <img src="/src/assets/logo-icon.png" alt="Logo" className="w-6 h-6 md:w-8 md:h-8 object-contain" onError={(e) => {
              (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
            }} />
          </div>
        </div>

        {/* Center: Links (Desktop) */}
        <div className="hidden md:flex items-center liquid-glass rounded-full px-1.5 py-1 z-50">
          {['Home', 'Services', 'Work', 'Process', 'Pricing'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-3 py-2 text-sm font-medium text-foreground/90 font-body hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
          <a
            href="#get-started"
            className="ml-2 flex items-center gap-1 bg-white text-black font-body rounded-full px-3.5 py-1.5 text-sm font-medium hover:bg-white/90 transition-colors"
          >
            Get Started
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
        
        {/* Mobile Navbar Widget Button (Top Right) */}
        <div className="md:hidden flex items-center z-50">
           <button
            onClick={() => setIsOpen(!isOpen)}
            className="liquid-glass flex items-center justify-center w-10 h-10 rounded-full text-white"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-[#050505]/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center space-y-8"
          >
            {['Home', 'Services', 'Work', 'Process', 'Pricing'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-medium text-white/80 font-body hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
            <a
              href="#get-started"
              onClick={() => setIsOpen(false)}
              className="mt-8 flex items-center gap-2 bg-white text-black font-body rounded-full px-6 py-3 text-lg font-medium hover:bg-white/90 transition-colors"
            >
              Get Started
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
