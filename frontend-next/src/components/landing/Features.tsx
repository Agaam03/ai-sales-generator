import { BarChart3, Zap, Shield, TrendingUp } from "lucide-react";

export function Features() {
  return (
    <section id="features" className="py-28 bg-white relative overflow-hidden">
      <div className="max-w-9xl mx-auto px-6 md:px-[120px]">
        {/* Section Header */}
        <div className="text-center mb-20 flex flex-col items-center">
          <span className="text-[13px] font-semibold text-[#7DA78C] uppercase tracking-[2px] mb-4">
            Core Features
          </span>
          <h2 className="text-[clamp(32px,5vw,56px)] font-bold text-[#0e1311] tracking-tight leading-tight max-w-4xl">
            Guarantee High Conversions
          </h2>
          <p className="text-[17px] text-[#505050] mt-5 max-w-xl leading-relaxed">
            Every element on your generated page is strategically placed using proven psychological frameworks.
          </p>
        </div>

        {/* Central Layout */}
        <div className="grid md:grid-cols-[1fr_auto_1fr] items-center gap-10 md:gap-20">
          {/* Left Text */}
          <div className="text-center md:text-right flex flex-col gap-3 max-w-xs mx-auto md:ml-auto">
            <h3 className="text-[#0e1311] font-semibold text-lg">
              Data-Driven Copywriting
            </h3>
            <p className="text-[#505050] text-sm leading-relaxed">
              Every sentence is meticulously crafted by AI trained on millions
              of successful sales pages to maximize emotional resonance.
            </p>
          </div>

          {/* Center Image */}
          <div className="relative w-full max-w-[320px] aspect-4/5 rounded-[2.5rem] overflow-hidden mx-auto shadow-xl group border border-[#C0E1D2]">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
              alt="Data Analysis"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#0e1311]/40 to-transparent flex flex-col items-center justify-end p-8">
              <button className="bg-white/90 backdrop-blur-md text-[#0e1311] text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-[#7DA78C] hover:text-white transition-all">
                See How It Works
              </button>
            </div>
          </div>

          {/* Right Stats */}
          <div className="flex flex-col gap-10 text-center md:text-left max-w-xs mx-auto md:mr-auto">
            <div>
              <h4 className="text-4xl font-bold text-[#0e1311] tracking-tighter">
                195K
              </h4>
              <p className="text-[#505050] text-sm mt-1">Pages Generated</p>
            </div>
            <div>
              <h4 className="text-4xl font-bold text-[#0e1311] tracking-tighter">
                1.7B
              </h4>
              <p className="text-[#505050] text-sm mt-1">Visitors Reached</p>
            </div>
            <div>
              <h4 className="text-4xl font-bold text-[#0e1311] tracking-tighter">
                11M
              </h4>
              <p className="text-[#505050] text-sm mt-1">Leads Captured</p>
            </div>
          </div>
        </div>

        {/* Feature Cards Row */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-24">
          {[
            {
              icon: BarChart3,
              title: "Smart Analytics",
              desc: "Track every conversion metric with real-time dashboards and AI insights.",
            },
            {
              icon: Zap,
              title: "Instant Generation",
              desc: "Get a complete landing page in under 30 seconds with one click.",
            },
            {
              icon: Shield,
              title: "Conversion Optimized",
              desc: "Every element is placed using proven psychological triggers.",
            },
            {
              icon: TrendingUp,
              title: "A/B Ready",
              desc: "Export multiple variants and test which copy performs best.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="bg-[#E5EEE4] border border-[#C0E1D2] rounded-2xl p-7 hover:border-[#7DA78C] hover:shadow-lg transition-all group"
            >
              <div className="w-11 h-11 bg-[#C0E1D2] rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#7DA78C] transition-colors">
                <f.icon className="w-5 h-5 text-[#0e1311] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-[#0e1311] font-semibold text-[15px] mb-2">
                {f.title}
              </h3>
              <p className="text-[#505050] text-[13px] leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
