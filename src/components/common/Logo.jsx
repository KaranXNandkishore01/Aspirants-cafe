import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo.png';

export function Logo({ to = '/', variant = 'text', size = 'md' }) {
  if (variant === 'navbar') {
    return (
      <Link
        to={to}
        className="inline-flex items-center focus:outline-none rounded-lg dark:bg-white dark:px-2.5 dark:py-1"
      >
        <img
          src={logoImg}
          alt="Aspirant'sCafe"
          className="h-6 sm:h-7 w-auto object-contain"
        />
      </Link>
    );
  }

  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <Link
      to={to}
      className="inline-flex items-center focus:outline-none"
    >
      <span
        className={`${textSize} font-bold tracking-tight text-[#0f2342] dark:text-white font-display`}
      >
        Aspirant&apos;s<span className="text-blue-600 dark:text-blue-400">Cafe</span>
      </span>
    </Link>
  );
}
