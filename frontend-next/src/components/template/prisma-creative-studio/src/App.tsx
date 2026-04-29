import { ArrowRight, Check, Menu } from "lucide-react";
import { motion, useInView } from "motion/react";
import React, { useRef } from "react";
import { AnimatedParagraph } from "./components/AnimatedParagraph";
import { WordsPullUp } from "./components/WordsPullUp";
import { WordsPullUpMultiStyle } from "./components/WordsPullUpMultiStyle";

function FeatureCard({ children, delay = 0, className }: { children: React.ReactNode, delay?: number, className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <main className="w-full bg-black min-h-screen text-[#E1E0CC] overflow-x-hidden">
      {/* SECTION 1: HERO */}
      <section className="h-screen p-4 md:p-6 w-full relative">
        <div className="w-full h-full relative rounded-[2rem] overflow-hidden bg-[#101010]">
          <video 
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4" 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover" 
          />
          <div className="absolute inset-0 noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />
          
          {/* Mobile Header (Hamburger) */}
          <div className="absolute top-4 right-4 md:hidden z-20">
            <button className="bg-black text-[#E1E0CC] p-2.5 rounded-full hover:bg-black/80 transition-colors">
              <Menu className="w-5 h-5" />
            </button>
          </div>
          
          {/* Navbar */}
          <nav className="absolute top-0 left-1/2 -translate-x-1/2 bg-black rounded-b-2xl md:rounded-b-3xl px-6 py-1.5 md:py-2 md:px-8 z-10 hidden md:flex items-center justify-center gap-6 md:gap-12 lg:gap-14 w-max max-w-[95vw] overflow-x-auto no-scrollbar">
            {["Our story", "Collective", "Workshops", "Programs", "Inquiries"].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-[10px] sm:text-xs md:text-sm whitespace-nowrap transition-colors text-[rgba(225,224,204,0.8)] hover:text-[#E1E0CC]"
              >
                {item}
              </a>
            ))}
          </nav>
          
          {/* Hero Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-end">
              <div className="lg:col-span-8 group relative z-10">
                <WordsPullUp 
                  text="Prisma" 
                  showAsterisk 
                  className="text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw] font-medium leading-[0.85] tracking-[-0.07em] text-[#E1E0CC]" 
                />
              </div>
              <div className="lg:col-span-4 pb-4 md:pb-8 flex flex-col items-start lg:items-start relative z-10">
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[rgba(222,219,200,0.7)] text-xs sm:text-sm md:text-base leading-[1.2] mb-8 max-w-md w-full"
                >
                  Prisma is a worldwide network of visual artists, filmmakers and storytellers bound not by place, status or labels but by passion and hunger to unlock potential through our unique perspectives.
                </motion.p>
                <motion.button 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="group/btn inline-flex items-center gap-2 bg-[#DEDBC8] text-black font-medium text-sm sm:text-base rounded-full pl-6 pr-1.5 py-1.5 hover:gap-3 transition-all duration-300"
                >
                  Join the lab
                  <div className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center group-hover/btn:scale-110 transition-transform duration-300 ml-1">
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#E1E0CC]" />
                  </div>
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT */}
      <section className="bg-black px-4 py-24 md:py-32 w-full flex justify-center">
        <div className="bg-[#101010] p-8 sm:p-12 md:p-16 lg:p-24 rounded-3xl md:rounded-[2.5rem] max-w-6xl w-full text-center relative overflow-hidden">
          <div className="text-[rgb(222,219,200)] font-medium text-[10px] sm:text-xs tracking-widest uppercase mb-16">
            Visual arts
          </div>
          
          <div className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[80px] max-w-5xl mx-auto leading-[0.95] sm:leading-[0.9] mb-20 text-[#E1E0CC]">
            <WordsPullUpMultiStyle 
              segments={[
                { text: "I am Marcus Chen, ", className: "font-normal" },
                { text: "a self-taught director. ", className: "font-serif italic" },
                { text: "I have skills in color grading, visual effects, and narrative design.", className: "font-normal" }
              ]} 
            />
          </div>
          
          <div className="max-w-2xl mx-auto text-[#DEDBC8] text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed">
            <AnimatedParagraph text="Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals." />
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURES */}
      <section className="min-h-screen bg-black relative py-24 md:py-32 px-4 md:px-6">
        <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-16 md:mb-24 text-center lg:text-left ml-2 lg:ml-0">
            <WordsPullUpMultiStyle 
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal leading-[1.1] max-w-3xl"
              segments={[
                { text: "Studio-grade workflows for visionary creators. ", className: "text-[#E1E0CC]" },
                { text: "Built for pure vision. Powered by art.", className: "text-gray-500" }
              ]}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:min-h-[480px] lg:h-auto gap-4 sm:gap-4 md:gap-3 lg:gap-2">
            {/* Feature Card 1 (Video) */}
            <FeatureCard delay={0} className="relative rounded-2xl md:rounded-3xl overflow-hidden h-[400px] lg:h-[480px] bg-[#101010] group text-[#E1E0CC]">
              <video 
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4"
                autoPlay loop muted playsInline
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-xl sm:text-2xl font-medium">
                Your creative canvas.
              </div>
            </FeatureCard>
            
            {/* Feature Card 2 */}
            <FeatureCard delay={0.15} className="bg-[#212121] rounded-2xl md:rounded-3xl flex flex-col p-6 md:p-8 h-full min-h-[400px] text-[#E1E0CC]">
              <div className="flex justify-between items-start mb-12">
                <img src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85" alt="Storyboard" className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-black/30 object-cover" />
                <span className="text-gray-500 font-mono text-sm">(01)</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-medium mb-8">Project Storyboard.</h3>
              <ul className="space-y-4 mb-auto">
                {["Visual node-based planning", "Real-time script syncing", "Shot-list generation", "Moodboard integration"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#DEDBC8] shrink-0 mt-0.5" />
                    <span className="text-gray-400 text-xs sm:text-sm leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-12 pt-6 border-t border-white/5">
                <a href="#" className="inline-flex items-center gap-2 group text-sm font-medium hover:text-white transition-colors">
                  Learn more <ArrowRight className="w-4 h-4 -rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </FeatureCard>

            {/* Feature Card 3 */}
            <FeatureCard delay={0.3} className="bg-[#212121] rounded-2xl md:rounded-3xl flex flex-col p-6 md:p-8 h-full min-h-[400px] text-[#E1E0CC]">
              <div className="flex justify-between items-start mb-12">
                <img src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85" alt="Critiques" className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-black/30 object-cover" />
                <span className="text-gray-500 font-mono text-sm">(02)</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-medium mb-8">Smart Critiques.</h3>
              <ul className="space-y-4 mb-auto">
                {["AI composition analysis", "Color grade suggestions", "Automated creative notes"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#DEDBC8] shrink-0 mt-0.5" />
                    <span className="text-gray-400 text-xs sm:text-sm leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-12 pt-6 border-t border-white/5">
                <a href="#" className="inline-flex items-center gap-2 group text-sm font-medium hover:text-white transition-colors">
                  Learn more <ArrowRight className="w-4 h-4 -rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </FeatureCard>

            {/* Feature Card 4 */}
            <FeatureCard delay={0.45} className="bg-[#212121] rounded-2xl md:rounded-3xl flex flex-col p-6 md:p-8 h-full min-h-[400px] text-[#E1E0CC]">
              <div className="flex justify-between items-start mb-12">
                <img src="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85" alt="Immersion" className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-black/30 object-cover" />
                <span className="text-gray-500 font-mono text-sm">(03)</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-medium mb-8">Immersion Capsule.</h3>
              <ul className="space-y-4 mb-auto">
                {["Notification silencing", "Ambient soundscapes", "Device schedule syncing"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#DEDBC8] shrink-0 mt-0.5" />
                    <span className="text-gray-400 text-xs sm:text-sm leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-12 pt-6 border-t border-white/5">
                <a href="#" className="inline-flex items-center gap-2 group text-sm font-medium hover:text-white transition-colors">
                  Learn more <ArrowRight className="w-4 h-4 -rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </FeatureCard>
          </div>
        </div>
      </section>

      {/* SECTION 4: FOOTER */}
      <footer className="bg-black text-[#E1E0CC] py-12 px-4 md:px-6 md:py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-2">Prisma</h2>
            <p className="text-gray-500 text-sm max-w-sm">
              A worldwide network of visual artists and storytellers.
            </p>
          </div>
          
          <div className="flex gap-6 sm:gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-[#E1E0CC] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#E1E0CC] transition-colors">Twitter</a>
            <a href="#" className="hover:text-[#E1E0CC] transition-colors">Vimeo</a>
            <a href="#" className="hover:text-[#E1E0CC] transition-colors">Contact</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>Prisma Studio &copy; {new Date().getFullYear()}. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
