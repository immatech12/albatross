import Image from 'next/image';
import Link from 'next/link';

interface BrandLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'emblem';
  showTagline?: boolean;
}

export default function BrandLogo({ className = '', variant = 'light', showTagline = false }: BrandLogoProps) {
  // If variant is emblem, we show the iconic round bird emblem
  if (variant === 'emblem') {
    return (
      <Link href="/" className={`group flex items-center justify-center ${className}`}>
        <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#087F7B] hover:bg-[#065E5B] text-white flex flex-col items-center justify-center transition-all duration-300 shadow-sm overflow-hidden p-2">
          {/* Soaring Albatross Icon */}
          <svg className="w-9 h-9 text-white group-hover:scale-110 transition-transform duration-300" viewBox="0 0 100 100" fill="none" stroke="currentColor">
            <circle cx="50" cy="50" r="30" stroke="#0AA39E" strokeWidth="2.5" strokeDasharray="3 2" />
            <path
              d="M15,30 Q45,52 50,45 Q65,48 85,58 Q60,46 50,43 Q40,36 15,30 Z"
              fill="currentColor"
            />
            <path
              d="M44,48 Q49,55 56,48 Q52,44 44,48 Z"
              fill="#FAF8F5"
            />
          </svg>
        </div>
      </Link>
    );
  }

  return (
    <Link href="/" className={`group inline-flex flex-col items-center justify-center ${className}`}>
      <div className="flex items-center gap-2.5">
        {/* Emblem Graphic */}
        <div className="relative w-9 h-9 flex-shrink-0 flex items-center justify-center">
          <svg className="w-full h-full text-[#087F7B] group-hover:scale-105 transition-transform" viewBox="0 0 100 100" fill="none">
            {/* Teal Circle */}
            <circle cx="50" cy="50" r="32" stroke="#087F7B" strokeWidth="3" />
            {/* Soaring Albatross Wing silhouette */}
            <path
              d="M12,28 Q46,54 52,46 Q68,50 88,60 Q62,47 52,44 Q42,37 12,28 Z"
              fill={variant === 'dark' ? '#FFFFFF' : '#0D0D0D'}
            />
            {/* Bird Body */}
            <path
              d="M44,48 Q49,56 56,48 Q52,43 44,48 Z"
              fill={variant === 'dark' ? '#087F7B' : '#FAF8F5'}
            />
          </svg>
        </div>

        {/* Wordmark */}
        <div className="flex flex-col">
          <span
            className={`font-heading font-black text-lg md:text-xl tracking-[0.25em] uppercase leading-none ${
              variant === 'dark' ? 'text-white' : 'text-[#0D0D0D]'
            } group-hover:text-[#087F7B] transition-colors`}
          >
            ALBATROSS
          </span>
          <span className="text-[7px] md:text-[8px] font-heading font-bold tracking-[0.25em] text-[#087F7B] uppercase mt-0.5">
            THE WORLD IS CLOSER THAN YOU THINK.
          </span>
        </div>
      </div>
    </Link>
  );
}
