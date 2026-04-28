import React from 'react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#E5EEE4]">
      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          {children}
        </div>
      </div>
      <div className="relative hidden w-0 flex-1 lg:block bg-[#C0E1D2]">
        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
          <div className="absolute top-[10%] right-[10%] w-64 h-64 bg-[#7DA78C] rounded-full blur-[120px] opacity-20" />
          <div className="absolute bottom-[15%] left-[15%] w-48 h-48 bg-[#E5EEE4] rounded-full blur-[100px] opacity-30" />
          <div className="relative z-10 max-w-lg">
            <h1 className="text-4xl font-bold tracking-tight text-[#0e1311] mb-6">
              Generate High-Converting Sales Pages in Seconds
            </h1>
            <p className="text-lg text-[#0e1311]/70 max-w-lg leading-relaxed">
              Our AI analyzes your product and target audience to craft compelling copy that drives action.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
