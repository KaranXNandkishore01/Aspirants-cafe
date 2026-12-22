import {
  UploadCloud,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
  Cloud,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { CATEGORIES, SEMESTERS } from '../data/mockData';
import { useApp } from '../hooks/useApp';
import { formatFileSize } from '../utils/formatters';

const ALLOWED_EXTENSIONS = ['pdf', 'docx', 'ppt', 'pptx', 'png', 'jpg', 'jpeg', 'webp'];
const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB

export function UploadResourcePage() {
  const { user, addResource, addToast } = useApp();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState('');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [subject, setSubject] = useState('');
  const [course, setCourse] = useState('');
  const [semester, setSemester] = useState(SEMESTERS[0]);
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
      setFileError('File exceeds the 25 MB demo upload limit.');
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
    if (!subject.trim() || !course.trim()) {
      setFormError('Subject and Course / Branch are required.');
      return;
    }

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

    setTimeout(() => {
      clearInterval(interval);
      setUploadProgress(100);

      const created = addResource({
        title: title.trim(),
        description: description.trim(),
        category,
        subject: subject.trim(),
        course: course.trim(),
        semester,
        fileType: ext,
        fileSize: selectedFile.size,
        fileName: selectedFile.name,
        uploadedBy: user?.name || 'Aarav Sharma',
        uploadedByEmail: user?.email || 'aarav.sharma@aspirantscafe.edu',
        uploaderRole: user?.role || 'Student Contributor',
        tags: parsedTags.length > 0 ? parsedTags : [subject.trim(), category],
      });

      setIsUploading(false);
      setCreatedResourceId(created.id);
    }, 1050);
  };

  const handleResetForm = () => {
    setSelectedFile(null);
    setTitle('');
    setDescription('');
    setSubject('');
    setCourse('');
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

  return (
    <AppLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#0f2342] dark:text-white">
            Upload Academic Resource
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Share lecture notes, solved PYQs, presentations, or lab manuals with the AspirantsCafe community.
          </p>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-200">
          <Cloud className="h-4 w-4 shrink-0 mt-0.5 text-blue-700 dark:text-blue-400" />
          <p className="leading-relaxed">
            <strong>Mock Cloud Upload Mode:</strong> Files are validated locally and metadata is persisted to browser storage. No files are transmitted to Amazon S3 in this frontend MVP.
          </p>
        </div>

        {createdResourceId ? (
          <div className="rounded-xl border border-emerald-200 bg-white p-8 text-center dark:border-emerald-900/60 dark:bg-slate-900">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Resource Published Successfully
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Your resource &ldquo;{title}&rdquo; is now indexed in the AspirantsCafe library.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate(`/resources/${createdResourceId}`)}
                className="rounded-lg bg-[#0f2342] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#16325c] dark:bg-blue-600 cursor-pointer"
              >
                View Resource Page
              </button>
              <button
                type="button"
                onClick={handleResetForm}
                className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
              >
                Upload Another
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-slate-200 bg-white p-6 space-y-6 dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Drag & Drop Zone */}
            <div>
              <label className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                Select Document *
              </label>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
                  dragActive
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/30'
                    : 'border-slate-300 bg-slate-50/50 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-950/40'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx,.ppt,.pptx,.png,.jpg,.jpeg,.webp"
                  onChange={(e) => validateAndSetFile(e.target.files?.[0])}
                />
                <UploadCloud className="mx-auto h-9 w-9 text-slate-400" />
                <p className="mt-3 text-sm font-medium text-slate-800 dark:text-slate-200">
                  Drag and drop your file here, or{' '}
                  <span className="text-blue-700 underline dark:text-blue-400">
                    browse computer
                  </span>
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Supported formats: PDF, DOCX, PPT, PPTX, PNG, JPG (Max 25 MB)
                </p>
              </div>

              {fileError && (
                <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {fileError}
                </p>
              )}

              {selectedFile && (
                <div className="mt-3 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileText className="h-4 w-4 text-blue-700 shrink-0 dark:text-blue-400" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {selectedFile.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {formatFileSize(selectedFile.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    className="rounded p-1 text-slate-400 hover:text-rose-600"
                    aria-label="Remove file"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Metadata Fields */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Resource Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Computer Networks: TCP/IP & Congestion Control Notes"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Description *
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summarize key topics, syllabus coverage, and exam relevance..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Subject *
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Computer Networks"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Course / Branch *
                </label>
                <input
                  type="text"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  placeholder="e.g., B.Tech CSE / GATE"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Semester
                </label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                >
                  {SEMESTERS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="e.g., TCP/IP, Unit 3, University Exam, Solved"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            {formError && (
              <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {formError}
              </div>
            )}

            {isUploading && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span>Uploading to AspirantsCafe library...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full bg-[#0f2342] transition-all duration-200 dark:bg-blue-500"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={handleResetForm}
                disabled={isUploading}
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              >
                Reset
              </button>
              <button
                type="submit"
                disabled={isUploading}
                className="rounded-lg bg-[#0f2342] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#16325c] disabled:opacity-60 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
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
