import { ArrowRight, LayoutTemplate, Heart, Star, Sparkles, Clock, FileEdit } from "lucide-react";

const TEMPLATES = [
  { icon: LayoutTemplate, name: "High Converting SaaS" },
  { icon: Heart, name: "Emotional Selling" },
  { icon: Star, name: "Islamic Product Style" },
  { icon: Sparkles, name: "Minimalist Startup" },
  { icon: Clock, name: "Urgency & Scarcity" },
  { icon: FileEdit, name: "Custom Prompt" },
];

export function Templates() {
  return (
    <section id="templates" className="py-24 bg-[#E5EEE4] flex justify-center">
      <div className="w-full max-w-9xl px-6 md:px-[120px]">
        {/* Main Card Container */}
        <div className="bg-white border border-[#C0E1D2] rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden shadow-sm">
          {/* Subtle sage glow */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#C0E1D2]/30 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-start justify-between gap-10 mb-16">
            <h2 className="text-[clamp(28px,4vw,40px)] font-bold text-[#0e1311] leading-tight tracking-tight max-w-sm">
              Navigate{" "}
              <span className="text-[#7DA78C]">template selections</span>
            </h2>
            <div className="w-14 h-14 bg-[#7DA78C] rounded-full flex items-center justify-center shrink-0 cursor-pointer hover:scale-105 transition-transform shadow-md">
              <ArrowRight className="w-5 h-5 text-white -rotate-45" />
            </div>
          </div>

          {/* Grid of Template Categories */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
            {TEMPLATES.map((t, i) => (
              <div
                key={i}
                className="bg-[#E5EEE4] border border-[#C0E1D2] rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-4 hover:bg-[#C0E1D2]/50 hover:border-[#7DA78C] transition-all cursor-pointer group"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center group-hover:bg-[#7DA78C]/20 transition-colors">
                  <t.icon className="w-5 h-5 text-[#505050] group-hover:text-[#7DA78C] transition-colors" />
                </div>
                <h3 className="text-[#0e1311] text-[13px] font-semibold leading-tight">
                  {t.name}
                </h3>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center relative z-10">
            <p className="text-[#505050] text-[12px] uppercase tracking-[2px]">
              Powered by advanced AI modeling
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
