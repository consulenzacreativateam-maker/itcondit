import { buildMailtoHref } from '@/lib/mailto';

interface MailtoButtonProps {
  label: string;
  subject: string;
  body: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function MailtoButton({
  label,
  subject,
  body,
  variant = 'primary',
  className = '',
}: MailtoButtonProps) {
  const href = buildMailtoHref(subject, body);

  const variantClasses =
    variant === 'primary'
      ? 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-500 focus-visible:outline-emerald-500'
      : 'border border-slate-700 bg-slate-900/70 text-slate-100 hover:border-emerald-500/60 hover:bg-slate-800 focus-visible:outline-emerald-400';

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${variantClasses} ${className}`}
    >
      {label}
    </a>
  );
}
