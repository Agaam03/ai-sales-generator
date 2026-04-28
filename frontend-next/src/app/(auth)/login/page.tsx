'use client';

import { useAuth } from '@/context/AuthContext';
import { Zap } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();

  return (
    <div className="min-h-screen flex">
      {/* Left side — Login */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm space-y-8">
          <div className="flex flex-col items-center">
            <div className="bg-[#7DA78C] p-3 rounded-2xl mb-6">
              <Zap className="h-8 w-8 text-white fill-white" />
            </div>
            <h1 className="text-3xl font-bold text-[#0e1311]">Welcome Back</h1>
            <p className="mt-2 text-sm text-[#505050] text-center">
              Sign in to start generating high-converting sales pages with AI.
            </p>
          </div>

          <button
            onClick={login}
            className="w-full flex items-center justify-center gap-3 rounded-xl border-2 border-[#C0E1D2] bg-white px-6 py-3.5 text-sm font-semibold text-[#0e1311] shadow-sm hover:bg-[#E5EEE4] hover:border-[#7DA78C] hover:shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#7DA78C] focus:ring-offset-2"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-xs text-[#505050]/60">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>

      {/* Right side — Branding */}
      <div className="relative hidden w-0 flex-1 lg:block">
        <div className="absolute inset-0 bg-[#C0E1D2] flex flex-col items-center justify-center p-16 text-center">
          <div className="absolute top-[10%] right-[10%] w-64 h-64 bg-[#7DA78C] rounded-full blur-[120px] opacity-20" />
          <div className="absolute bottom-[15%] left-[15%] w-48 h-48 bg-[#E5EEE4] rounded-full blur-[100px] opacity-30" />
          <div className="relative z-10 max-w-lg">
            <h2 className="text-4xl font-extrabold text-[#0e1311] mb-6 leading-tight tracking-tight">
              Generate Sales Pages That Actually Convert
            </h2>
            <p className="text-lg text-[#0e1311]/70 leading-relaxed">
              Powered by NVIDIA Nemotron AI. Choose a template, describe your product, and get a professional landing page in seconds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
