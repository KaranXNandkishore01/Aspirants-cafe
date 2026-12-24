import { ArrowLeft, Download, ExternalLink, FileText, Pencil, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ResourceCard } from '../components/resources/ResourceCard';
import { CATEGORIES, SEMESTERS } from '../data/mockData';
import { useApp } from '../hooks/useApp';
import { resourceService } from '../services/resourceService';
import { fileStorage } from '../services/fileStorage';
import {
  formatDate,
  formatFileSize,
  formatNumber,
  getFileTypeStyles,
} from '../utils/formatters';

export function ResourceDetailsPage() {
  const { id } = useParams();
  const { resources, isAdmin, downloadResource, updateResource, recordView } = useApp();

  const resource = resources.find((r) => r.id === id);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loadingPreview, setLoadingPreview] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editSubject, setEditSubject] = useState('');
  const [editCourse, setEditCourse] = useState('');
  const [editSemester, setEditSemester] = useState('');
  const [editTags, setEditTags] = useState('');
  const [editFeatured, setEditFeatured] = useState(false);

  const openEditMode = () => {
    if (!resource || !isAdmin) return;
    setEditTitle(resource.title || '');
    setEditDescription(resource.description || '');
    setEditCategory(resource.category || CATEGORIES[0].name);
    setEditSubject(resource.subject || '');
    setEditCourse(resource.course || '');
    setEditSemester(resource.semester || SEMESTERS[0]);
    setEditTags((resource.tags || []).join(', '));
    setEditFeatured(Boolean(resource.featured));
    setIsEditing(true);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!isAdmin || !resource) return;
    const parsedTags = editTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    updateResource(resource.id, {
      title: editTitle.trim() || resource.title,
      description: editDescription.trim() || resource.description,
      category: editCategory,
      subject: editSubject.trim() || resource.subject,
      course: editCourse.trim() || resource.course,
      semester: editSemester,
      tags: parsedTags,
      featured: editFeatured,
    });
    setIsEditing(false);
  };

  useEffect(() => {
    if (resource) {
      recordView(resource.id);
    }
  }, [resource, recordView]);

  useEffect(() => {
    let active = true;
    let objectUrl = null;

    async function loadFile() {
      if (!resource) return;
      setLoadingPreview(true);
      const file = await fileStorage.getFile(resource.id);
      if (active && file) {
        objectUrl = URL.createObjectURL(file);
        setPreviewUrl(objectUrl);
      } else if (active) {
        setPreviewUrl(null);
      }
      if (active) setLoadingPreview(false);
    }

    loadFile();

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [resource]);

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
    ...(resource.branch ? [{ label: 'Branch', value: resource.branch }] : []),
    ...(resource.university
      ? [{ label: 'University', value: resource.university }]
      : []),
    ...(resource.resourceType
      ? [{ label: 'Resource Type', value: resource.resourceType }]
      : []),
    ...(resource.academicYear
      ? [{ label: 'Academic Year', value: resource.academicYear }]
      : []),
    ...(resource.unitNumber ? [{ label: 'Unit', value: resource.unitNumber }] : []),
    {
      label: 'Verification',
      value: resource.verificationStatus || 'Verified',
    },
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
        <div className="border-b border-[#D9D9D9] pb-4 dark:border-[#2E2E2E] flex items-center justify-between gap-4">
          <Link
            to="/resources"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Directory
          </Link>

          {isAdmin && (
            <button
              type="button"
              onClick={() => (isEditing ? setIsEditing(false) : openEditMode())}
              className="inline-flex items-center gap-1.5 border border-[#111111] bg-[#FFFFFF] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white cursor-pointer"
            >
              {isEditing ? (
                <>
                  <X className="h-3.5 w-3.5" />
                  Cancel Edit
                </>
              ) : (
                <>
                  <Pencil className="h-3.5 w-3.5" />
                  Edit Resource
                </>
              )}
            </button>
          )}
        </div>

        {isAdmin && isEditing && (
          <form
            onSubmit={handleSaveEdit}
            className="border border-[#2563EB] bg-[#FFFFFF] p-6 space-y-4 dark:bg-[#181818]"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
              Admin Update Mode
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#777777] mb-1.5">
                  Title
                </label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#777777] mb-1.5">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#777777] mb-1.5">
                  Category
                </label>
                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#777777] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={editSubject}
                  onChange={(e) => setEditSubject(e.target.value)}
                  className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#777777] mb-1.5">
                  Course
                </label>
                <input
                  type="text"
                  value={editCourse}
                  onChange={(e) => setEditCourse(e.target.value)}
                  className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#777777] mb-1.5">
                  Semester
                </label>
                <select
                  value={editSemester}
                  onChange={(e) => setEditSemester(e.target.value)}
                  className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
                >
                  {SEMESTERS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#777777] mb-1.5">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={editTags}
                  onChange={(e) => setEditTags(e.target.value)}
                  className="w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white"
                />
              </div>
              <label className="sm:col-span-2 flex items-center gap-2.5 text-xs font-semibold text-[#111111] dark:text-white cursor-pointer">
                <input
                  type="checkbox"
                  checked={editFeatured}
                  onChange={(e) => setEditFeatured(e.target.checked)}
                  className="h-4 w-4 accent-[#2563EB]"
                />
                Feature this resource on the homepage
              </label>
            </div>
            <div className="flex justify-end gap-3 pt-2 border-t border-[#D9D9D9] dark:border-[#2E2E2E]">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="border border-[#D9D9D9] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#111111] dark:border-[#333333] dark:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#2563EB] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        )}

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

        {/* Document Preview Section */}
        <section className="border border-[#D9D9D9] bg-[#FFFFFF] dark:border-[#2E2E2E] dark:bg-[#181818]">
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#2563EB]" />
              <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111] dark:text-white">
                Document Viewer
              </h2>
            </div>
            {previewUrl && (
              <a
                href={previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
              >
                Open in New Tab
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {loadingPreview ? (
            <div className="p-12 text-center text-xs uppercase tracking-wider text-[#777777]">
              Loading document preview...
            </div>
          ) : previewUrl ? (
            resource.fileType?.toUpperCase() === 'PDF' ? (
              <iframe
                src={previewUrl}
                title={resource.title}
                className="w-full h-[520px] sm:h-[680px] border-0 bg-[#F2F1ED]"
              />
            ) : ['PNG', 'JPG', 'JPEG', 'WEBP'].includes(
                resource.fileType?.toUpperCase()
              ) ? (
              <div className="p-6 bg-[#F2F1ED] dark:bg-[#111111] flex justify-center">
                <img
                  src={previewUrl}
                  alt={resource.title}
                  className="max-h-[640px] w-auto object-contain border border-[#D9D9D9] dark:border-[#2E2E2E]"
                />
              </div>
            ) : (
              <div className="p-10 text-center space-y-3">
                <p className="text-sm font-semibold text-[#111111] dark:text-white">
                  Inline browser preview is available for PDF and image files.
                </p>
                <p className="text-xs text-[#777777]">
                  Use the download button to open {resource.fileName} ({resource.fileType}) on your device.
                </p>
                <button
                  type="button"
                  onClick={() => downloadResource(resource.id)}
                  className="mt-2 inline-flex items-center gap-2 bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download {resource.fileType}
                </button>
              </div>
            )
          ) : (
            <div className="p-10 text-center text-xs text-[#777777]">
              No local file binary found for this resource. Upload a PDF or image to view it directly here.
            </div>
          )}
        </section>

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
