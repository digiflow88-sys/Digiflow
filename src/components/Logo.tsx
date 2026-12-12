import { Link } from 'react-router-dom';

interface LogoProps {
  variant?: 'dark-text' | 'light-text';
  className?: string;
}

export function Logo({ variant = 'dark-text', className = '' }: LogoProps) {
  const isLightText = variant === 'light-text';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168F87] rounded-md ${className}`}
      aria-label="DigiFlow Solutions Home"
    >
      <span
        className={`inline-flex items-center justify-center w-9 h-9 rounded-lg font-display text-sm font-bold tracking-tight transition-colors ${
          isLightText
            ? 'bg-white text-[#10253D]'
            : 'bg-[#10253D] text-white'
        }`}
        aria-hidden="true"
      >
        <span className="text-inherit">D</span>
        <span className="text-[#168F87]">F</span>
      </span>
      <span
        className={`font-display text-base sm:text-lg font-bold tracking-tight ${
          isLightText ? 'text-white' : 'text-[#10253D]'
        }`}
      >
        DigiFlow Solutions
      </span>
    </Link>
  );
}
