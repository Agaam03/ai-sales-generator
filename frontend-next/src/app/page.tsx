import { FloatingNav } from "@/components/landing/FloatingNav";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { Templates } from "@/components/landing/Templates";
import { Testimonials } from "@/components/landing/Testimonials";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { LandingFooter } from "@/components/landing/LandingFooter";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#E5EEE4] text-[#0e1311] overflow-x-hidden selection:bg-[#7DA78C]/30">
      <FloatingNav />
      <Hero />
      <Features />
      <Templates />
      <Testimonials />
      <HowItWorks />
      <FinalCTA />
      <LandingFooter />
    </div>
  );
}
