'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const FAQ = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="py-24 bg-[var(--background)] border-t border-[var(--sage-medium)]/30 relative">
      <div className="absolute inset-0 bg-white/60"></div>
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--sage-medium)]/30 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-6">
               <div className="w-2 h-2 rounded-full bg-[var(--sage-accent)]"></div> FAQ SECTION
            </div>
            <h2 className="text-5xl font-semibold mb-6 tracking-tight text-[var(--text-primary)]">
              Punya <span className="text-cinematic-italic font-normal text-[var(--foreground)]">Pertanyaan?</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-sm">
              Temukan jawaban seputar layanan otomatisasi sales kami. Tidak menemukan yang dicari? Konsultasikan langsung dengan tech lead kami.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { q: "Berapa lama waktu setup AI ini?", a: "Waktu pengerjaan tergantung dari pilihan paket. Paket Outbound AI selesai dalam 2-4 hari, sementara CRM Enrichment dan Custom Workflow membutuhkan 10-14 hari. Detail lengkapnya bisa dilihat di proposal kami." },
              { q: "Apakah akun email saya aman dari blokir?", a: "Ya, kami menggunakan teknik warm-up bertahap dan infrastruktur multi-domain (secondary domains) untuk memastikan reputasi domain utama Anda tetap 100% aman." },
              { q: "Apakah ada biaya bulanan selain paket layanan?", a: "Layanan kami mencakup biaya tool AI dasar. Namun, untuk volume tak terbatas (Enterprise), mungkin biaya langganan API tambahan akan dibebankan langsung ke akun perusahaan Anda." },
              { q: "Bisakah integrasi dengan HubSpot atau Salesforce?", a: "Tentu. Semua paket di atas Starter sudah termasuk integrasi dua arah dengan mayoritas CRM populer seperti HubSpot, Salesforce, Pipedrive, dan Zoho." },
              { q: "Apa yang terjadi setelah masa kampanye selesai?", a: "Anda memiliki opsi untuk melanjutkan retainer bulanan untuk optimasi berkelanjutan, atau tim Anda dapat mengambil alih keseluruhan sistem yang telah kami bangun 100%." }
            ].map((faq, idx) => (
              <div key={idx} className="border border-[var(--sage-medium)]/40 rounded-xl overflow-hidden bg-[var(--sage-light)]/30">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between font-semibold text-sm hover:bg-[var(--sage-light)]/60 transition-colors text-[var(--text-primary)]"
                >
                  <span>{faq.q}</span>
                  <div className={`w-6 h-6 rounded flex items-center justify-center bg-white border border-[var(--sage-medium)]/50 transition-transform ${openFaq === idx ? 'rotate-45' : ''}`}>
                     <span className="text-[var(--sage-accent)] font-medium leading-none text-lg">+</span>
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-5 text-sm text-[var(--text-secondary)] leading-relaxed bg-transparent"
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
