import { LayoutGrid, List, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { SearchBar } from '../components/common/SearchBar';
import { ResourceCard } from '../components/resources/ResourceCard';
import { FILE_TYPES, SEMESTERS } from '../data/mockData';
import { RESOURCE_TYPES } from '../data/catalogueSeed';
import { useApp } from '../hooks/useApp';

const PAGE_SIZE = 6;

export function ResourceLibraryPage() {
  const { resources, catalogue } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(() => searchParams.get('q') || '');
  const [category, setCategory] = useState(
    () => searchParams.get('category') || 'All'
  );
  const [university, setUniversity] = useState('All');
  const [resourceType, setResourceType] = useState('All');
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

  const filteredResources = useMemo(() => {
    const query = search.trim().toLowerCase();

    const list = resources.filter((res) => {
      const matchesSearch =
        !query ||
        res.title.toLowerCase().includes(query) ||
        res.description.toLowerCase().includes(query) ||
        (res.subject || '').toLowerCase().includes(query) ||
        (res.course || '').toLowerCase().includes(query) ||
        (res.university || '').toLowerCase().includes(query) ||
        (res.category || '').toLowerCase().includes(query) ||
        (res.tags || []).some((t) => t.toLowerCase().includes(query));

      const matchesCategory = category === 'All' || res.category === category;
      const matchesUni =
        university === 'All' ||
        res.universityId === university ||
        res.university === university;
      const matchesResType =
        resourceType === 'All' || res.resourceType === resourceType;
      const matchesSemester = semester === 'All' || res.semester === semester;
      const matchesType =
        fileType === 'All' ||
        res.fileType.toUpperCase() === fileType.toUpperCase();

      return (
        matchesSearch &&
        matchesCategory &&
        matchesUni &&
        matchesResType &&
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
  }, [
    resources,
    search,
    category,
    university,
    resourceType,
    semester,
    fileType,
    sortBy,
  ]);

  const visibleResources = filteredResources.slice(0, visibleCount);
  const hasMore = visibleCount < filteredResources.length;

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setUniversity('All');
    setResourceType('All');
    setSemester('All');
    setFileType('All');
    setSortBy('latest');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({});
  };

  const selectClass = (active) =>
    `border px-3 py-2.5 text-xs font-semibold focus:border-[#2563EB] focus:outline-none ${
      active
        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1D4ED8]/20 dark:text-[#DBEAFE]'
        : 'border-[#D9D9D9] bg-[#FFFFFF] text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white'
    }`;

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
              Directory
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] dark:text-white">
              Academic Resource Library
            </h1>
            <p className="mt-2 text-xs uppercase tracking-wider text-[#777777]">
              {filteredResources.length}{' '}
              {filteredResources.length === 1 ? 'resource' : 'resources'} indexed
            </p>
          </div>

          <div className="inline-flex border border-[#D9D9D9] bg-[#FFFFFF] dark:border-[#333333] dark:bg-[#181818] self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`p-2.5 transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#777777] hover:text-[#111111] dark:hover:text-white'
              }`}
              aria-label="Grid view"
              title="Grid view"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`p-2.5 border-l border-[#D9D9D9] dark:border-[#333333] transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-[#2563EB] text-white'
                  : 'text-[#777777] hover:text-[#111111] dark:hover:text-white'
              }`}
              aria-label="List view"
              title="List view"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-5 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818]">
          <div className="flex flex-col md:flex-row gap-3">
            <SearchBar
              value={search}
              onChange={(val) => {
                setSearch(val);
                setVisibleCount(PAGE_SIZE);
              }}
              className="flex-1"
              placeholder="Search by keyword, subject, or tag..."
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort resources"
              className="border border-[#D9D9D9] bg-[#FFFFFF] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            >
              <option value="latest">Sort: Latest</option>
              <option value="popular">Sort: Most Popular</option>
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by category"
              className={selectClass(category !== 'All')}
            >
              <option value="All">All Categories</option>
              {catalogue.categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              value={university}
              onChange={(e) => {
                setUniversity(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by university"
              className={selectClass(university !== 'All')}
            >
              <option value="All">All Universities</option>
              {catalogue.universities.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.shortName}
                </option>
              ))}
            </select>

            <select
              value={resourceType}
              onChange={(e) => {
                setResourceType(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by resource type"
              className={selectClass(resourceType !== 'All')}
            >
              <option value="All">All Resource Types</option>
              {RESOURCE_TYPES.map((rt) => (
                <option key={rt} value={rt}>
                  {rt}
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
              className={selectClass(semester !== 'All')}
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
              className={selectClass(fileType !== 'All')}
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
              className="inline-flex items-center justify-center gap-1.5 border border-[#D9D9D9] bg-[#F2F1ED] px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#111111] dark:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Results */}
        {visibleResources.length > 0 ? (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {visibleResources.map((res) => (
                  <ResourceCard key={res.id} resource={res} view="grid" />
                ))}
              </div>
            ) : (
              <div className="border-t border-x border-[#D9D9D9] dark:border-[#2E2E2E]">
                {visibleResources.map((res) => (
                  <ResourceCard key={res.id} resource={res} view="list" />
                ))}
              </div>
            )}

            {hasMore && (
              <div className="flex justify-center pt-4">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="border border-[#111111] bg-[#FFFFFF] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white cursor-pointer"
                >
                  Load More ({filteredResources.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-12 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
            <h3 className="text-base font-bold text-[#111111] dark:text-white">
              No matching resources found
            </h3>
            <p className="mt-2 text-sm text-[#777777]">
              Adjust your filters or upload new academic materials to populate the directory.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
