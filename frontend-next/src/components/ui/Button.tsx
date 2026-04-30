import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export function Button({
  className = '',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DA78C] disabled:pointer-events-none disabled:opacity-50 rounded-md';
  
  const variants = {
    primary: 'bg-[#7DA78C] text-white hover:bg-[#6B9579] shadow-sm',
    secondary: 'bg-[#C0E1D2] text-[#0e1311] hover:bg-[#7DA78C]/30',
    outline: 'border border-[#C0E1D2] bg-transparent hover:bg-[#E5EEE4] text-[#0e1311]',
    ghost: 'bg-transparent hover:bg-[#E5EEE4] text-[#0e1311]',
  };

  const sizes = {
    sm: 'h-7 sm:h-8 px-2 sm:px-3 text-[10px] sm:text-sm',
    md: 'h-10 px-4 py-2',
    lg: 'h-12 px-8 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
