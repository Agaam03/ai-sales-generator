import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-24 bg-white flex justify-center">
      <div className="w-full max-w-9xl px-6 md:px-[120px]">
        <div className="bg-[#E5EEE4] border border-[#C0E1D2] rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden">
          <div className="text-center mb-12 relative z-10">
            <span className="text-[13px] font-semibold text-[#7DA78C] uppercase tracking-[2px] mb-4 block">
              Testimonials
            </span>
            <h2 className="text-[clamp(28px,4vw,40px)] font-bold text-[#0e1311] leading-tight tracking-tight">
              Millions of <span className="text-[#7DA78C]">Generations</span>
            </h2>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto">
            <Quote className="w-10 h-10 text-[#7DA78C]/50 mb-6" />
            <p className="text-[#0e1311]/80 text-lg md:text-xl leading-relaxed mb-8">
              &ldquo;Since we started using SalesGenie, our conversion rates
              have completely transformed. The AI doesn&apos;t just write copy;
              it understands the precise emotional triggers our audience needs.
              It&apos;s highly professional and saves us weeks of A/B testing.&rdquo;
            </p>
            <p className="text-[#0e1311]/80 text-lg md:text-xl leading-relaxed mb-8">
              &ldquo;The efficiency and ease SalesGenie brought to our workflow
              is unmatched. We&apos;re launching landing pages faster than ever,
              allowing us to test new markets practically overnight.&rdquo;
            </p>

            <div className="flex items-center gap-4 mt-10">
              <div className="w-12 h-12 rounded-full bg-[#7DA78C]/20 flex items-center justify-center border border-[#7DA78C]/50">
                <span className="text-[#7DA78C] font-bold">JD</span>
              </div>
              <div>
                <h4 className="text-[#0e1311] font-semibold">Jonathan Doe</h4>
                <p className="text-[#505050] text-sm">
                  Growth Lead at TechStart
                </p>
              </div>
            </div>
          </div>

          {/* Background Gradient */}
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C0E1D2]/30 rounded-full blur-[120px] pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
