import { ArrowLeft, Upload } from 'lucide-react';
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

  const subjectResources = useMemo(() => {
    if (!subject) return [];
    return resources.filter((r) => {
      const matchesSubject =
        r.subjectId === subject.id ||
        (r.subject || '').toLowerCase() === subject.name.toLowerCase();
      const matchesType =
        selectedType === 'All' || r.resourceType === selectedType;
      return matchesSubject && matchesType;
    });
  }, [resources, subject, selectedType]);

  if (!subject) {
    return (
      <AppLayout>
        <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-10 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
          <h1 className="text-xl font-extrabold text-[#111111] dark:text-white">
            Subject Not Found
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

  const course = (catalogue.courses || []).find(
    (c) => c.id === subject.courseId
  );
  const university = (catalogue.universities || []).find(
    (u) => u.id === subject.universityId
  );

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="border-b border-[#D9D9D9] pb-4 dark:border-[#2E2E2E]">
          <Link
            to={course ? `/catalogue/course/${course.id}` : '/catalogue'}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {course ? `Back to ${course.abbreviation}` : 'Back to Catalogue'}
          </Link>
        </div>

        {/* Subject Header */}
        <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#2E2E2E] dark:bg-[#181818] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {subject.code && (
                <span className="bg-[#2563EB] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  {subject.code}
                </span>
              )}
              {course && (
                <span className="border border-[#D9D9D9] bg-[#F2F1ED] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white">
                  {course.abbreviation}
                </span>
              )}
              {university && (
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#777777]">
                  {university.abbreviation}
                </span>
              )}
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] dark:text-white">
              {subject.name}
            </h1>
          </div>

          <Link
            to={`/upload?courseId=${encodeURIComponent(subject.courseId || '')}&subject=${encodeURIComponent(subject.name)}`}
            className="inline-flex items-center gap-2 bg-[#2563EB] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] shrink-0 self-start md:self-auto"
          >
            <Upload className="h-3.5 w-3.5" />
            Upload Material
          </Link>
        </div>

        {/* Syllabus & Unit-wise Structure */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818]">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-3 border-b border-[#D9D9D9] mb-4 dark:border-[#2E2E2E]">
              Official Syllabus
            </h2>
            <p className="text-sm text-[#777777] leading-relaxed whitespace-pre-line">
              {subject.syllabus || 'Syllabus details have not been added yet.'}
            </p>
          </div>

          <div className="lg:col-span-6 border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818]">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-3 border-b border-[#D9D9D9] mb-4 dark:border-[#2E2E2E]">
              Unit-wise Structure
            </h2>
            {subject.units && subject.units.length > 0 ? (
              <ul className="divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
                {subject.units.map((u, idx) => (
                  <li key={`${u}-${idx}`} className="py-2.5 text-sm text-[#111111] dark:text-white">
                    <span className="text-xs font-bold text-[#2563EB] mr-2">
                      UNIT {idx + 1}
                    </span>
                    {u}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#777777]">
                No unit-wise outline configured yet.
              </p>
            )}
          </div>
        </div>

        {/* Resource Type Filter Tabs */}
        <section className="space-y-6">
          <div className="flex flex-wrap gap-2 pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
            {['All', ...RESOURCE_TYPES].map((type) => {
              const active = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`border px-3 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? 'border-[#2563EB] bg-[#2563EB] text-white'
                      : 'border-[#D9D9D9] bg-[#FFFFFF] text-[#111111] hover:border-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>

          {subjectResources.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {subjectResources.map((res) => (
                <ResourceCard key={res.id} resource={res} />
              ))}
            </div>
          ) : (
            <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-10 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
              <p className="text-sm text-[#777777]">
                No resources found under this category for {subject.name}.
              </p>
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
