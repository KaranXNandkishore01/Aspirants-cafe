import { ArrowRight, Search, X, GraduationCap, Upload } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ResourceCard } from '../components/resources/ResourceCard';
import { useApp } from '../hooks/useApp';
import { catalogueService } from '../services/catalogueService';

const COURSES_PER_PAGE = 12;

export function CataloguePage() {
  const { catalogue, resources } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [degreeType, setDegreeType] = useState('All');
  const [visibleCoursesCount, setVisibleCoursesCount] = useState(COURSES_PER_PAGE);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const activeCategories = useMemo(
    () => (catalogue.categories || []).filter((c) => c.active !== false),
    [catalogue.categories]
  );

  const activeCourses = useMemo(
    () => (catalogue.courses || []).filter((c) => c.active !== false),
    [catalogue.courses]
  );

  const suggestions = useMemo(
    () => catalogueService.searchIndex(searchQuery, catalogue),
    [searchQuery, catalogue]
  );

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeCourses.filter((course) => {
      const matchesCat =
        selectedCategory === 'All' ||
        (course.categoryIds || []).includes(selectedCategory);
      const matchesDegree =
        degreeType === 'All' || course.degreeType === degreeType;
      const matchesQuery =
        !q ||
        course.abbreviation.toLowerCase().includes(q) ||
        course.fullName.toLowerCase().includes(q) ||
        (catalogue.specialisations || []).some(
          (s) =>
            (s.courseIds || []).includes(course.id) &&
            s.name.toLowerCase().includes(q)
        );
      return matchesCat && matchesDegree && matchesQuery;
    });
  }, [activeCourses, selectedCategory, degreeType, searchQuery, catalogue.specialisations]);

  const visibleCourses = filteredCourses.slice(0, visibleCoursesCount);
  const hasMoreCourses = visibleCoursesCount < filteredCourses.length;

  const recentResources = useMemo(
    () =>
      [...resources]
        .sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
        .slice(0, 3),
    [resources]
  );

  return (
    <AppLayout>
      <div className="space-y-10">
        {/* Header */}
        <div className="border-b border-[#D9D9D9] pb-6 dark:border-[#2E2E2E] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
              India Undergraduate Index
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] dark:text-white">
              Graduation Course Catalogue
            </h1>
            <p className="mt-2 text-sm text-[#777777]">
              {activeCategories.length} categories &bull; {activeCourses.length} canonical degrees &bull; {(catalogue.universities || []).filter((u) => u.active !== false).length} universities
            </p>
          </div>
          <Link
            to="/admin"
            className="inline-flex items-center gap-2 border border-[#111111] bg-[#FFFFFF] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white self-start md:self-auto"
          >
            Manage Catalogue
          </Link>
        </div>

        {/* Search with Autocomplete & Filters */}
        <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-5 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#777777]" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCoursesCount(COURSES_PER_PAGE);
                setShowSuggestions(true);
              }}
              placeholder="Search course (B.Tech, MBBS), branch (CSE, Physics), university (RGPV, DU), or subject code..."
              className="w-full min-h-[46px] border border-[#D9D9D9] bg-[#FFFFFF] py-3 pl-10 pr-9 text-sm text-[#111111] placeholder:text-[#777777] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#777777] hover:text-[#111111] dark:hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-30 border border-t-0 border-[#D9D9D9] bg-[#FFFFFF] divide-y divide-[#D9D9D9] dark:border-[#333333] dark:bg-[#181818] dark:divide-[#2E2E2E]">
                {suggestions.map((item) => (
                  <Link
                    key={`${item.type}-${item.id}-${item.label}`}
                    to={item.to}
                    className="flex items-center justify-between gap-4 px-4 py-2.5 hover:bg-[#EFF6FF] dark:hover:bg-[#1D4ED8]/20"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#111111] dark:text-white truncate">
                        {item.label}
                      </p>
                      <p className="text-[10px] uppercase tracking-wider text-[#777777]">
                        {item.sublabel}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] shrink-0">
                      {item.type}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setVisibleCoursesCount(COURSES_PER_PAGE);
              }}
              aria-label="Filter by category"
              className="border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2.5 text-xs font-semibold text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            >
              <option value="All">All 13 Categories</option>
              {activeCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              value={degreeType}
              onChange={(e) => {
                setDegreeType(e.target.value);
                setVisibleCoursesCount(COURSES_PER_PAGE);
              }}
              aria-label="Filter by degree type"
              className="border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2.5 text-xs font-semibold text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            >
              <option value="All">All Programme Types</option>
              <option value="Undergraduate">Undergraduate Degrees</option>
              <option value="Integrated">Integrated Programmes</option>
              <option value="Diploma">Diplomas</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setDegreeType('All');
                setVisibleCoursesCount(COURSES_PER_PAGE);
              }}
              className="border border-[#D9D9D9] bg-[#F2F1ED] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#111111] dark:text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* 13 Categories Grid */}
        <section>
          <div className="flex items-center justify-between pb-4 border-b border-[#D9D9D9] mb-6 dark:border-[#2E2E2E]">
            <h2 className="text-xl font-extrabold text-[#111111] dark:text-white">
              Categories ({activeCategories.length})
            </h2>
            {selectedCategory !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:underline cursor-pointer"
              >
                Show All Categories
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 border-t border-l border-[#D9D9D9] dark:border-[#2E2E2E]">
            {activeCategories.map((cat) => {
              const count = activeCourses.filter((c) =>
                (c.categoryIds || []).includes(cat.id)
              ).length;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(isSelected ? 'All' : cat.id);
                    setVisibleCoursesCount(COURSES_PER_PAGE);
                  }}
                  className={`text-left border-r border-b border-[#D9D9D9] p-5 transition-colors cursor-pointer dark:border-[#2E2E2E] ${
                    isSelected
                      ? 'bg-[#EFF6FF] dark:bg-[#1D4ED8]/20'
                      : 'bg-[#FFFFFF] hover:bg-[#F2F1ED] dark:bg-[#181818] dark:hover:bg-[#111111]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-widest text-[#2563EB]">
                      {cat.code}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-[#777777]">
                      {count} {count === 1 ? 'course' : 'courses'}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-[#111111] dark:text-white">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#777777] line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Courses Directory */}
        <section>
          <div className="flex items-center justify-between pb-4 border-b border-[#D9D9D9] mb-6 dark:border-[#2E2E2E]">
            <h2 className="text-xl font-extrabold text-[#111111] dark:text-white">
              Courses ({filteredCourses.length})
            </h2>
          </div>

          {visibleCourses.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {visibleCourses.map((course) => {
                  const branchCount = (catalogue.specialisations || []).filter(
                    (s) =>
                      s.active !== false &&
                      (s.courseIds || []).includes(course.id)
                  ).length;
                  const resourceCount = resources.filter(
                    (r) =>
                      r.courseId === course.id ||
                      (r.course || '')
                        .toLowerCase()
                        .includes(course.abbreviation.toLowerCase())
                  ).length;

                  return (
                    <Link
                      key={course.id}
                      to={`/catalogue/course/${course.id}`}
                      className="group flex flex-col justify-between border border-[#D9D9D9] bg-[#FFFFFF] p-5 transition-colors hover:border-[#2563EB] dark:border-[#2E2E2E] dark:bg-[#181818]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB]">
                            {course.abbreviation}
                          </span>
                          <span className="border border-[#D9D9D9] bg-[#F2F1ED] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white">
                            {course.degreeType}
                          </span>
                        </div>
                        <h3 className="mt-3 text-base font-bold text-[#111111] group-hover:text-[#2563EB] dark:text-white">
                          {course.fullName}
                        </h3>
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#D9D9D9] dark:border-[#2E2E2E] flex items-center justify-between text-[11px] uppercase tracking-wider text-[#777777]">
                        <span>
                          {branchCount > 0
                            ? `${branchCount} branches`
                            : 'Core programme'}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-[#2563EB]">
                          {resourceCount} resources
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {hasMoreCourses && (
                <div className="flex justify-center pt-6">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCoursesCount((prev) => prev + COURSES_PER_PAGE)
                    }
                    className="border border-[#111111] bg-[#FFFFFF] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white cursor-pointer"
                  >
                    Load More Courses ({filteredCourses.length - visibleCoursesCount} remaining)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-10 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
              <GraduationCap className="mx-auto h-8 w-8 text-[#777777]" />
              <p className="mt-3 text-sm font-bold text-[#111111] dark:text-white">
                No courses match your search
              </p>
              <p className="mt-1 text-xs text-[#777777]">
                Try clearing filters or searching by degree abbreviation (e.g., B.Tech, B.Sc., LL.B.).
              </p>
            </div>
          )}
        </section>

        {/* Recently Added Resources */}
        <section>
          <div className="flex items-center justify-between pb-4 border-b border-[#D9D9D9] mb-6 dark:border-[#2E2E2E]">
            <h2 className="text-xl font-extrabold text-[#111111] dark:text-white">
              Recently Added Resources
            </h2>
            <Link
              to="/upload"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <Upload className="h-3.5 w-3.5" />
              Upload Notes
            </Link>
          </div>
          {recentResources.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recentResources.map((res) => (
                <ResourceCard key={res.id} resource={res} />
              ))}
            </div>
          ) : (
            <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-8 text-center text-xs text-[#777777] dark:border-[#2E2E2E] dark:bg-[#181818]">
              No resources uploaded yet. Upload notes, PYQs, or lab manuals to link them to courses.
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
