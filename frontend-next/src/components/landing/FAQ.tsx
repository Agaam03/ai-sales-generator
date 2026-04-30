'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const FAQ = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="py-24 bg-(--background) border-t border-(--sage-medium)/30 relative">
      <div className="absolute inset-0 bg-white/60"></div>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-(--sage-medium)/30 text-xs font-bold uppercase tracking-wider text-(--text-secondary) mb-6">
               <div className="w-2 h-2 rounded-full bg-(--sage-accent)"></div> FAQ SECTION
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold mb-6 tracking-tight text-(--text-primary)">
              Punya <span className="text-cinematic-italic font-normal text-(--foreground)">Pertanyaan?</span>
            </h2>
            <p className="text-(--text-secondary) text-sm leading-relaxed max-w-sm">
              Temukan jawaban seputar platform AI Sales Page Generator kami. Tidak menemukan yang dicari? Hubungi tim support kami.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { q: "Berapa lama waktu pembuatan landing page?", a: "Dengan teknologi AI kami, landing page lengkap dapat dibuat dalam hitungan detik setelah Anda memasukkan detail produk." },
              { q: "Apakah saya bisa mengunduh file HTML-nya?", a: "Ya, paket Pro memungkinkan Anda untuk mengekspor seluruh kode landing page sebagai file HTML mandiri yang siap di-hosting di mana saja." },
              { q: "Apakah desainnya responsif di HP?", a: "Tentu. Semua template yang dihasilkan AI kami telah dioptimalkan untuk performa maksimal di perangkat mobile, tablet, dan desktop." },
              { q: "Bisa saya edit teksnya secara manual?", a: "Ya, Anda bisa mengedit setiap bagian secara manual melalui dashboard atau meminta AI untuk me-regenerasi bagian tertentu saja." },
              { q: "Model AI apa yang digunakan?", a: "Kami menggunakan model terbaru dari Groq Cloud (Llama 3.3 70B) untuk memastikan kualitas copywriting yang persuasif dan berkinerja tinggi." }
            ].map((faq, idx) => (
              <div key={idx} className="border border-(--sage-medium)/40 rounded-xl overflow-hidden bg-(--sage-light)/30">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between font-semibold text-sm hover:bg-(--sage-light)/60 transition-colors text-(--text-primary)"
                >
                  <span>{faq.q}</span>
                  <div className={`w-6 h-6 rounded flex items-center justify-center bg-white border border-(--sage-medium)/50 transition-transform ${openFaq === idx ? 'rotate-45' : ''}`}>
                     <span className="text-(--sage-accent) font-medium leading-none text-lg">+</span>
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-5 text-sm text-(--text-secondary) leading-relaxed bg-transparent"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
