import { Link } from 'react-router-dom';
import { Logo } from '../common/Logo';
import { useApp } from '../../hooks/useApp';

export function Footer() {
  const { isAdmin } = useApp();
  return (
    <footer className="border-t border-[#D9D9D9] bg-[#FFFFFF] dark:border-[#2E2E2E] dark:bg-[#111111]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <Logo variant="text" />
            <p className="mt-3 max-w-md text-sm text-[#777777] leading-relaxed">
              Knowledge should be shared. A structured academic publishing platform for university notes, previous-year question papers, and study guides.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#111111] dark:text-white">
              Directory
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#777777]">
              <li>
                <Link to="/catalogue" className="hover:text-[#2563EB]">
                  Course Catalogue
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-[#2563EB]">
                  Resource Library
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#2563EB]">
                  Student Dashboard
                </Link>
              </li>
              {isAdmin && (
                <li>
                  <Link to="/upload" className="hover:text-[#2563EB]">
                    Upload Materials
                  </Link>
                </li>
              )}
              <li>
                <Link to="/profile" className="hover:text-[#2563EB]">
                  Account Profile
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#111111] dark:text-white">
              Account
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#777777]">
              <li>
                <Link to="/login" className="hover:text-[#2563EB]">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#2563EB]">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/forgot-password" className="hover:text-[#2563EB]">
                  Reset Password
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#D9D9D9] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.08em] text-[#777777] dark:border-[#2E2E2E]">
          <p>© {new Date().getFullYear()} AspirantsCafe</p>
          <p>
            Build by{' '}
            <a
              href="https://thevisarggalaxyindore.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#2563EB] hover:text-[#1D4ED8] hover:underline"
            >
              TheVisargGalaxy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
