interface RoyalOrnamentProps {
  className?: string;
}

export function RoyalOrnament({ className = '' }: RoyalOrnamentProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-royal-gold/70" />
      <svg
        width="18"
        height="12"
        viewBox="0 0 18 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-royal-gold shrink-0"
      >
        <path
          d="M9 0.5L11.2 4.3L16.5 3.2L13.5 8.5H4.5L1.5 3.2L6.8 4.3L9 0.5Z"
          fill="currentColor"
          fillOpacity="0.9"
        />
        <rect x="4" y="9.8" width="10" height="1.5" rx="0.75" fill="currentColor" fillOpacity="0.7" />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-royal-gold/70" />
    </div>
  );
}
