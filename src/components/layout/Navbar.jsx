import {
  Menu,
  X,
  Sun,
  Moon,
  Upload,
  LogOut,
  User as UserIcon,
  LayoutDashboard,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Logo } from '../common/Logo';
import { useApp } from '../../hooks/useApp';

export function Navbar({ onToggleSidebar, showSidebarToggle = false }) {
  const { user, isAdmin, theme, toggleTheme, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/catalogue', label: 'Courses' },
    { to: '/resources', label: 'Library' },
    { to: '/dashboard', label: 'Dashboard' },
    ...(isAdmin
      ? [
          { to: '/upload', label: 'Upload' },
          { to: '/admin/catalogue', label: 'Admin' },
        ]
      : []),
  ];

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D9D9D9] bg-[#FFFFFF] dark:border-[#2E2E2E] dark:bg-[#111111]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          {showSidebarToggle && (
            <button
              type="button"
              onClick={onToggleSidebar}
              className="lg:hidden border border-[#D9D9D9] p-2 text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:text-white cursor-pointer"
              aria-label="Toggle workspace sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>
          )}
          <Logo variant="navbar" />
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `py-5 text-xs font-bold uppercase tracking-[0.08em] border-b-2 transition-colors ${
                  isActive
                    ? 'border-[#2563EB] text-[#2563EB]'
                    : 'border-transparent text-[#777777] hover:text-[#111111] dark:hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            className="border border-[#D9D9D9] p-2 text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:text-white cursor-pointer"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          {isAdmin && (
            <Link
              to="/upload"
              className="hidden sm:inline-flex items-center gap-1.5 border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload
            </Link>
          )}

          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <Link
                to="/profile"
                className="inline-flex items-center gap-2 border border-[#D9D9D9] bg-[#F2F1ED] px-3 py-1.5 text-xs font-semibold text-[#111111] hover:border-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white"
              >
                <span className="flex h-5 w-5 items-center justify-center bg-[#2563EB] text-[10px] font-bold text-white">
                  {user.avatarInitials}
                </span>
                <span className="max-w-[110px] truncate">{user.name}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="border border-[#D9D9D9] p-2 text-[#777777] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:hover:text-white cursor-pointer"
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link
                to="/login"
                className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#111111] hover:text-[#2563EB] dark:text-white"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="bg-[#2563EB] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] transition-colors"
              >
                Get Started
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden border border-[#D9D9D9] p-2 text-[#111111] dark:border-[#333333] dark:text-white cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#D9D9D9] bg-[#FFFFFF] px-4 py-4 space-y-1 dark:border-[#2E2E2E] dark:bg-[#111111]">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 text-xs font-bold uppercase tracking-wider border-l-2 ${
                  isActive
                    ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB] dark:bg-[#1D4ED8]/20'
                    : 'border-transparent text-[#777777] hover:text-[#111111] dark:hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-3 mt-2 border-t border-[#D9D9D9] dark:border-[#2E2E2E] flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#111111] dark:text-white"
                >
                  <UserIcon className="h-4 w-4 text-[#2563EB]" />
                  Profile ({user.name})
                </Link>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#111111] dark:text-white"
                >
                  <LayoutDashboard className="h-4 w-4 text-[#2563EB]" />
                  Student Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#777777] hover:text-[#111111] text-left cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="border border-[#D9D9D9] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#111111] dark:border-[#333333] dark:text-white"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-[#2563EB] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
