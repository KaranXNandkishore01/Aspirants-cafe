import { ArrowLeft, Download } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ResourceCard } from '../components/resources/ResourceCard';
import { useApp } from '../hooks/useApp';
import { resourceService } from '../services/resourceService';
import {
  formatDate,
  formatFileSize,
  formatNumber,
  getFileTypeStyles,
} from '../utils/formatters';

export function ResourceDetailsPage() {
  const { id } = useParams();
  const { resources, downloadResource, recordView } = useApp();

  const resource = resources.find((r) => r.id === id);

  useEffect(() => {
    if (resource) {
      recordView(resource.id);
    }
  }, [resource, recordView]);

  if (!resource) {
    return (
      <AppLayout>
        <div className="mx-auto max-w-2xl border border-[#D9D9D9] bg-[#FFFFFF] p-12 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
          <h1 className="text-xl font-extrabold text-[#111111] dark:text-white">
            Resource Not Found
          </h1>
          <p className="mt-2 text-sm text-[#777777]">
            The requested study material could not be located in the library.
          </p>
          <Link
            to="/resources"
            className="mt-6 inline-flex items-center gap-2 bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Library
          </Link>
        </div>
      </AppLayout>
    );
  }

  const related = resourceService.getRelatedResources(resource, 3);

  const metaRows = [
    { label: 'Subject', value: resource.subject },
    { label: 'Course', value: resource.course },
    {
      label: 'Format & Size',
      value: `${resource.fileType} • ${formatFileSize(resource.fileSize)}`,
    },
    { label: 'Uploaded', value: formatDate(resource.uploadDate) },
    { label: 'Contributor', value: resource.uploadedBy },
    { label: 'Downloads', value: formatNumber(resource.downloads) },
    { label: 'Views', value: formatNumber(resource.views || 1) },
  ];

  return (
    <AppLayout>
      <div className="space-y-10">
        <div className="border-b border-[#D9D9D9] pb-4 dark:border-[#2E2E2E]">
          <Link
            to="/resources"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Directory
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Main Editorial Column */}
          <div className="lg:col-span-8 border border-[#D9D9D9] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#2E2E2E] dark:bg-[#181818]">
            <div className="flex flex-wrap items-center gap-2.5 pb-5 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#2563EB]">
                {resource.category}
              </span>
              <span className="text-[#777777]">&bull;</span>
              <span
                className={`inline-flex items-center border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getFileTypeStyles(
                  resource.fileType
                )}`}
              >
                {resource.fileType}
              </span>
              <span className="text-[11px] uppercase tracking-wider text-[#777777]">
                {resource.semester}
              </span>
            </div>

            <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] dark:text-white leading-tight">
              {resource.title}
            </h1>

            <p className="mt-5 text-base text-[#777777] dark:text-[#A3A3A3] leading-relaxed">
              {resource.description}
            </p>

            {resource.tags && resource.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {resource.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#D9D9D9] bg-[#F2F1ED] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-[#D9D9D9] dark:border-[#2E2E2E] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#111111] dark:text-white">
                  {resource.uploadedBy}
                </p>
                <p className="text-[11px] uppercase tracking-wider text-[#777777] mt-0.5">
                  {resource.uploaderRole || 'Contributor'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => downloadResource(resource.id)}
                className="inline-flex items-center gap-2 bg-[#2563EB] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download {resource.fileType} ({formatFileSize(resource.fileSize)})
              </button>
            </div>
          </div>

          {/* Metadata Table Column */}
          <div className="lg:col-span-4 border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818] h-fit">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
              Document Specifications
            </h2>

            <dl className="divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
              {metaRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 py-3 text-xs"
                >
                  <dt className="uppercase tracking-wider text-[#777777]">
                    {row.label}
                  </dt>
                  <dd className="font-bold text-[#111111] dark:text-white text-right">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Related Resources */}
        {related.length > 0 && (
          <section>
            <h2 className="text-xl font-extrabold text-[#111111] dark:text-white pb-4 border-b border-[#D9D9D9] mb-6 dark:border-[#2E2E2E]">
              Related Materials
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ResourceCard key={item.id} resource={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </AppLayout>
  );
}
