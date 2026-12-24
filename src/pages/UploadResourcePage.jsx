import {
  UploadCloud,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { SEMESTERS } from '../data/mockData';
import { RESOURCE_TYPES } from '../data/catalogueSeed';
import { useApp } from '../hooks/useApp';
import { formatFileSize } from '../utils/formatters';

const ALLOWED_EXTENSIONS = ['pdf', 'docx', 'ppt', 'pptx', 'png', 'jpg', 'jpeg', 'webp'];
const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024;

export function UploadResourcePage() {
  const { user, isAdmin, catalogue, addResource, addToast } = useApp();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState('');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(
    () => catalogue.categories[0]?.name || 'Engineering & Technology'
  );
  const [courseId, setCourseId] = useState(
    () => catalogue.courses[0]?.id || 'crs-btech'
  );
  const [branch, setBranch] = useState('');
  const [universityId, setUniversityId] = useState(
    () => catalogue.universities[0]?.id || 'uni-rgpv'
  );
  const [subject, setSubject] = useState('');
  const [semester, setSemester] = useState(SEMESTERS[0]);
  const [academicYear, setAcademicYear] = useState('2025-26');
  const [resourceType, setResourceType] = useState(RESOURCE_TYPES[0]);
  const [unitNumber, setUnitNumber] = useState('');
  const [tagsInput, setTagsInput] = useState('');

  const [formError, setFormError] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [createdResourceId, setCreatedResourceId] = useState(null);

  const validateAndSetFile = (file) => {
    setFileError('');
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setFileError(
        `Unsupported file format (.${ext}). Allowed: PDF, DOCX, PPT, PPTX, PNG, JPG, WEBP.`
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileError('File exceeds the 25 MB upload limit.');
      return;
    }

    setSelectedFile(file);
    if (!title.trim()) {
      const cleanName = file.name
        .replace(/\.[^/.]+$/, '')
        .replace(/[_-]+/g, ' ');
      setTitle(cleanName);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    validateAndSetFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!selectedFile) {
      setFormError('Please select a valid academic file to upload.');
      return;
    }
    if (title.trim().length < 5) {
      setFormError('Resource title must be at least 5 characters.');
      return;
    }
    if (description.trim().length < 15) {
      setFormError('Please provide a brief description (at least 15 characters).');
      return;
    }
    if (!subject.trim()) {
      setFormError('Subject name is required.');
      return;
    }

    const selectedCourseObj = catalogue.courses.find((c) => c.id === courseId);
    const selectedUniObj = catalogue.universities.find((u) => u.id === universityId);

    setIsUploading(true);
    setUploadProgress(10);

    const ext = selectedFile.name.split('.').pop()?.toUpperCase() || 'PDF';
    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          return 100;
        }
        return prev + 18;
      });
    }, 160);

    setTimeout(async () => {
      clearInterval(interval);
      setUploadProgress(100);

      const created = await addResource(
        {
          title: title.trim(),
          description: description.trim(),
          category,
          subject: subject.trim(),
          course: selectedCourseObj?.abbreviation || 'UG Course',
          courseId,
          branch: branch.trim() || 'General',
          university: selectedUniObj?.shortName || '',
          universityId,
          semester,
          academicYear: academicYear.trim(),
          resourceType,
          unitNumber: unitNumber.trim(),
          verificationStatus: 'Verified',
          fileType: ext,
          fileSize: selectedFile.size,
          fileName: selectedFile.name,
          uploadedBy: user?.name || 'Site Admin',
          uploadedByEmail: user?.email || '',
          uploaderRole: user?.role || 'Administrator',
          tags: parsedTags.length > 0 ? parsedTags : [subject.trim(), category],
        },
        selectedFile
      );

      setIsUploading(false);
      setCreatedResourceId(created.id);
    }, 1050);
  };

  const handleResetForm = () => {
    setSelectedFile(null);
    setTitle('');
    setDescription('');
    setSubject('');
    setBranch('');
    setUnitNumber('');
    setTagsInput('');
    setUploadProgress(0);
    setCreatedResourceId(null);
    setFormError('');
    setFileError('');
    addToast({
      type: 'info',
      title: 'Form cleared',
      message: 'Ready for a new resource upload.',
    });
  };

  const inputClass =
    'w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#777777] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white';

  const labelClass =
    'block text-[11px] font-bold uppercase tracking-[0.08em] text-[#777777] mb-2';

  if (!isAdmin) {
    return (
      <AppLayout>
        <div className="mx-auto max-w-2xl border border-[#D9D9D9] bg-[#FFFFFF] p-10 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
          <Shield className="mx-auto h-9 w-9 text-[#2563EB]" />
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
            Restricted Access
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-[#111111] dark:text-white">
            Admin Access Required
          </h1>
          <p className="mt-2 text-sm text-[#777777]">
            Only administrators can upload or update notes and academic resources. Public users can browse, view, and download published materials.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/resources"
              className="bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8]"
            >
              Browse Library
            </Link>
            <Link
              to="/login"
              className="border border-[#111111] bg-[#FFFFFF] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            >
              Sign In as Admin
            </Link>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="border-b border-[#D9D9D9] pb-6 dark:border-[#2E2E2E]">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
            Contribution
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] dark:text-white">
            Upload Academic Resource
          </h1>
          <p className="mt-2 text-sm text-[#777777]">
            Publish lecture notes, solved PYQs, presentations, or lab manuals to the library.
          </p>
        </div>

        <div className="border-l-2 border-[#2563EB] bg-[#EFF6FF] p-4 text-xs text-[#111111] dark:bg-[#1D4ED8]/15 dark:text-[#DBEAFE]">
          <strong>Local Storage Workspace:</strong> Files are validated client-side and persisted locally, structured for future Amazon S3 pre-signed URL integration.
        </div>

        {createdResourceId ? (
          <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-10 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#2563EB]" />
            <h2 className="mt-4 text-xl font-extrabold text-[#111111] dark:text-white">
              Resource Published
            </h2>
            <p className="mt-2 text-sm text-[#777777]">
              &ldquo;{title}&rdquo; is now indexed in the AspirantsCafe library.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate(`/resources/${createdResourceId}`)}
                className="bg-[#2563EB] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer"
              >
                View Resource
              </button>
              <button
                type="button"
                onClick={handleResetForm}
                className="border border-[#111111] bg-[#FFFFFF] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#111111] dark:text-white cursor-pointer"
              >
                Upload Another
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6 dark:border-[#2E2E2E] dark:bg-[#181818]"
          >
            {/* Drag & Drop Zone */}
            <div>
              <label className={labelClass}>Document File *</label>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`cursor-pointer border border-dashed p-10 text-center transition-colors ${
                  dragActive
                    ? 'border-[#2563EB] bg-[#EFF6FF] dark:bg-[#1D4ED8]/20'
                    : 'border-[#D9D9D9] bg-[#F2F1ED] hover:border-[#2563EB] dark:border-[#333333] dark:bg-[#111111]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx,.ppt,.pptx,.png,.jpg,.jpeg,.webp"
                  onChange={(e) => validateAndSetFile(e.target.files?.[0])}
                />
                <UploadCloud className="mx-auto h-8 w-8 text-[#2563EB]" />
                <p className="mt-3 text-sm font-bold text-[#111111] dark:text-white">
                  Drop file here or{' '}
                  <span className="text-[#2563EB] underline">browse</span>
                </p>
                <p className="mt-1.5 text-[11px] uppercase tracking-wider text-[#777777]">
                  PDF, DOCX, PPT, PPTX, PNG, JPG (Max 25 MB)
                </p>
              </div>

              {fileError && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#111111] dark:text-white">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                  {fileError}
                </p>
              )}

              {selectedFile && (
                <div className="mt-3 flex items-center justify-between border border-[#2563EB] bg-[#EFF6FF] px-4 py-3 dark:bg-[#1D4ED8]/20">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="h-4 w-4 text-[#2563EB] shrink-0" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#111111] dark:text-white">
                        {selectedFile.name}
                      </p>
                      <p className="text-[11px] uppercase tracking-wider text-[#777777]">
                        {formatFileSize(selectedFile.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    className="p-1 text-[#777777] hover:text-[#111111] dark:hover:text-white cursor-pointer"
                    aria-label="Remove file"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Metadata Fields */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={labelClass}>Resource Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Computer Networks: TCP/IP & Congestion Control"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Description *</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summarise key topics, syllabus coverage, and exam relevance..."
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={inputClass}
                >
                  {catalogue.categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.code}. {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Course *</label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className={inputClass}
                >
                  {catalogue.courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.abbreviation} — {c.fullName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Branch / Specialisation</label>
                <input
                  type="text"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  placeholder="e.g., Computer Science Engineering"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>University *</label>
                <select
                  value={universityId}
                  onChange={(e) => setUniversityId(e.target.value)}
                  className={inputClass}
                >
                  {catalogue.universities.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.shortName} — {u.fullName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Subject *</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Data Structures"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Resource Type *</label>
                <select
                  value={resourceType}
                  onChange={(e) => setResourceType(e.target.value)}
                  className={inputClass}
                >
                  {RESOURCE_TYPES.map((rt) => (
                    <option key={rt} value={rt}>
                      {rt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Semester / Year</label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className={inputClass}
                >
                  {SEMESTERS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Academic Year</label>
                <input
                  type="text"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  placeholder="e.g., 2025-26"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Unit Number (Optional)</label>
                <input
                  type="text"
                  value={unitNumber}
                  onChange={(e) => setUnitNumber(e.target.value)}
                  placeholder="e.g., Unit 1"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Tags (comma-separated)</label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="e.g., PYQ, Solved, CBCS"
                  className={inputClass}
                />
              </div>
            </div>

            {formError && (
              <div className="flex items-center gap-2 border-l-2 border-[#111111] bg-[#F2F1ED] px-4 py-3 text-xs font-semibold text-[#111111] dark:border-white dark:bg-[#111111] dark:text-white">
                <AlertCircle className="h-4 w-4 shrink-0 text-[#2563EB]" />
                {formError}
              </div>
            )}

            {isUploading && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#111111] dark:text-white">
                  <span>Publishing to Library...</span>
                  <span className="text-[#2563EB]">{uploadProgress}%</span>
                </div>
                <div className="h-1.5 w-full bg-[#D9D9D9] dark:bg-[#333333]">
                  <div
                    className="h-full bg-[#2563EB] transition-all duration-200"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#D9D9D9] dark:border-[#2E2E2E]">
              <button
                type="button"
                onClick={handleResetForm}
                disabled={isUploading}
                className="border border-[#D9D9D9] bg-[#FFFFFF] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-50 dark:border-[#333333] dark:bg-[#111111] dark:text-white cursor-pointer"
              >
                Reset
              </button>
              <button
                type="submit"
                disabled={isUploading}
                className="bg-[#2563EB] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {isUploading ? 'Publishing...' : 'Publish Resource'}
              </button>
            </div>
          </form>
        )}
      </div>
    </AppLayout>
  );
}
