import {
  ArrowLeft,
  Calendar,
  Download,
  Eye,
  FileText,
  Folder,
  GraduationCap,
  Tag,
  User,
} from 'lucide-react';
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
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Resource Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            The requested study material could not be located in the library.
          </p>
          <Link
            to="/resources"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0f2342] px-4 py-2 text-sm font-semibold text-white dark:bg-blue-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Library
          </Link>
        </div>
      </AppLayout>
    );
  }

  const related = resourceService.getRelatedResources(resource, 3);

  return (
    <AppLayout>
      <div className="space-y-8">
        <div>
          <Link
            to="/resources"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0f2342] dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Resource Library
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Resource Card */}
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                {resource.category}
              </span>
              <span
                className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold ${getFileTypeStyles(
                  resource.fileType
                )}`}
              >
                {resource.fileType}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {resource.semester}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2342] dark:text-white leading-snug">
              {resource.title}
            </h1>

            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {resource.description}
            </p>

            {resource.tags && resource.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Tag className="h-3.5 w-3.5 text-slate-400" />
                {resource.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0f2342] text-xs font-bold text-white dark:bg-blue-600">
                  {resource.uploadedBy
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {resource.uploadedBy}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {resource.uploaderRole || 'Verified Contributor'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => downloadResource(resource.id)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0f2342] px-6 py-3 text-sm font-semibold text-white hover:bg-[#16325c] transition-colors dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download {resource.fileType} ({formatFileSize(resource.fileSize)})
              </button>
            </div>
          </div>

          {/* Metadata Sidebar */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 h-fit space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Document Metadata
            </h2>

            <dl className="space-y-3.5 text-sm">
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <Folder className="h-4 w-4" />
                  Subject
                </dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100 text-right">
                  {resource.subject}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <GraduationCap className="h-4 w-4" />
                  Course
                </dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100 text-right">
                  {resource.course}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <FileText className="h-4 w-4" />
                  Format & Size
                </dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100 text-right">
                  {resource.fileType} • {formatFileSize(resource.fileSize)}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <Calendar className="h-4 w-4" />
                  Uploaded
                </dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100 text-right">
                  {formatDate(resource.uploadDate)}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <User className="h-4 w-4" />
                  Contributor
                </dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100 text-right">
                  {resource.uploadedBy}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <Download className="h-4 w-4" />
                  Downloads
                </dt>
                <dd className="font-semibold text-slate-900 dark:text-white">
                  {formatNumber(resource.downloads)}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <Eye className="h-4 w-4" />
                  Views
                </dt>
                <dd className="font-semibold text-slate-900 dark:text-white">
                  {formatNumber(resource.views || 120)}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Related Resources */}
        {related.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-[#0f2342] dark:text-white mb-4">
              Related Study Materials
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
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
