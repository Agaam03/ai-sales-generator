export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-[#E5EEE4] overflow-hidden">
      <div className="max-w-9xl mx-auto px-6 md:px-[120px] relative">
        {/* Scattered Images */}
        <div className="hidden lg:block absolute top-10 -left-10 w-48 h-64 rounded-4xl overflow-hidden shadow-xl opacity-60 hover:opacity-100 transition-opacity duration-500 border border-[#C0E1D2]">
          <img
            src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=400"
            alt="Tech"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="hidden lg:block absolute bottom-0 -right-4 w-56 h-40 rounded-4xl overflow-hidden shadow-xl opacity-60 hover:opacity-100 transition-opacity duration-500 border border-[#C0E1D2]">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400"
            alt="Analytics"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="text-center mb-16 relative z-10 max-w-2xl mx-auto">
          <span className="text-[13px] font-semibold text-[#7DA78C] uppercase tracking-[2px] mb-4 block">
            How It Works
          </span>
          <h2 className="text-[clamp(28px,4vw,40px)] font-bold text-[#0e1311] leading-tight tracking-tight mb-6">
            Every Campaign Drives{" "}
            <span className="text-[#7DA78C]">Exponential Growth</span>
          </h2>
          <p className="text-[#505050] text-[15px] leading-relaxed">
            Our AI doesn&apos;t just generate text; it engineers an entire
            psychological journey for your prospects, ensuring every word drives
            conversions.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 relative z-10">
          {[
            {
              step: "01",
              title: "Describe Your Product",
              desc: "Provide your core offer and audience. We handle the complex prompt engineering.",
            },
            {
              step: "02",
              title: "Choose Strategy",
              desc: "Select a proven psychological framework like Urgency or Emotional Selling.",
            },
            {
              step: "03",
              title: "Watch It Build",
              desc: "See the AI stream your landing page in real-time, ready for one-click export.",
            },
          ].map((s, i) => (
            <div
              key={i}
              className="text-center bg-white p-8 rounded-3xl border border-[#C0E1D2] hover:border-[#7DA78C] hover:shadow-lg transition-all group"
            >
              <span className="text-[#C0E1D2] text-[60px] font-bold leading-none block mb-6 group-hover:text-[#7DA78C] transition-colors">
                {s.step}
              </span>
              <h3 className="text-[#0e1311] font-semibold text-[18px] mb-3">
                {s.title}
              </h3>
              <p className="text-[#505050] text-[14px] leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
