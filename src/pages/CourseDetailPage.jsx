import { ArrowLeft, Upload, BookOpen } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ResourceCard } from '../components/resources/ResourceCard';
import { useApp } from '../hooks/useApp';

export function CourseDetailPage() {
  const { courseId } = useParams();
  const [searchParams] = useSearchParams();
  const { catalogue, resources } = useApp();

  const [selectedBranch, setSelectedBranch] = useState(
    () => searchParams.get('branch') || 'All'
  );
  const [selectedUniversityId, setSelectedUniversityId] = useState('All');

  const course = (catalogue.courses || []).find((c) => c.id === courseId);

  const branches = useMemo(
    () =>
      (catalogue.specialisations || []).filter(
        (s) => s.active !== false && (s.courseIds || []).includes(courseId)
      ),
    [catalogue.specialisations, courseId]
  );

  const courseSchemes = useMemo(
    () =>
      (catalogue.schemes || []).filter(
        (sch) => sch.active !== false && sch.courseId === courseId
      ),
    [catalogue.schemes, courseId]
  );

  const courseSubjects = useMemo(
    () =>
      (catalogue.subjects || []).filter(
        (sub) =>
          sub.active !== false &&
          sub.courseId === courseId &&
          (selectedUniversityId === 'All' ||
            sub.universityId === selectedUniversityId)
      ),
    [catalogue.subjects, courseId, selectedUniversityId]
  );

  const courseResources = useMemo(
    () =>
      resources.filter((r) => {
        const matchesCourse =
          r.courseId === courseId ||
          (course &&
            (r.course || '')
              .toLowerCase()
              .includes(course.abbreviation.toLowerCase()));
        const matchesBranch =
          selectedBranch === 'All' ||
          (r.branch || '').toLowerCase() === selectedBranch.toLowerCase();
        const matchesUni =
          selectedUniversityId === 'All' ||
          r.universityId === selectedUniversityId;
        return matchesCourse && matchesBranch && matchesUni;
      }),
    [resources, courseId, course, selectedBranch, selectedUniversityId]
  );

  if (!course) {
    return (
      <AppLayout>
        <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-10 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
          <h1 className="text-xl font-extrabold text-[#111111] dark:text-white">
            Course Not Found
          </h1>
          <Link
            to="/catalogue"
            className="mt-4 inline-flex items-center gap-2 bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Catalogue
          </Link>
        </div>
      </AppLayout>
    );
  }

  const categories = (catalogue.categories || []).filter((cat) =>
    (course.categoryIds || []).includes(cat.id)
  );
  const universities = (catalogue.universities || []).filter(
    (u) => u.active !== false
  );

  return (
    <AppLayout>
      <div className="space-y-8">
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
        <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#2E2E2E] dark:bg-[#181818] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-[#2563EB] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                {course.abbreviation}
              </span>
              <span className="border border-[#D9D9D9] bg-[#F2F1ED] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white">
                {course.degreeType}
              </span>
              {categories.map((cat) => (
                <span
                  key={cat.id}
                  className="text-[11px] font-bold uppercase tracking-wider text-[#777777]"
                >
                  {cat.name}
                </span>
              ))}
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] dark:text-white">
              {course.fullName}
            </h1>
            <p className="mt-2 text-xs uppercase tracking-wider text-[#777777]">
              {branches.length} branches/specialisations &bull; {courseResources.length} resources available
            </p>
          </div>

          <Link
            to={`/upload?courseId=${encodeURIComponent(course.id)}`}
            className="inline-flex items-center gap-2 bg-[#2563EB] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] shrink-0 self-start md:self-auto"
          >
            <Upload className="h-3.5 w-3.5" />
            Upload for {course.abbreviation}
          </Link>
        </div>

        {/* Branches / Specialisations */}
        {branches.length > 0 && (
          <section className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818]">
            <div className="flex items-center justify-between pb-4 border-b border-[#D9D9D9] mb-4 dark:border-[#2E2E2E]">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                Branches &amp; Specialisations ({branches.length})
              </h2>
              {selectedBranch !== 'All' && (
                <button
                  type="button"
                  onClick={() => setSelectedBranch('All')}
                  className="text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:underline cursor-pointer"
                >
                  Show All
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {branches.map((br) => {
                const active = selectedBranch === br.name;
                return (
                  <button
                    key={br.id}
                    type="button"
                    onClick={() =>
                      setSelectedBranch(active ? 'All' : br.name)
                    }
                    className={`border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1D4ED8]/20 dark:text-[#DBEAFE]'
                        : 'border-[#D9D9D9] bg-[#F2F1ED] text-[#111111] hover:border-[#2563EB] dark:border-[#333333] dark:bg-[#111111] dark:text-white'
                    }`}
                  >
                    {br.name}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Universities & Schemes */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818] h-fit">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-4 border-b border-[#D9D9D9] mb-4 dark:border-[#2E2E2E]">
              Filter by University
            </h2>
            <select
              value={selectedUniversityId}
              onChange={(e) => setSelectedUniversityId(e.target.value)}
              aria-label="Filter by university"
              className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2.5 text-xs font-semibold text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            >
              <option value="All">All Supported Universities ({universities.length})</option>
              {universities.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.abbreviation} — {u.name}
                </option>
              ))}
            </select>

            <div className="mt-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#777777] mb-2">
                Configured Academic Schemes ({courseSchemes.length})
              </p>
              {courseSchemes.length > 0 ? (
                <ul className="divide-y divide-[#D9D9D9] border-t border-[#D9D9D9] dark:divide-[#2E2E2E] dark:border-[#2E2E2E]">
                  {courseSchemes.map((sch) => {
                    const uni = universities.find((u) => u.id === sch.universityId);
                    return (
                      <li key={sch.id} className="py-2.5 text-xs">
                        <p className="font-bold text-[#111111] dark:text-white">
                          {sch.name}
                        </p>
                        <p className="text-[11px] uppercase tracking-wider text-[#777777]">
                          {uni ? uni.abbreviation : 'University'} &bull; {sch.session || 'Active Scheme'}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-xs text-[#777777] leading-relaxed">
                  No university-specific schemes added yet. Administrators can add schemes and semesters in the{' '}
                  <Link to="/admin" className="font-bold text-[#2563EB] hover:underline">
                    Admin Dashboard
                  </Link>
                  .
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818] h-fit">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-4 border-b border-[#D9D9D9] mb-4 dark:border-[#2E2E2E]">
              Subjects ({courseSubjects.length})
            </h2>
            {courseSubjects.length > 0 ? (
              <div className="divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
                {courseSubjects.map((sub) => (
                  <Link
                    key={sub.id}
                    to={`/catalogue/subject/${sub.id}`}
                    className="flex items-center justify-between gap-4 py-3 hover:bg-[#EFF6FF] px-2 -mx-2 dark:hover:bg-[#1D4ED8]/15"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#111111] dark:text-white">
                        {sub.name}
                      </p>
                      <p className="text-[11px] uppercase tracking-wider text-[#777777]">
                        {sub.code || 'No Code'}
                      </p>
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      Open &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center space-y-2">
                <BookOpen className="mx-auto h-6 w-6 text-[#777777]" />
                <p className="text-xs text-[#777777]">
                  No subjects have been published for this course yet. Add official subjects per university in the Admin Dashboard.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Course Resources */}
        <section>
          <div className="flex items-center justify-between pb-4 border-b border-[#D9D9D9] mb-6 dark:border-[#2E2E2E]">
            <h2 className="text-xl font-extrabold text-[#111111] dark:text-white">
              Available Study Resources ({courseResources.length})
            </h2>
          </div>

          {courseResources.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {courseResources.map((res) => (
                <ResourceCard key={res.id} resource={res} />
              ))}
            </div>
          ) : (
            <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-10 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
              <p className="text-sm text-[#777777]">
                No resources uploaded for {course.abbreviation} yet.
              </p>
              <Link
                to={`/upload?courseId=${encodeURIComponent(course.id)}`}
                className="mt-4 inline-flex items-center gap-2 bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8]"
              >
                <Upload className="h-3.5 w-3.5" />
                Contribute First Resource
              </Link>
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
