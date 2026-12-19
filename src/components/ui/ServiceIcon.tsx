import type { ServiceIconType } from '@/data/services';

export function ServiceIcon({ type, className = 'h-6 w-6' }: { type: ServiceIconType; className?: string }) {
  switch (type) {
    case 'messaging':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 10h8M8 14h5m-9 6l2.8-3H19a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v9a2 2 0 002 2h1v3z"
          />
        </svg>
      );
    case 'api':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 9l-4 3 4 3m8-6l4 3-4 3M13.5 5.5l-3 13"
          />
        </svg>
      );
    case 'llm':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v3m0 12v3m9-9h-3M6 12H3m15.364 6.364l-2.121-2.121M8.757 8.757L6.636 6.636m11.728 0l-2.121 2.121M8.757 15.243l-2.121 2.121M12 8.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7z"
          />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 7h16M4 12h16M4 17h16M7 7v.01M7 12v.01M7 17v.01"
          />
        </svg>
      );
  }
}
