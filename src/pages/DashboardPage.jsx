import {
  BookOpen,
  Download,
  Upload,
  TrendingUp,
  Clock,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ResourceCard } from '../components/resources/ResourceCard';
import { useApp } from '../hooks/useApp';
import { formatDate, formatNumber } from '../utils/formatters';

export function DashboardPage() {
  const { user, resources, downloadHistory, recentIds } = useApp();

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

  const totalDownloadsCount = downloadHistory.length;

  const stats = [
    {
      label: 'Total Available Resources',
      value: resources.length,
      icon: BookOpen,
      tone: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400',
    },
    {
      label: 'My Uploaded Resources',
      value: myUploads.length,
      icon: Upload,
      tone: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400',
    },
    {
      label: 'My Downloads',
      value: totalDownloadsCount,
      icon: Download,
      tone: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400',
    },
    {
      label: 'Community Downloads',
      value: formatNumber(
        resources.reduce((acc, r) => acc + (r.downloads || 0), 0)
      ),
      icon: TrendingUp,
      tone: 'bg-slate-100 text-[#0f2342] dark:bg-slate-800 dark:text-slate-200',
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Welcome & Quick Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
              Student Workspace
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#0f2342] dark:text-white">
              Welcome back, {user ? user.name : 'Scholar'}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {user
                ? `${user.role} • ${user.institution}`
                : 'Sign in to sync your personal uploads and downloads, or browse the full academic library.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/resources"
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Browse Library
            </Link>
            <Link
              to="/upload"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0f2342] px-4 py-2 text-sm font-semibold text-white hover:bg-[#16325c] dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Upload className="h-4 w-4" />
              Quick Upload
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </span>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${item.tone}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-3 text-2xl font-bold text-slate-900 dark:text-white font-display">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Recently Accessed Materials */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-500" />
              <h2 className="text-lg font-bold text-[#0f2342] dark:text-white">
                Recently Accessed Materials
              </h2>
            </div>
            <Link
              to="/resources"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {recentResources.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {recentResources.map((res) => (
                <ResourceCard key={res.id} resource={res} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900">
              <p className="text-xs text-slate-600 dark:text-slate-400">
                No recently accessed materials yet. Explore or upload resources to see them here.
              </p>
            </div>
          )}
        </section>

        {/* Popular Resources & Activity Overview */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0f2342] dark:text-white">
                Popular Resources
              </h2>
              <Link
                to="/resources"
                className="text-xs font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400"
              >
                See rankings
              </Link>
            </div>
            {popularResources.length > 0 ? (
              <div className="space-y-3">
                {popularResources.map((res) => (
                  <ResourceCard key={res.id} resource={res} view="list" />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  No resources available yet. Upload your first study material to populate the dashboard.
                </p>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 h-fit">
            <h2 className="text-base font-bold text-[#0f2342] dark:text-white mb-4">
              Activity Overview
            </h2>
            {downloadHistory.length > 0 ? (
              <ul className="space-y-3">
                {downloadHistory.slice(0, 5).map((item) => (
                  <li
                    key={`${item.resourceId}-${item.downloadedAt}`}
                    className="flex items-start gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0 dark:border-slate-800"
                  >
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400">
                      <FileText className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/resources/${item.resourceId}`}
                        className="block truncate text-xs font-semibold text-slate-800 hover:text-blue-700 dark:text-slate-200"
                      >
                        {item.title}
                      </Link>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Downloaded {item.fileType} • {formatDate(item.downloadedAt)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-lg bg-slate-50 p-4 text-center dark:bg-slate-800/50">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  No downloads recorded in this session yet. Download any resource from the library to track your activity here.
                </p>
                <Link
                  to="/resources"
                  className="mt-3 inline-block text-xs font-semibold text-blue-700 dark:text-blue-400"
                >
                  Explore Resources →
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
