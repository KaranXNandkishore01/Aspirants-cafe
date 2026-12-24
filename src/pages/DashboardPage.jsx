import { Upload, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ResourceCard } from '../components/resources/ResourceCard';
import { useApp } from '../hooks/useApp';
import { formatDate, formatNumber } from '../utils/formatters';

export function DashboardPage() {
  const { user, isAdmin, resources, downloadHistory, recentIds } = useApp();

  const myUploads = user
    ? resources.filter(
        (r) =>
          r.uploadedBy.toLowerCase() === user.name.toLowerCase() ||
          r.uploadedByEmail === user.email
      )
    : [];

  const recentResources = recentIds
    .map((id) => resources.find((r) => r.id === id))
    .filter(Boolean)
    .slice(0, 3);

  const popularResources = [...resources]
    .sort((a, b) => (b.downloads || 0) - (a.downloads || 0))
    .slice(0, 3);

  const stats = [
    { index: '01', label: 'Available Resources', value: resources.length },
    { index: '02', label: 'My Uploads', value: myUploads.length },
    { index: '03', label: 'My Downloads', value: downloadHistory.length },
    {
      index: '04',
      label: 'Total Downloads',
      value: formatNumber(
        resources.reduce((acc, r) => acc + (r.downloads || 0), 0)
      ),
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-10">
        {/* Editorial Welcome Header */}
        <div className="border-b border-[#D9D9D9] pb-8 dark:border-[#2E2E2E] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
              Workspace Overview
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] dark:text-white">
              Welcome, {user ? user.name : 'Scholar'}
            </h1>
            <p className="mt-2 text-sm text-[#777777] dark:text-[#A3A3A3]">
              {user
                ? `${user.role}${user.institution ? ` • ${user.institution}` : ''}`
                : 'Sign in to sync your personal uploads and downloads across sessions.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/resources"
              className="border border-[#111111] bg-[#FFFFFF] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white"
            >
              Browse Library
            </Link>
            {isAdmin && (
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] transition-colors"
              >
                <Upload className="h-3.5 w-3.5" />
                Quick Upload
              </Link>
            )}
          </div>
        </div>

        {/* Typographic Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#D9D9D9] bg-[#FFFFFF] dark:border-[#2E2E2E] dark:bg-[#181818]">
          {stats.map((item) => (
            <div
              key={item.label}
              className="p-5 sm:p-6 border-r border-b border-[#D9D9D9] dark:border-[#2E2E2E]"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                  {item.label}
                </span>
                <span className="text-[11px] font-bold text-[#2563EB]">
                  {item.index}
                </span>
              </div>
              <p className="mt-4 text-3xl sm:text-4xl font-black text-[#111111] dark:text-white font-display">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Recently Accessed Materials */}
        <section>
          <div className="flex items-center justify-between pb-4 border-b border-[#D9D9D9] mb-6 dark:border-[#2E2E2E]">
            <h2 className="text-xl font-extrabold text-[#111111] dark:text-white">
              Recently Accessed
            </h2>
            <Link
              to="/resources"
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recentResources.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recentResources.map((res) => (
                <ResourceCard key={res.id} resource={res} />
              ))}
            </div>
          ) : (
            <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-8 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
              <p className="text-xs text-[#777777]">
                No recently accessed materials yet. Explore or upload resources to see them here.
              </p>
            </div>
          )}
        </section>

        {/* Recommended / Popular & Download History */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
              <h2 className="text-xl font-extrabold text-[#111111] dark:text-white">
                Recommended & Popular
              </h2>
              <Link
                to="/resources"
                className="text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
              >
                Directory
              </Link>
            </div>
            {popularResources.length > 0 ? (
              <div className="border-t border-x border-[#D9D9D9] dark:border-[#2E2E2E]">
                {popularResources.map((res) => (
                  <ResourceCard key={res.id} resource={res} view="list" />
                ))}
              </div>
            ) : (
              <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-8 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
                <p className="text-xs text-[#777777]">
                  No resources available yet. Upload your first study material to populate the dashboard.
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818] h-fit">
            <h2 className="text-xs font-bold uppercase tracking-[0.1em] text-[#111111] pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E] dark:text-white">
              Download History
            </h2>
            {downloadHistory.length > 0 ? (
              <ul className="divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
                {downloadHistory.slice(0, 6).map((item) => (
                  <li
                    key={`${item.resourceId}-${item.downloadedAt}`}
                    className="py-3.5"
                  >
                    <Link
                      to={`/resources/${item.resourceId}`}
                      className="block truncate text-sm font-bold text-[#111111] hover:text-[#2563EB] dark:text-white"
                    >
                      {item.title}
                    </Link>
                    <p className="text-[11px] uppercase tracking-wider text-[#777777] mt-1">
                      {item.fileType} &bull; {formatDate(item.downloadedAt)}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="pt-4">
                <p className="text-xs text-[#777777] leading-relaxed">
                  No downloads recorded in this session yet.
                </p>
                <Link
                  to="/resources"
                  className="mt-3 inline-block text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  Explore Resources &rarr;
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
