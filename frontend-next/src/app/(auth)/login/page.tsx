'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Zap, ArrowRight, Sparkles, ShieldCheck, Lock } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#f4f7f5] font-sans overflow-hidden">

      {/* ── LEFT: Branding Column ── */}
      <div className="relative flex flex-col justify-between bg-[#0e1311] text-white w-full lg:w-[52%] px-8 py-10 md:px-14 md:py-14 overflow-hidden">

        {/* Subtle grid overlay */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2.5 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => router.push('/')}>
          <div className="bg-[#5a9a72] p-2 rounded-xl">
            <Zap className="h-4 w-4 text-white fill-white" />
          </div>
          <span className="text-sm font-semibold tracking-widest text-[#e8f2ec] uppercase">
            SALES AI
          </span>
        </div>

        {/* Headline block */}
        <div className="relative z-10 mt-12 mb-10 lg:mt-0 lg:mb-0 max-w-lg">
          <div className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 px-3 py-1 rounded-full text-[11px] font-medium text-[#9ecfb5] mb-5 tracking-wide">
            <Sparkles className="w-3 h-3" />
            Next-Gen Sales Page Generator
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] text-white mb-5">
            Turn ideas into<br />
            <span className="text-[#7DC49A]">high-converting</span><br />
            sales funnels
          </h1>

          <p className="text-sm md:text-base text-white/50 leading-relaxed max-w-sm">
            Custom visual layouts, tailored messaging prompts, and seamless analytics — generated instantly.
          </p>

          {/* Feature chips */}
          <div className="flex flex-wrap gap-2 mt-8">
            {['Responsive previews', 'Custom palettes', 'Smart analytics', 'AI copywriting'].map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1.5 text-[11px] bg-white/6 border border-white/10 px-3 py-1.5 rounded-lg text-white/60"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#5a9a72] inline-block" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="relative z-10 text-[10px] text-white/25 hidden lg:block">
          &copy; 2026 Nemotron AI Suite. All rights reserved.
        </p>
      </div>

      {/* ── RIGHT: Auth Column ── */}
      <div className="flex flex-1 flex-col justify-center items-center px-6 py-12 md:px-16 lg:px-20 bg-white">
        <div className="w-full max-w-sm">

          {/* Avatar icon */}
          <div className="flex justify-center mb-6">
            <div className="w-11 h-11 rounded-full bg-[#eaf3ee] border border-[#c2dece] flex items-center justify-center">
              <svg
                className="w-5 h-5 text-[#5a9a72]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-[#0e1311] tracking-tight">Welcome back</h2>
            <p className="mt-2 text-sm text-[#666] leading-relaxed">
              Sign in to access state-of-the-art designer models.
            </p>
          </div>

          {/* Google button */}
          <button
            onClick={login}
            className="group w-full flex items-center gap-3 rounded-xl border border-[#d5e5dc] bg-white px-5 py-3.5 text-sm font-semibold text-[#0e1311] shadow-sm hover:bg-[#f4f7f5] hover:border-[#a5c9b5] hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#5a9a72]/40 focus:ring-offset-2 cursor-pointer"
          >
            {/* Google SVG */}
            <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>

            <span className="flex-1 text-left">Continue with Google</span>

            <ArrowRight className="w-4 h-4 text-[#5a9a72] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200" />
          </button>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#e8eeea]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-[11px] text-[#999] font-medium">Protected access</span>
            </div>
          </div>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-5 mb-6">
            <div className="flex items-center gap-1.5 text-[11px] text-[#888]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#5a9a72]" />
              SSL secured
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#888]">
              <Lock className="w-3.5 h-3.5 text-[#5a9a72]" />
              No password
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#888]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#5a9a72]" />
              GDPR
            </div>
          </div>

          {/* Legal */}
          <p className="text-center text-[10px] leading-relaxed text-[#aaa] border-t border-[#eef1ee] pt-5">
            By logging in, you confirm alignment with Nemotron Core standards and guidelines.
          </p>
        </div>

        {/* Mobile footer */}
        <p className="text-[10px] text-[#bbb] text-center mt-8 lg:hidden">
          &copy; 2026 Nemotron AI Suite. All rights reserved.
        </p>
      </div>
    </div>
  );
}