import Link from "next/link";

export function FinalCTA() {
  return (
    <section id="pricing" className="py-24 bg-white flex justify-center">
      <div className="w-full max-w-9xl px-6 md:px-[120px]">
        <div className="bg-[#0e1311] border border-[#0e1311] rounded-[2.5rem] p-12 md:p-20 relative overflow-hidden shadow-2xl flex flex-col items-center text-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#7DA78C]/15 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-[clamp(28px,5vw,48px)] font-bold text-white leading-tight mb-4 tracking-tight">
              Talk to our{" "}
              <span className="text-[#7DA78C]">AI engine</span> today
            </h2>
            <p className="text-white/60 text-[16px] mb-10 max-w-xl mx-auto">
              Join thousands of founders using AI to create landing pages that
              actually convert. Start free, no credit card required.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/login"
                className="bg-[#7DA78C] text-white text-[15px] font-bold px-8 py-3.5 rounded-full hover:bg-[#6B9579] transition-all shadow-sm"
              >
                Start Generating Free
              </Link>
              <Link
                href="#features"
                className="bg-transparent border border-white/20 text-white text-[15px] font-semibold px-8 py-3.5 rounded-full hover:bg-white/5 transition-all"
              >
                Explore Features
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
