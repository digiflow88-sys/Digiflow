import { useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';

interface LogoProps {
  variant?: 'dark-text' | 'light-text';
  className?: string;
}

export function Logo({ variant = 'dark-text', className = '' }: LogoProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E85D04] rounded-lg ${className}`}
      aria-label="DigiFlow Solutions Home"
    >
      {!imgError ? (
        <span
          className={`inline-flex items-center justify-center rounded-lg overflow-hidden transition-colors ${
            variant === 'light-text'
              ? 'bg-white px-2 py-1 shadow-xs'
              : 'bg-white dark:bg-white px-1.5 py-0.5 border border-slate-200/80 dark:border-transparent shadow-xs'
          }`}
        >
          <img
            src={siteConfig.logoUrl}
            alt="DigiFlow Solutions"
            onError={() => setImgError(true)}
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </span>
      ) : (
        <span className="inline-flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0D245C] text-white font-display text-sm font-bold tracking-tight">
            D<span className="text-[#F96D00]">F</span>
          </span>
          <span
            className={`font-display text-base sm:text-lg font-bold tracking-tight ${
              variant === 'light-text' ? 'text-white' : 'text-[#0D245C] dark:text-white'
            }`}
          >
            DigiFlow Solutions
          </span>
        </span>
      )}
    </Link>
  );
}
