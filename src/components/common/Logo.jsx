import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo.png';
import logoDarkImg from '../../assets/logo-dark.png';

export function Logo({ to = '/', variant = 'text', size = 'md' }) {
  if (variant === 'navbar') {
    return (
      <Link to={to} className="inline-flex items-center focus:outline-none">
        <img
          src={logoImg}
          alt="AspirantsCafe"
          className="h-6 sm:h-7 w-auto object-contain dark:hidden"
        />
        <img
          src={logoDarkImg}
          alt="AspirantsCafe"
          className="hidden dark:block h-6 sm:h-7 w-auto object-contain"
        />
      </Link>
    );
  }

  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <Link to={to} className="inline-flex items-center focus:outline-none">
      <span
        className={`${textSize} font-extrabold tracking-tight text-[#111111] dark:text-white font-display`}
      >
        Aspirants<span className="text-[#2563EB]">Cafe</span>
      </span>
    </Link>
  );
}
