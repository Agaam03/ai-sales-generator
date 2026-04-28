import { Zap } from "lucide-react";
import Link from "next/link";

export function LandingFooter() {
  return (
    <footer className="bg-[#0e1311] pt-20 pb-10 mt-0">
      <div className="max-w-9xl mx-auto px-6 md:px-[120px]">
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-20">
          <div className="max-w-sm">
            <h2 className="text-[clamp(28px,4vw,40px)] font-bold text-white leading-tight tracking-tight mb-6">
              Step small, launch{" "}
              <span className="text-[#7DA78C]">securely.</span>
            </h2>
            <Link
              href="/"
              className="inline-flex items-center gap-2 group mb-6"
            >
              <Zap className="h-5 w-5 text-[#7DA78C] fill-[#7DA78C]" />
              <span className="text-[18px] font-bold text-white tracking-tight">
                SalesGenie
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full md:w-auto">
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm mb-2">
                Platform
              </h4>
              <a href="#" className="text-white/40 text-sm hover:text-[#7DA78C] transition-colors">Features</a>
              <a href="#" className="text-white/40 text-sm hover:text-[#7DA78C] transition-colors">Templates</a>
              <a href="#" className="text-white/40 text-sm hover:text-[#7DA78C] transition-colors">Pricing</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm mb-2">
                Company
              </h4>
              <a href="#" className="text-white/40 text-sm hover:text-[#7DA78C] transition-colors">About Us</a>
              <a href="#" className="text-white/40 text-sm hover:text-[#7DA78C] transition-colors">Careers</a>
              <a href="#" className="text-white/40 text-sm hover:text-[#7DA78C] transition-colors">Contact</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm mb-2">
                Resources
              </h4>
              <a href="#" className="text-white/40 text-sm hover:text-[#7DA78C] transition-colors">Blog</a>
              <a href="#" className="text-white/40 text-sm hover:text-[#7DA78C] transition-colors">Help Center</a>
              <a href="#" className="text-white/40 text-sm hover:text-[#7DA78C] transition-colors">API Docs</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-white font-semibold text-sm mb-2">Legal</h4>
              <a href="#" className="text-white/40 text-sm hover:text-[#7DA78C] transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/40 text-sm hover:text-[#7DA78C] transition-colors">Terms of Service</a>
              <a href="#" className="text-white/40 text-sm hover:text-[#7DA78C] transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-white/30">
          <p>
            &copy; {new Date().getFullYear()} SalesGenie AI. All rights
            reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
