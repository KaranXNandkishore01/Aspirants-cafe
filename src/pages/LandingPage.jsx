import {
  ArrowRight,
  Upload,
  Compass,
  Cpu,
  Monitor,
  Brain,
  BarChart3,
  Sigma,
  Code2,
  Award,
  FileQuestion,
  ClipboardList,
  Briefcase,
  GraduationCap,
  BookOpen,
  Layers,
  ShieldCheck,
  Cloud,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SearchBar } from '../components/common/SearchBar';
import { ResourceCard } from '../components/resources/ResourceCard';
import {
  CATEGORIES,
  PLATFORM_BENEFITS,
} from '../data/mockData';
import { useApp } from '../hooks/useApp';

const ICON_MAP = {
  Cpu,
  Monitor,
  Brain,
  BarChart3,
  Sigma,
  Code2,
  Award,
  FileQuestion,
  ClipboardList,
  Briefcase,
  GraduationCap,
  BookOpen,
  Layers,
  ShieldCheck,
  Cloud,
  Sparkles,
};

export function LandingPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { resources } = useApp();
  const navigate = useNavigate();

  const handleSearch = (query) => {
    const trimmed = query.trim();
    navigate(
      trimmed
        ? `/resources?q=${encodeURIComponent(trimmed)}`
        : '/resources'
    );
  };

  const recentResources = [...resources]
    .sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
    .slice(0, 3);

  const featuredResources = resources.filter((r) => r.featured).slice(0, 3);
  const totalDownloads = resources.reduce((acc, r) => acc + (r.downloads || 0), 0);
  const uniqueSubjects = new Set(resources.map((r) => r.subject)).size;

  const platformStats = [
    { label: 'Published Resources', value: resources.length },
    { label: 'Academic Categories', value: CATEGORIES.length },
    { label: 'Subjects Covered', value: uniqueSubjects },
    { label: 'Total Downloads', value: totalDownloads },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800 dark:border-blue-800/60 dark:bg-blue-950/60 dark:text-blue-300">
                <span>Cloud-Powered Academic Library</span>
                <span className="text-blue-400">•</span>
                <span>Your Knowledge Hub. Your Success Journey.</span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0f2342] sm:text-5xl dark:text-white leading-[1.15]">
                Discover, organize, and share trusted academic resources.
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                AspirantsCafe brings together curated university lecture notes, solved previous-year question papers, coding sheets, and competitive exam guides in one structured digital library.
              </p>

              <div className="mt-8 mx-auto max-w-2xl">
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  onSubmit={handleSearch}
                  showButton
                  buttonLabel="Search Library"
                  placeholder="Search Operating Systems, GATE PYQs, Linear Algebra, System Design..."
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/resources"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0f2342] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#16325c] transition-colors dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <Compass className="h-4 w-4" />
                  Explore Resources
                </Link>
                <Link
                  to="/upload"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Upload className="h-4 w-4" />
                  Upload Resources
                </Link>
              </div>
            </div>

            {/* Platform Statistics */}
            <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {platformStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#0f2342] dark:text-white font-display">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Categories */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#0f2342] dark:text-white">
                Browse Academic Categories
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Twelve curated disciplines structured for engineering, data science, and competitive exams.
              </p>
            </div>
            <Link
              to="/resources"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400"
            >
              View all resources
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.iconName] || BookOpen;
              const categoryCount = resources.filter(
                (r) => r.category === cat.name
              ).length;
              return (
                <Link
                  key={cat.id}
                  to={`/resources?category=${encodeURIComponent(cat.name)}`}
                  className="group rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-blue-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0f2342] group-hover:bg-blue-50 group-hover:text-blue-700 dark:bg-slate-800 dark:text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {categoryCount} {categoryCount === 1 ? 'file' : 'files'}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-slate-900 group-hover:text-blue-700 dark:text-slate-100 dark:group-hover:text-blue-400">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured Study Materials */}
        <section className="border-y border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-[#0f2342] dark:text-white">
                  Featured Study Materials
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  High-impact notes and solved question banks recommended by top-performing peers.
                </p>
              </div>
              <Link
                to="/resources"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400"
              >
                Explore library
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {featuredResources.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {featuredResources.map((res) => (
                  <ResourceCard key={res.id} resource={res} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  No featured study materials yet. Upload your own notes to populate the library.
                </p>
                <Link
                  to="/upload"
                  className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#0f2342] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16325c] dark:bg-blue-600"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Upload Resource
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Recently Uploaded Resources */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#0f2342] dark:text-white">
                Recently Uploaded Resources
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Freshly contributed lecture slides, assignments, and formula sheets.
              </p>
            </div>
            <Link
              to="/upload"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400"
            >
              Contribute a resource
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {recentResources.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {recentResources.map((res) => (
                <ResourceCard key={res.id} resource={res} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-8 text-center dark:border-slate-700 dark:bg-slate-900/50">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Your resource library is currently empty. Add your original notes, PYQs, or presentations to get started.
              </p>
              <Link
                to="/upload"
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#0f2342] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16325c] dark:bg-blue-600"
              >
                <Upload className="h-3.5 w-3.5" />
                Upload Your First Resource
              </Link>
            </div>
          )}
        </section>

        {/* Benefits of AspirantsCafe */}
        <section className="border-t border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/30">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="text-2xl font-bold text-[#0f2342] dark:text-white">
                Why AspirantsCafe
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Designed from the ground up as a reliable academic workspace rather than a cluttered file dump.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PLATFORM_BENEFITS.map((benefit) => {
                const Icon = ICON_MAP[benefit.iconName] || Sparkles;
                return (
                  <div
                    key={benefit.title}
                    className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-slate-900 dark:text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
