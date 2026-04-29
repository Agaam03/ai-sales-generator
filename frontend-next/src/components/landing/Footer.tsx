import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[var(--foreground)] text-[var(--sage-light)] rounded-t-[40px] pt-24 pb-12 px-6 mt-12 bg-grid-pattern relative overflow-hidden">
      {/* Subtle glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-64 bg-[var(--sage-accent)]/10 blur-3xl mix-blend-screen pointer-events-none"></div>
      
      <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="absolute top-0 right-0 p-4 border border-[var(--sage-light)]/10 rounded-full cursor-pointer hover:bg-[var(--sage-light)]/5 transition-colors">
               <ArrowUpRight className="w-6 h-6 text-[var(--sage-accent)]" />
          </div>
          
          <div className="max-w-5xl mb-24">
              <p className="text-2xl md:text-3xl font-light text-white/50 mb-4 tracking-wide">Kami berkomitmen untuk</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] mb-6">
                  <span className="text-white">kesuksesan revenue</span> dan <span className="text-white">pertumbuhan</span><br/>
                  <span className="text-white/50 font-light">sistem sales Anda demi skala bisnis masa depan.</span>
              </h2>
              
              <div className="mt-12 group cursor-pointer inline-block">
                  <p className="font-semibold text-lg group-hover:text-amber-100 transition-colors">M. Cita Prasetya Agam</p>
                  <p className="text-white/40 text-sm mt-1 uppercase tracking-widest text-[10px]">Lead Solutions Architect</p>
              </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-y-12 gap-x-8 border-t border-white/10 pt-12">
              <div>
                 <h5 className="text-[10px] uppercase font-bold text-white/40 tracking-wider mb-6">TENTANG KAMI</h5>
                 <ul className="space-y-4 text-xs font-medium text-white/70">
                     <li><a href="#" className="hover:text-white transition-colors">Metodologi Lead Gen</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Tech Stack AI</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Tim Kami</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Studi Kasus</a></li>
                 </ul>
              </div>
              <div>
                 <h5 className="text-[10px] uppercase font-bold text-white/40 tracking-wider mb-6">LAYANAN</h5>
                 <ul className="space-y-4 text-xs font-medium text-white/70">
                     <li><a href="#" className="hover:text-white transition-colors">Cold Outreach System</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Inbound Automation</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Data Enrichment</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Custom AI Agents</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Audit Pipeline</a></li>
                 </ul>
              </div>
              <div>
                 <h5 className="text-[10px] uppercase font-bold text-white/40 tracking-wider mb-6">TEKNOLOGI</h5>
                 <ul className="space-y-4 text-xs font-medium text-white/70">
                     <li><a href="#" className="hover:text-white transition-colors">OpenAI API</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Make / n8n</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Instantly / Smartlead</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Apollo / Lusha</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Clay</a></li>
                 </ul>
              </div>
              <div>
                 <h5 className="text-[10px] uppercase font-bold text-white/40 tracking-wider mb-6">SUMBER DAYA</h5>
                 <ul className="space-y-4 text-xs font-medium text-white/70">
                     <li><a href="#" className="hover:text-white transition-colors">Blog B2B Sales</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Framework Prompt</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Newsletter</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Komunitas</a></li>
                 </ul>
              </div>
              <div>
                 <h5 className="text-[10px] uppercase font-bold text-white/40 tracking-wider mb-6">LEGAL</h5>
                 <ul className="space-y-4 text-xs font-medium text-white/70">
                     <li><a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a></li>
                     <li><a href="#" className="hover:text-white transition-colors">Ketentuan Layanan</a></li>
                 </ul>
              </div>
          </div>
      </div>
    </footer>
  );
};
