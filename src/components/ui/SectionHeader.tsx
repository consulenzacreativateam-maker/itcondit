interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'mx-auto text-center' : '';
  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p
        className={`font-mono text-xs font-semibold uppercase tracking-[0.2em] ${
          dark ? 'text-emerald-400' : 'text-emerald-700'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3 text-base leading-relaxed ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
