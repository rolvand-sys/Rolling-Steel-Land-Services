interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-md'
      : size === 'lg'
        ? 'w-16 h-16 rounded-lg'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-lg';

  const bg =
    variant === 'light'
      ? 'bg-[#111113] border-[#F59E0B] text-[#F59E0B]'
      : 'bg-[#111113] border-[#F59E0B]/85 text-[#F59E0B]';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <span
        className={`h-1 bg-white mb-0.5 ${
          size === 'sm' ? 'w-5' : size === 'lg' ? 'w-9' : 'w-6'
        }`}
      />
      <span
        className={`font-display leading-none tracking-tight ${
          size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-lg' : 'text-sm'
        }`}
      >
        HE
      </span>
    </span>
  );
}
