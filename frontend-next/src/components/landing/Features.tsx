import React from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export const Features = () => {
  return (
    <section className="py-24 bg-[var(--background)] relative">
      <div className="absolute inset-0 bg-white/40"></div>
      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group cursor-pointer">
            <div className="bg-[var(--sage-light)]/40 rounded-xl overflow-hidden mb-4 border border-[var(--sage-medium)]/30 aspect-[4/3] relative">
               <div className="absolute top-4 right-4 bg-white shadow-sm p-1.5 rounded-full z-10">
                  <CheckCircle2 className="w-4 h-4 text-black" fill="black" stroke="white" />
               </div>
               {/* Abstract UI Representation */}
               <div className="absolute inset-0 p-8 flex flex-col">
                  <div className="flex gap-4 mb-6">
                     <div className="w-1/3 h-12 bg-white rounded shadow-sm"></div>
                     <div className="w-1/3 h-12 bg-white rounded shadow-sm"></div>
                     <div className="w-1/3 h-12 bg-white rounded shadow-sm"></div>
                  </div>
                  <div className="flex-1 bg-white rounded shadow-sm w-full"></div>
               </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Dashboard Analitik</h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1">Real-time tracking • AI Insights</p>
              </div>
              <span className="text-xs font-medium bg-[var(--sage-medium)]/30 text-[var(--foreground)] px-2 py-1 rounded">Live</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group cursor-pointer">
            <div className="bg-[var(--sage-light)]/40 rounded-xl overflow-hidden mb-4 border border-[var(--sage-medium)]/30 aspect-[4/3] relative">
               <div className="absolute top-4 right-4 bg-white shadow-sm p-1.5 rounded-full z-10 transition-transform group-hover:scale-110">
                  <CheckCircle2 className="w-4 h-4 text-black" fill="black" stroke="white" />
               </div>
               {/* Abstract UI Representation */}
               <div className="absolute inset-0 p-4">
                  <div className="w-full flex justify-center mb-4"><div className="w-32 h-4 bg-[var(--sage-medium)]/60 rounded"></div></div>
                  <div className="grid grid-cols-3 gap-2">
                      <div className="bg-[var(--sage-medium)]/60 rounded-lg h-32"></div>
                      <div className="bg-[var(--sage-accent)]/40 rounded-lg h-32"></div>
                      <div className="bg-[var(--foreground)] rounded-lg h-32 flex items-end p-2"><div className="w-full h-2 bg-white/20 rounded"></div></div>
                  </div>
               </div>
            </div>
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">List Prospek Pintar</h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1">Scoring • Segmentasi Otomatis</p>
            </div>
          </div>

          {/* Info Block */}
          <div className="bg-[var(--sage-light)]/50 rounded-xl p-8 lg:p-10 flex flex-col justify-center h-full border border-[var(--sage-medium)]/30">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase mb-4">
              <div className="w-3 h-3 border-2 border-[var(--sage-accent)] rounded-sm"></div>
              Sistem AI Terpusat
            </div>
            <h3 className="text-2xl font-semibold mb-3 leading-snug text-[var(--text-primary)]">
              Mesin sales yang dapat diskalakan untuk revenue Anda berikutnya.
            </h3>
            <p className="text-[var(--text-secondary)] text-sm mb-6 leading-relaxed">
              Jangan hanya menebak secara manual. Bangun pipeline yang dapat diprediksi dengan pendekatan prospek berbasis data.
            </p>
            <button className="flex items-center gap-2 text-sm font-bold mt-auto group w-max text-[var(--text-primary)]">
              Lihat Studi Kasus
              <div className="bg-[var(--sage-accent)] text-[var(--foreground)] rounded-full p-1 group-hover:translate-x-1 transition-transform">
                  <ChevronRight className="w-3 h-3" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
