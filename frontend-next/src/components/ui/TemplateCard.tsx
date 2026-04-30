'use client';

import type { Template } from '@/types';

interface TemplateCardProps {
  template: Template;
  isSelected: boolean;
  onSelect: (template: Template) => void;
  disabled?: boolean;
}

export function TemplateCard({
  template,
  isSelected,
  onSelect,
  disabled = false,
}: TemplateCardProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect(template)}
      className={`relative text-left w-full rounded-xl border-2 overflow-hidden transition-all duration-200 flex flex-col ${isSelected
          ? 'border-[#7DA78C] bg-[#7DA78C]/10 ring-2 ring-[#7DA78C]/30 shadow-md'
          : 'border-[#C0E1D2] bg-white hover:border-[#7DA78C]/50 hover:shadow-sm'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      {isSelected && (
        <div className="absolute top-3 right-3 z-10 w-6 h-6 bg-[#7DA78C] rounded-full flex items-center justify-center shadow-md">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}

      {/* GIF Banner / Image Placeholder */}
      <div className="w-full h-24 sm:h-32 md:h-40 lg:h-54 bg-gray-100 relative border-b border-[#C0E1D2]/50">
        {template.gif ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={template.gif}
            alt={template.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#E5EEE4]">
            <span className="text-2xl sm:text-4xl">{template.icon}</span>
          </div>
        )}
      </div>

      <div className="p-3 sm:p-4 flex-1 flex flex-col bg-white">
        <h3 className="font-semibold text-[#0e1311] text-xs sm:text-base mb-1 truncate sm:whitespace-normal">
          {template.name}
        </h3>
        <p className="text-[10px] sm:text-xs text-[#505050] line-clamp-2 leading-tight sm:leading-relaxed">
          {template.description}
        </p>
      </div>


    </button>
  );
}
