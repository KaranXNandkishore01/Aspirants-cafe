import { LayoutGrid, List, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { SearchBar } from '../components/common/SearchBar';
import { ResourceCard } from '../components/resources/ResourceCard';
import { CATEGORIES, FILE_TYPES, SEMESTERS } from '../data/mockData';
import { useApp } from '../hooks/useApp';

const PAGE_SIZE = 6;

export function ResourceLibraryPage() {
  const { resources } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(() => searchParams.get('q') || '');
  const [category, setCategory] = useState(
    () => searchParams.get('category') || 'All'
  );
  const [subject, setSubject] = useState('All');
  const [semester, setSemester] = useState('All');
  const [fileType, setFileType] = useState('All');
  const [sortBy, setSortBy] = useState('latest');
  const [viewMode, setViewMode] = useState('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const qParam = searchParams.get('q');
    const catParam = searchParams.get('category');
    if (qParam !== null) setSearch(qParam);
    if (catParam !== null) setCategory(catParam);
  }, [searchParams]);

  const subjects = useMemo(() => {
    const unique = Array.from(new Set(resources.map((r) => r.subject))).sort();
    return ['All', ...unique];
  }, [resources]);

  const filteredResources = useMemo(() => {
    const query = search.trim().toLowerCase();

    const list = resources.filter((res) => {
      const matchesSearch =
        !query ||
        res.title.toLowerCase().includes(query) ||
        res.description.toLowerCase().includes(query) ||
        res.subject.toLowerCase().includes(query) ||
        res.category.toLowerCase().includes(query) ||
        (res.tags || []).some((t) => t.toLowerCase().includes(query));

      const matchesCategory = category === 'All' || res.category === category;
      const matchesSubject = subject === 'All' || res.subject === subject;
      const matchesSemester = semester === 'All' || res.semester === semester;
      const matchesType =
        fileType === 'All' ||
        res.fileType.toUpperCase() === fileType.toUpperCase();

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSubject &&
        matchesSemester &&
        matchesType
      );
    });

    if (sortBy === 'popular') {
      return [...list].sort((a, b) => (b.downloads || 0) - (a.downloads || 0));
    }
    return [...list].sort(
      (a, b) => new Date(b.uploadDate) - new Date(a.uploadDate)
    );
  }, [resources, search, category, subject, semester, fileType, sortBy]);

  const visibleResources = filteredResources.slice(0, visibleCount);
  const hasMore = visibleCount < filteredResources.length;

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setSubject('All');
    setSemester('All');
    setFileType('All');
    setSortBy('latest');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({});
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0f2342] dark:text-white">
              Academic Resource Library
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Showing {filteredResources.length} verified study materials across 12 categories.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`rounded-md p-1.5 transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#0f2342] text-white dark:bg-blue-600'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                }`}
                aria-label="Grid view"
                title="Grid view"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`rounded-md p-1.5 transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#0f2342] text-white dark:bg-blue-600'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                }`}
                aria-label="List view"
                title="List view"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Search and Filters Bar */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col md:flex-row gap-3">
            <SearchBar
              value={search}
              onChange={(val) => {
                setSearch(val);
                setVisibleCount(PAGE_SIZE);
              }}
              className="flex-1"
              placeholder="Filter by keyword, subject, or tag (e.g., GATE, OS, Transformers)..."
            />

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-slate-400 hidden sm:block" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort resources"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
              >
                <option value="latest">Sort: Latest</option>
                <option value="popular">Sort: Most Popular</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by category"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by subject"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            >
              {subjects.map((subj) => (
                <option key={subj} value={subj}>
                  {subj === 'All' ? 'All Subjects' : subj}
                </option>
              ))}
            </select>

            <select
              value={semester}
              onChange={(e) => {
                setSemester(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by semester"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="All">All Semesters</option>
              {SEMESTERS.map((sem) => (
                <option key={sem} value={sem}>
                  {sem}
                </option>
              ))}
            </select>

            <select
              value={fileType}
              onChange={(e) => {
                setFileType(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by file type"
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200"
            >
              <option value="All">All File Types</option>
              {FILE_TYPES.map((ft) => (
                <option key={ft} value={ft}>
                  {ft}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>
        </div>

        {/* Results */}
        {visibleResources.length > 0 ? (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {visibleResources.map((res) => (
                  <ResourceCard key={res.id} resource={res} view="grid" />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {visibleResources.map((res) => (
                  <ResourceCard key={res.id} resource={res} view="list" />
                ))}
              </div>
            )}

            {hasMore && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-[#0f2342] hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Load More Resources ({filteredResources.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              No matching resources found
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Try clearing some filters or searching with broader academic keywords.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-lg bg-[#0f2342] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16325c] dark:bg-blue-600 cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
