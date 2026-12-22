import {
  LayoutDashboard,
  Library,
  Upload,
  User,
  Home,
  Cloud,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const SIDEBAR_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/resources', label: 'Resource Library', icon: Library },
  { to: '/upload', label: 'Upload Resource', icon: Upload },
  { to: '/profile', label: 'My Profile', icon: User },
  { to: '/', label: 'Public Homepage', icon: Home },
];

export function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-slate-200 bg-white pt-5 pb-6 transition-transform duration-200 ease-in-out dark:border-slate-800 dark:bg-slate-950 lg:static lg:z-0 lg:translate-x-0 lg:pt-6 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 lg:hidden mb-4">
          <span className="text-sm font-bold text-[#0f2342] dark:text-white font-display">
            Workspace Navigation
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="space-y-1 px-3">
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Academic Hub
          </p>
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0f2342] text-white dark:bg-blue-600'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="mx-3 mt-8 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0f2342] dark:text-blue-400">
            <Cloud className="h-4 w-4" />
            <span>Cloud-Ready MVP</span>
          </div>
          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Running in local demo mode. Auth and storage services are structured for Amazon Cognito & S3.
          </p>
        </div>
      </aside>
    </>
  );
}
