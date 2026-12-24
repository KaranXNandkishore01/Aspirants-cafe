import {
  LayoutDashboard,
  Library,
  Upload,
  User,
  Home,
  BookOpen,
  Settings,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../../hooks/useApp';

export function Sidebar({ isOpen, onClose }) {
  const { isAdmin } = useApp();

  const sidebarItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/catalogue', label: 'Course Catalogue', icon: BookOpen },
    { to: '/resources', label: 'Resource Library', icon: Library },
    ...(isAdmin
      ? [
          { to: '/upload', label: 'Upload Resource', icon: Upload },
          { to: '/admin/catalogue', label: 'Manage Catalogue', icon: Settings },
        ]
      : []),
    { to: '/profile', label: 'My Profile', icon: User },
    { to: '/', label: 'Public Homepage', icon: Home },
  ];
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-[#111111]/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-[#D9D9D9] bg-[#FFFFFF] pt-6 pb-8 transition-transform duration-200 ease-in-out dark:border-[#2E2E2E] dark:bg-[#111111] lg:static lg:z-0 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 lg:hidden mb-5 pb-3 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#111111] dark:text-white">
            Directory
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[#777777] hover:text-[#111111] dark:hover:text-white cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="px-4 space-y-1">
          <p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#777777]">
            Academic Index
          </p>
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 text-xs font-bold uppercase tracking-wider border-l-2 transition-colors ${
                    isActive
                      ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB] dark:bg-[#1D4ED8]/20 dark:text-[#DBEAFE]'
                      : 'border-transparent text-[#777777] hover:bg-[#F2F1ED] hover:text-[#111111] dark:hover:bg-[#181818] dark:hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="mx-4 mt-10 border-t border-[#D9D9D9] pt-5 dark:border-[#2E2E2E]">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
            Architecture
          </p>
          <p className="mt-2 text-xs text-[#777777] leading-relaxed">
            Local storage workspace structured for Amazon Cognito, S3 & DynamoDB.
          </p>
        </div>
      </aside>
    </>
  );
}
