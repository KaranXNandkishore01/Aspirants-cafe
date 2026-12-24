import { ArrowLeft } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ResourceCard } from '../components/resources/ResourceCard';
import { RESOURCE_TYPES } from '../data/catalogueSeed';
import { useApp } from '../hooks/useApp';

export function SubjectDetailPage() {
  const { subjectId } = useParams();
  const { catalogue, resources } = useApp();
  const [selectedType, setSelectedType] = useState('All');

  const subject = (catalogue.subjects || []).find((s) => s.id === subjectId);

  const course = subject
    ? catalogue.courses.find((c) => c.id === subject.courseId)
    : null;
  const university = subject
    ? catalogue.universities.find((u) => u.id === subject.universityId)
    : null;
  const semester = subject
    ? (catalogue.semesters || []).find((sem) => sem.id === subject.semesterId)
    : null;

  const subjectResources = useMemo(() => {
    if (!subject) return [];
    return resources.filter((r) => {
      const matchesSub =
        r.subjectId === subject.id ||
        r.subject?.toLowerCase() === subject.name.toLowerCase();
      const matchesType =
        selectedType === 'All' || r.resourceType === selectedType;
      return matchesSub && matchesType;
    });
  }, [resources, subject, selectedType]);

  if (!subject) {
    return (
      <AppLayout>
        <div className="mx-auto max-w-2xl border border-[#D9D9D9] bg-[#FFFFFF] p-12 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
          <h1 className="text-xl font-extrabold text-[#111111] dark:text-white">
            Subject Not Found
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
            to={course ? `/catalogue/course/${course.id}` : '/catalogue'}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {course ? `Back to ${course.abbreviation}` : 'Back to Catalogue'}
          </Link>
        </div>

        <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#2E2E2E] dark:bg-[#181818]">
          <div className="flex flex-wrap items-center gap-3 pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
            {subject.code && (
              <span className="bg-[#EFF6FF] border border-[#DBEAFE] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8]">
                {subject.code}
              </span>
            )}
            {course && (
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                {course.abbreviation}
              </span>
            )}
            {university && (
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                &bull; {university.shortName}
              </span>
            )}
            {semester && (
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                &bull; {semester.name}
              </span>
            )}
          </div>

          <h1 className="mt-5 text-3xl sm:text-4xl font-black tracking-tight text-[#111111] dark:text-white">
            {subject.name}
          </h1>

          {subject.syllabus && (
            <div className="mt-6 pt-6 border-t border-[#D9D9D9] dark:border-[#2E2E2E]">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB] mb-2">
                Official Syllabus Overview
              </h2>
              <p className="text-sm text-[#777777] leading-relaxed whitespace-pre-line">
                {subject.syllabus}
              </p>
            </div>
          )}

          {subject.units && subject.units.length > 0 && (
            <div className="mt-6 pt-6 border-t border-[#D9D9D9] dark:border-[#2E2E2E]">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB] mb-4">
                Unit-wise Structure
              </h2>
              <div className="divide-y divide-[#D9D9D9] border border-[#D9D9D9] dark:divide-[#2E2E2E] dark:border-[#2E2E2E]">
                {subject.units.map((u, idx) => (
                  <div key={idx} className="p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-white">
                      Unit {u.unitNumber || idx + 1}: {u.title}
                    </p>
                    {u.topics && (
                      <p className="mt-1 text-xs text-[#777777]">{u.topics}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Resource Type Filter Tabs */}
        <section className="space-y-4">
          <h2 className="text-lg font-extrabold text-[#111111] dark:text-white">
            Subject Resources ({subjectResources.length})
          </h2>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedType('All')}
              className={`border px-3 py-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                selectedType === 'All'
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-[#D9D9D9] bg-[#FFFFFF] text-[#111111] dark:border-[#333333] dark:bg-[#181818] dark:text-white'
              }`}
            >
              All Types
            </button>
            {RESOURCE_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  selectedType === type
                    ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                    : 'border-[#D9D9D9] bg-[#FFFFFF] text-[#111111] hover:border-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {subjectResources.length > 0 ? (
            <div className="border-t border-x border-[#D9D9D9] dark:border-[#2E2E2E]">
              {subjectResources.map((res) => (
                <ResourceCard key={res.id} resource={res} view="list" />
              ))}
            </div>
          ) : (
            <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-8 text-center text-xs text-[#777777] dark:border-[#2E2E2E] dark:bg-[#181818]">
              No resources uploaded for this subject yet.
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
