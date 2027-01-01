import { useState } from 'react';

interface AppIconProps {
  src: string;
  name: string;
  size?: 'sm' | 'card' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<AppIconProps['size']>, string> = {
  sm: 'h-12 w-12 rounded-xl text-sm',
  card: 'h-[52px] w-[52px] rounded-2xl text-base',
  lg: 'h-20 w-20 sm:h-24 sm:w-24 rounded-[22px] text-2xl',
};

export function AppIcon({ src, name, size = 'lg' }: AppIconProps) {
  const [failed, setFailed] = useState(false);

  const initials = name
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={`${SIZE_CLASSES[size]} relative flex shrink-0 items-center justify-center overflow-hidden border border-slate-700/80 bg-gradient-to-br from-slate-800 via-slate-900 to-[#0B0F17] shadow-lg shadow-black/40`}
    >
      {!failed ? (
        <img
          src={src}
          alt={`Ícono de ${name}`}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -top-3 h-12 w-12 rounded-full bg-blue-500/30 blur-lg"
          />
          <span className="relative font-semibold tracking-tight text-white">
            {initials}
          </span>
        </>
      )}
    </div>
  );
}
