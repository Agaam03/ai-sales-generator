import React from 'react';

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  helperText?: string;
}

export const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  ({ className = '', label, error, helperText, id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full">
        <label htmlFor={inputId} className="block text-sm font-medium text-[#0e1311]/70 mb-1">
          {label}
        </label>
        <textarea
          id={inputId}
          ref={ref}
          className={`flex min-h-[80px] w-full rounded-md border border-[#C0E1D2] bg-white px-3 py-2 text-sm text-[#0e1311] placeholder:text-[#505050]/50 focus:outline-none focus:ring-2 focus:ring-[#7DA78C] focus:border-[#7DA78C] disabled:cursor-not-allowed disabled:opacity-50 ${
            error ? 'border-red-500 focus:ring-red-500' : ''
          } ${className}`}
          {...props}
        />
        {error && (
          <p className="mt-1 text-sm text-red-500">{error}</p>
        )}
        {helperText && !error && (
          <p className="mt-1 text-sm text-[#505050]">{helperText}</p>
        )}
      </div>
    );
  }
);

FormTextarea.displayName = 'FormTextarea';
