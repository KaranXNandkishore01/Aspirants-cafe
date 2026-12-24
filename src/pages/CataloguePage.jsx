import { ArrowRight, RotateCcw, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ResourceCard } from '../components/resources/ResourceCard';
import { DEGREE_TYPES } from '../data/catalogueSeed';
import { useApp } from '../hooks/useApp';

const COURSES_PER_PAGE = 12;

export function CataloguePage() {
  const { catalogue, resources } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(
    () => searchParams.get('category') || 'All'
  );
  const [selectedDegree, setSelectedDegree] = useState('All');
  const [selectedUniversity, setSelectedUniversity] = useState('All');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [visibleCount, setVisibleCount] = useState(COURSES_PER_PAGE);

  useEffect(() => {
    const catParam = searchParams.get('category');
    const qParam = searchParams.get('q');
    if (catParam !== null) setSelectedCategory(catParam);
    if (qParam !== null) setQuery(qParam);
  }, [searchParams]);

  const activeCategories = useMemo(
    () => catalogue.categories.filter((c) => c.active !== false),
    [catalogue.categories]
  );

  const activeCourses = useMemo(
    () => catalogue.courses.filter((c) => c.active !== false),
    [catalogue.courses]
  );

  const activeSpecialisations = useMemo(
    () => catalogue.specialisations.filter((s) => s.active !== false),
    [catalogue.specialisations]
  );

  const activeUniversities = useMemo(
    () => catalogue.universities.filter((u) => u.active !== false),
    [catalogue.universities]
  );

  // Autocomplete suggestions across courses, branches, universities, subjects
  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];

    const items = [];

    activeCourses.forEach((c) => {
      if (
        c.abbreviation.toLowerCase().includes(q) ||
        c.fullName.toLowerCase().includes(q)
      ) {
        items.push({
          type: 'Course',
          label: `${c.abbreviation} — ${c.fullName}`,
          to: `/catalogue/course/${c.id}`,
        });
      }
    });

    activeSpecialisations.forEach((s) => {
      if (s.name.toLowerCase().includes(q)) {
        const firstCourseId = s.courseIds?.[0];
        items.push({
          type: 'Branch',
          label: s.name,
          to: firstCourseId
            ? `/catalogue/course/${firstCourseId}?branch=${encodeURIComponent(s.name)}`
            : '/catalogue',
        });
      }
    });

    activeUniversities.forEach((u) => {
      if (
        u.shortName.toLowerCase().includes(q) ||
        u.fullName.toLowerCase().includes(q)
      ) {
        items.push({
          type: 'University',
          label: `${u.shortName} — ${u.fullName}`,
          action: () => {
            setSelectedUniversity(u.id);
            setQuery('');
            setShowSuggestions(false);
          },
        });
      }
    });

    (catalogue.subjects || []).forEach((sub) => {
      if (
        sub.name.toLowerCase().includes(q) ||
        (sub.code || '').toLowerCase().includes(q)
      ) {
        items.push({
          type: 'Subject',
          label: `${sub.code ? `${sub.code} • ` : ''}${sub.name}`,
          to: `/catalogue/subject/${sub.id}`,
        });
      }
    });

    return items.slice(0, 8);
  }, [
    query,
    activeCourses,
    activeSpecialisations,
    activeUniversities,
    catalogue.subjects,
  ]);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();

    return activeCourses.filter((course) => {
      const matchesCat =
        selectedCategory === 'All' ||
        (course.categoryIds || []).includes(selectedCategory);

      const matchesDegree =
        selectedDegree === 'All' || course.degreeType === selectedDegree;

      const matchesUni =
        selectedUniversity === 'All' ||
        (catalogue.schemes || []).some(
          (sc) =>
            sc.courseId === course.id && sc.universityId === selectedUniversity
        ) ||
        resources.some(
          (r) =>
            (r.courseId === course.id || r.course === course.abbreviation) &&
            r.universityId === selectedUniversity
        );

      const courseBranches = activeSpecialisations.filter((sp) =>
        (sp.courseIds || []).includes(course.id)
      );

      const matchesQuery =
        !q ||
        course.abbreviation.toLowerCase().includes(q) ||
        course.fullName.toLowerCase().includes(q) ||
        courseBranches.some((b) => b.name.toLowerCase().includes(q));

      return matchesCat && matchesDegree && matchesUni && matchesQuery;
    });
  }, [
    activeCourses,
    activeSpecialisations,
    catalogue.schemes,
    resources,
    query,
    selectedCategory,
    selectedDegree,
    selectedUniversity,
  ]);

  const visibleCourses = filteredCourses.slice(0, visibleCount);
  const hasMore = visibleCount < filteredCourses.length;

  const recentResources = useMemo(
    () =>
      [...resources]
        .sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
        .slice(0, 3),
    [resources]
  );

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedDegree('All');
    setSelectedUniversity('All');
    setVisibleCount(COURSES_PER_PAGE);
    setSearchParams({});
  };

  return (
    <AppLayout>
      <div className="space-y-10">
        {/* Header */}
        <div className="border-b border-[#D9D9D9] pb-6 dark:border-[#2E2E2E]">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
            Graduation (UG) Catalogue
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] dark:text-white">
            Academic Resources &amp; Courses
          </h1>
          <p className="mt-2 text-sm text-[#777777]">
            Explore {activeCategories.length} disciplines and {activeCourses.length} canonical undergraduate, integrated, and diploma courses across Indian universities.
          </p>
        </div>

        {/* Search with Autocomplete & Filters */}
        <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-5 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#777777]" />
            <input
              type="text"
              value={query}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
                setVisibleCount(COURSES_PER_PAGE);
              }}
              placeholder="Search by course (B.Tech, MBBS, BA LL.B.), branch, university (RGPV, AKTU, DU), subject or code..."
              className="w-full min-h-[46px] border border-[#D9D9D9] bg-[#FFFFFF] py-3 pl-10 pr-9 text-sm text-[#111111] placeholder:text-[#777777] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#777777] hover:text-[#111111] dark:hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-30 border border-t-0 border-[#D9D9D9] bg-[#FFFFFF] divide-y divide-[#D9D9D9] dark:border-[#333333] dark:bg-[#181818] dark:divide-[#2E2E2E]">
                {suggestions.map((s, idx) => (
                  <button
                    key={`${s.type}-${s.label}-${idx}`}
                    type="button"
                    onMouseDown={() => {
                      if (s.to) {
                        navigate(s.to);
                      } else if (s.action) {
                        s.action();
                      }
                    }}
                    className="flex w-full items-center justify-between px-4 py-2.5 text-left text-xs hover:bg-[#EFF6FF] dark:hover:bg-[#1D4ED8]/20 cursor-pointer"
                  >
                    <span className="font-semibold text-[#111111] dark:text-white truncate">
                      {s.label}
                    </span>
                    <span className="ml-3 shrink-0 text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                      {s.type}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setVisibleCount(COURSES_PER_PAGE);
              }}
              aria-label="Filter by category"
              className="border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2.5 text-xs font-semibold text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            >
              <option value="All">All 13 Categories</option>
              {activeCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code}. {c.name}
                </option>
              ))}
            </select>

            <select
              value={selectedDegree}
              onChange={(e) => {
                setSelectedDegree(e.target.value);
                setVisibleCount(COURSES_PER_PAGE);
              }}
              aria-label="Filter by programme type"
              className="border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2.5 text-xs font-semibold text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            >
              <option value="All">All Programme Types</option>
              {DEGREE_TYPES.map((dt) => (
                <option key={dt} value={dt}>
                  {dt}
                </option>
              ))}
            </select>

            <select
              value={selectedUniversity}
              onChange={(e) => {
                setSelectedUniversity(e.target.value);
                setVisibleCount(COURSES_PER_PAGE);
              }}
              aria-label="Filter by university"
              className="border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2.5 text-xs font-semibold text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            >
              <option value="All">All Universities ({activeUniversities.length})</option>
              {activeUniversities.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.shortName}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-1.5 border border-[#D9D9D9] bg-[#F2F1ED] px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#111111] dark:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>
        </div>

        {/* 13 Categories Grid */}
        <section>
          <div className="flex items-center justify-between pb-4 border-b border-[#D9D9D9] mb-6 dark:border-[#2E2E2E]">
            <h2 className="text-xl font-extrabold text-[#111111] dark:text-white">
              13 Course Categories
            </h2>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">
              Select a category to filter
            </span>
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
                    setVisibleCount(COURSES_PER_PAGE);
                  }}
                  className={`text-left border-r border-b border-[#D9D9D9] p-5 transition-colors cursor-pointer dark:border-[#2E2E2E] ${
                    isSelected
                      ? 'bg-[#EFF6FF] dark:bg-[#1D4ED8]/20'
                      : 'bg-[#FFFFFF] hover:bg-[#EFF6FF]/60 dark:bg-[#181818] dark:hover:bg-[#1D4ED8]/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB]">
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

        {/* Filtered Courses Directory */}
        <section>
          <div className="flex items-center justify-between pb-4 border-b border-[#D9D9D9] mb-6 dark:border-[#2E2E2E]">
            <h2 className="text-xl font-extrabold text-[#111111] dark:text-white">
              Available Courses ({filteredCourses.length})
            </h2>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
              Canonical Directory
            </span>
          </div>

          {visibleCourses.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleCourses.map((course) => {
                  const branchCount = activeSpecialisations.filter((sp) =>
                    (sp.courseIds || []).includes(course.id)
                  ).length;

                  return (
                    <Link
                      key={course.id}
                      to={`/catalogue/course/${course.id}`}
                      className="group flex flex-col justify-between border border-[#D9D9D9] bg-[#FFFFFF] p-5 transition-colors hover:border-[#2563EB] dark:border-[#2E2E2E] dark:bg-[#181818] dark:hover:border-[#2563EB]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                            {course.degreeType}
                          </span>
                          {branchCount > 0 && (
                            <span className="text-[10px] uppercase tracking-wider text-[#777777]">
                              {branchCount} branches
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3 text-lg font-extrabold text-[#111111] group-hover:text-[#2563EB] dark:text-white">
                          {course.abbreviation}
                        </h3>
                        <p className="mt-1 text-xs text-[#777777] line-clamp-2">
                          {course.fullName}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#D9D9D9] dark:border-[#2E2E2E] flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                        <span>Open Course</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </Link>
                  );
                })}
              </div>

              {hasMore && (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + COURSES_PER_PAGE)}
                    className="border border-[#111111] bg-[#FFFFFF] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white cursor-pointer"
                  >
                    Load More Courses ({filteredCourses.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-10 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
              <p className="text-sm font-semibold text-[#111111] dark:text-white">
                No courses matched your current filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer"
              >
                Reset Catalogue Filters
              </button>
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
              to="/resources"
              className="text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
            >
              All Resources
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
              No study materials have been published yet.
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
