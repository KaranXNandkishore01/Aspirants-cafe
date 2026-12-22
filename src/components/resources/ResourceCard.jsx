import { Download, ArrowUpRight } from 'lucide-react';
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
      <div className="group grid grid-cols-1 md:grid-cols-12 items-center gap-4 border-b border-[#D9D9D9] bg-[#FFFFFF] px-5 py-4 transition-colors hover:bg-[#EFF6FF]/50 dark:border-[#2E2E2E] dark:bg-[#181818] dark:hover:bg-[#1D4ED8]/10">
        <div className="md:col-span-6 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span
              className={`inline-flex items-center border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getFileTypeStyles(
                resource.fileType
              )}`}
            >
              {resource.fileType}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
              {resource.category}
            </span>
            <span className="text-[11px] text-[#777777]">•</span>
            <span className="text-[11px] uppercase tracking-wider text-[#777777]">
              {resource.semester}
            </span>
          </div>
          <Link
            to={`/resources/${resource.id}`}
            className="block text-base font-bold text-[#111111] group-hover:text-[#2563EB] dark:text-white truncate"
          >
            {resource.title}
          </Link>
        </div>

        <div className="md:col-span-3 flex flex-col gap-0.5 text-xs text-[#777777]">
          <span className="font-medium text-[#111111] dark:text-[#E5E5E5] truncate">
            {resource.subject}
          </span>
          <span className="text-[11px] uppercase tracking-wider truncate">
            {resource.uploadedBy} • {formatDate(resource.uploadDate)}
          </span>
        </div>

        <div className="md:col-span-3 flex flex-wrap items-center md:justify-end gap-2 shrink-0">
          <Link
            to={`/resources/${resource.id}`}
            className="inline-flex min-h-[38px] items-center gap-1 border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#111111] dark:text-white"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Download
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex flex-col justify-between border border-[#D9D9D9] bg-[#FFFFFF] p-6 transition-colors hover:border-[#2563EB] dark:border-[#2E2E2E] dark:bg-[#181818] dark:hover:border-[#2563EB]">
      <div>
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#2563EB] truncate max-w-[72%]">
            {resource.category}
          </span>
          <span
            className={`inline-flex items-center border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getFileTypeStyles(
              resource.fileType
            )}`}
          >
            {resource.fileType}
          </span>
        </div>

        <Link
          to={`/resources/${resource.id}`}
          className="mt-4 block text-lg font-bold text-[#111111] leading-snug group-hover:text-[#2563EB] dark:text-white line-clamp-2"
        >
          {resource.title}
        </Link>

        <p className="mt-2.5 text-sm text-[#777777] dark:text-[#A3A3A3] line-clamp-2 leading-relaxed">
          {resource.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="border border-[#D9D9D9] bg-[#F2F1ED] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-[#E5E5E5]">
            {resource.subject}
          </span>
          <span className="border border-[#D9D9D9] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[#777777] dark:border-[#333333]">
            {resource.semester}
          </span>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[#D9D9D9] dark:border-[#2E2E2E]">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#777777] mb-3">
          <span className="truncate">{resource.uploadedBy}</span>
          <span className="shrink-0">{formatDate(resource.uploadDate)}</span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#777777]">
            {formatFileSize(resource.fileSize)} • {formatNumber(resource.downloads)} downloads
          </span>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Download
          </button>
        </div>
      </div>
    </div>
  );
}
