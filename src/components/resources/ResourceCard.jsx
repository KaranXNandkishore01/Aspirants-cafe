import {
  Download,
  FileText,
  Calendar,
  User,
  ArrowUpRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  formatDate,
  formatFileSize,
  formatNumber,
  getFileTypeStyles,
} from '../../utils/formatters';
import { useApp } from '../../hooks/useApp';

export function ResourceCard({ resource, view = 'grid' }) {
  const { downloadResource } = useApp();

  const handleDownload = (e) => {
    e.preventDefault();
    e.stopPropagation();
    downloadResource(resource.id);
  };

  if (view === 'list') {
    return (
      <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-blue-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700">
        <div className="flex items-start gap-3.5 min-w-0">
          <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0f2342] dark:bg-slate-800 dark:text-blue-400">
            <FileText className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${getFileTypeStyles(
                  resource.fileType
                )}`}
              >
                {resource.fileType}
              </span>
              <span className="text-xs font-medium text-blue-700 dark:text-blue-400">
                {resource.category}
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {resource.semester}
              </span>
            </div>
            <Link
              to={`/resources/${resource.id}`}
              className="block text-sm sm:text-base font-semibold text-slate-900 group-hover:text-blue-700 dark:text-slate-100 dark:group-hover:text-blue-400 truncate"
            >
              {resource.title}
            </Link>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>{resource.subject}</span>
              <span className="inline-flex items-center gap-1">
                <User className="h-3.5 w-3.5" />
                {resource.uploadedBy}
              </span>
              <span>{formatFileSize(resource.fileSize)}</span>
              <span>{formatNumber(resource.downloads)} downloads</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            to={`/resources/${resource.id}`}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f2342] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#16325c] dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Download
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 truncate max-w-[70%]">
            {resource.category}
          </span>
          <span
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${getFileTypeStyles(
              resource.fileType
            )}`}
          >
            {resource.fileType}
          </span>
        </div>

        <Link
          to={`/resources/${resource.id}`}
          className="block text-base font-semibold text-slate-900 leading-snug group-hover:text-blue-700 dark:text-slate-100 dark:group-hover:text-blue-400 line-clamp-2"
        >
          {resource.title}
        </Link>

        <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {resource.description}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {resource.subject}
          </span>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {resource.semester}
          </span>
        </div>
      </div>

      <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
          <span className="inline-flex items-center gap-1.5 truncate">
            <User className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{resource.uploadedBy}</span>
          </span>
          <span className="inline-flex items-center gap-1 shrink-0">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(resource.uploadDate)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {formatFileSize(resource.fileSize)} • {formatNumber(resource.downloads)} downloads
          </span>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f2342] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#16325c] transition-colors dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Download
          </button>
        </div>
      </div>
    </div>
  );
}
