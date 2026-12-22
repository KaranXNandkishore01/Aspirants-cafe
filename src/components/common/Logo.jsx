import { BookOpenCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Logo({ to = '/', size = 'md' }) {
  const iconBox =
    size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-9 w-9 rounded-lg';
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 focus:outline-none group"
    >
      <span
        className={`${iconBox} bg-[#0f2342] text-white flex items-center justify-center shadow-xs transition-colors group-hover:bg-[#16325c] dark:bg-blue-600 dark:group-hover:bg-blue-500`}
      >
        <BookOpenCheck className={iconSize} strokeWidth={2} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`${textSize} font-bold tracking-tight text-[#0f2342] dark:text-white font-display`}
        >
          Aspirants<span className="text-blue-600 dark:text-blue-400">Cafe</span>
        </span>
      </span>
    </Link>
  );
}
