import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ResourceCard } from '../components/resources/ResourceCard';
import { RESOURCE_TYPES } from '../data/catalogueSeed';
import { useApp } from '../hooks/useApp';

export function CourseDetailPage() {
  const { courseId } = useParams();
  const [searchParams] = useSearchParams();
  const { catalogue, resources } = useApp();

  const course = catalogue.courses.find((c) => c.id === courseId);
  const [selectedBranch, setSelectedBranch] = useState(
    () => searchParams.get('branch') || 'All'
  );
  const [selectedUniversity, setSelectedUniversity] = useState('All');

  const categories = useMemo(() => {
    if (!course) return [];
    return catalogue.categories.filter((cat) =>
      (course.categoryIds || []).includes(cat.id)
    );
  }, [catalogue.categories, course]);

  const branches = useMemo(() => {
    if (!course) return [];
    return catalogue.specialisations.filter(
      (s) => s.active !== false && (s.courseIds || []).includes(course.id)
    );
  }, [catalogue.specialisations, course]);

  const schemes = useMemo(() => {
    if (!course) return [];
    return (catalogue.schemes || []).filter((sc) => sc.courseId === course.id);
  }, [catalogue.schemes, course]);

  const courseResources = useMemo(() => {
    if (!course) return [];
    return resources.filter((r) => {
      const matchesCourse =
        r.courseId === course.id ||
        r.course?.toLowerCase() === course.abbreviation.toLowerCase();
      const matchesBranch =
        selectedBranch === 'All' || r.branch === selectedBranch;
      const matchesUni =
        selectedUniversity === 'All' || r.universityId === selectedUniversity;
      return matchesCourse && matchesBranch && matchesUni;
    });
  }, [resources, course, selectedBranch, selectedUniversity]);

  const courseSubjects = useMemo(() => {
    if (!course) return [];
    return (catalogue.subjects || []).filter((sub) => {
      const matchesCourse = sub.courseId === course.id;
      const matchesUni =
        selectedUniversity === 'All' || sub.universityId === selectedUniversity;
      return matchesCourse && matchesUni;
    });
  }, [catalogue.subjects, course, selectedUniversity]);

  const universitiesWithData = useMemo(() => {
    const uniIds = new Set([
      ...schemes.map((s) => s.universityId),
      ...courseSubjects.map((s) => s.universityId),
      ...courseResources.map((r) => r.universityId).filter(Boolean),
    ]);
    return catalogue.universities.filter(
      (u) => u.active !== false && (uniIds.size === 0 || uniIds.has(u.id))
    );
  }, [catalogue.universities, schemes, courseSubjects, courseResources]);

  const semestersList = useMemo(() => {
    if (!course) return [];
    const configured = (catalogue.semesters || []).filter(
      (sem) => sem.courseId === course.id
    );
    return configured.sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [catalogue.semesters, course]);

  if (!course) {
    return (
      <AppLayout>
        <div className="mx-auto max-w-2xl border border-[#D9D9D9] bg-[#FFFFFF] p-12 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
          <h1 className="text-xl font-extrabold text-[#111111] dark:text-white">
            Course Not Found
          </h1>
          <Link
            to="/catalogue"
            className="mt-6 inline-flex items-center gap-2 bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Catalogue
          </Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-10">
        <div className="border-b border-[#D9D9D9] pb-4 dark:border-[#2E2E2E]">
          <Link
            to="/catalogue"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Course Catalogue
          </Link>
        </div>

        {/* Course Header */}
        <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#2E2E2E] dark:bg-[#181818]">
          <div className="flex flex-wrap items-center gap-2.5 pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
            <span className="bg-[#EFF6FF] border border-[#DBEAFE] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8]">
              {course.degreeType}
            </span>
            {categories.map((cat) => (
              <span
                key={cat.id}
                className="text-[11px] font-bold uppercase tracking-wider text-[#777777]"
              >
                {cat.code}. {cat.name}
              </span>
            ))}
          </div>

          <h1 className="mt-5 text-3xl sm:text-4xl font-black tracking-tight text-[#111111] dark:text-white">
            {course.abbreviation}
          </h1>
          <p className="mt-1 text-base sm:text-lg text-[#777777]">
            {course.fullName}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {branches.length > 0 && (
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                aria-label="Filter by branch or specialisation"
                className="border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-semibold text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
              >
                <option value="All">
                  All Branches / Specialisations ({branches.length})
                </option>
                {branches.map((b) => (
                  <option key={b.id} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
            )}

            <select
              value={selectedUniversity}
              onChange={(e) => setSelectedUniversity(e.target.value)}
              aria-label="Filter by university"
              className="border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-semibold text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            >
              <option value="All">All Supported Universities</option>
              {universitiesWithData.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.shortName} — {u.fullName}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Branches / Specialisations */}
        {branches.length > 0 && (
          <section>
            <h2 className="text-lg font-extrabold text-[#111111] dark:text-white pb-3 border-b border-[#D9D9D9] mb-4 dark:border-[#2E2E2E]">
              Branches &amp; Specialisations ({branches.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              {branches.map((b) => {
                const active = selectedBranch === b.name;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBranch(active ? 'All' : b.name)}
                    className={`border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                        : 'border-[#D9D9D9] bg-[#FFFFFF] text-[#111111] hover:border-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white'
                    }`}
                  >
                    {b.name}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Semesters & Subjects */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818] h-fit">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-3 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
              Resource Availability
            </h2>
            <ul className="divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
              {RESOURCE_TYPES.map((type) => {
                const count = courseResources.filter(
                  (r) => r.resourceType === type
                ).length;
                return (
                  <li
                    key={type}
                    className="flex items-center justify-between py-2.5 text-xs"
                  >
                    <span className="text-[#111111] dark:text-white">{type}</span>
                    <span
                      className={`font-bold ${
                        count > 0 ? 'text-[#2563EB]' : 'text-[#777777]'
                      }`}
                    >
                      {count}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818]">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-3 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
                Configured Semesters &amp; Subjects
              </h2>

              {semestersList.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {semestersList.map((sem) => (
                    <span
                      key={sem.id}
                      className="border border-[#D9D9D9] bg-[#F2F1ED] px-3 py-1 text-xs font-bold text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white"
                    >
                      {sem.name}
                    </span>
                  ))}
                </div>
              )}

              {courseSubjects.length > 0 ? (
                <div className="mt-4 divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
                  {courseSubjects.map((sub) => (
                    <Link
                      key={sub.id}
                      to={`/catalogue/subject/${sub.id}`}
                      className="flex items-center justify-between py-3 hover:text-[#2563EB]"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#111111] dark:text-white">
                          {sub.name}
                        </p>
                        {sub.code && (
                          <p className="text-[11px] uppercase tracking-wider text-[#777777]">
                            Code: {sub.code}
                          </p>
                        )}
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-xs text-[#777777] leading-relaxed">
                  No university-specific schemes or subjects have been published for {course.abbreviation} yet. Administrators can add official university schemes and subjects from Manage Catalogue.
                </p>
              )}
            </div>

            <div>
              <h2 className="text-lg font-extrabold text-[#111111] dark:text-white pb-3 border-b border-[#D9D9D9] mb-4 dark:border-[#2E2E2E]">
                Course Resources ({courseResources.length})
              </h2>
              {courseResources.length > 0 ? (
                <div className="border-t border-x border-[#D9D9D9] dark:border-[#2E2E2E]">
                  {courseResources.map((res) => (
                    <ResourceCard key={res.id} resource={res} view="list" />
                  ))}
                </div>
              ) : (
                <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-8 text-center text-xs text-[#777777] dark:border-[#2E2E2E] dark:bg-[#181818]">
                  No resources uploaded for {course.abbreviation} yet.
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
