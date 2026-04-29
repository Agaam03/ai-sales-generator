import React from 'react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex  bg-[#E5EEE4]">
      <div className="flex flex-1 flex-col justify-center ">
        <div className="mx-auto w-full ">
          {children}
        </div>
      </div>
    </div>
  );
}
