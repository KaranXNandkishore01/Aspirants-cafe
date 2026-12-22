import {
  User,
  Download,
  Upload,
  Settings,
  Save,
  Building2,
  Mail,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ResourceCard } from '../components/resources/ResourceCard';
import { DEFAULT_USER } from '../data/mockData';
import { useApp } from '../hooks/useApp';
import { formatDate, formatFileSize } from '../utils/formatters';

export function ProfilePage() {
  const { user, resources, downloadHistory, updateProfile, login } = useApp();

  const activeUser = user || DEFAULT_USER;

  const [name, setName] = useState(activeUser.name);
  const [institution, setInstitution] = useState(activeUser.institution || '');
  const [role, setRole] = useState(activeUser.role || '');
  const [bio, setBio] = useState(activeUser.bio || '');
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    activeUser.notificationsEnabled ?? true
  );
  const [saving, setSaving] = useState(false);

  const uploadedResources = resources.filter(
    (r) =>
      r.uploadedBy.toLowerCase() === activeUser.name.toLowerCase() ||
      r.uploadedByEmail === activeUser.email
  );

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({
        name,
        institution,
        role,
        bio,
        notificationsEnabled,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        {!user && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
            <p className="text-xs text-amber-900 dark:text-amber-200">
              You are viewing a demo profile preview. Sign in to persist your own account session.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  login({
                    email: DEFAULT_USER.email,
                    password: 'demo-password',
                  })
                }
                className="rounded-lg bg-[#0f2342] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                Quick Demo Sign In
              </button>
              <Link
                to="/login"
                className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Login Page
              </Link>
            </div>
          </div>
        )}

        {/* Profile Header */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#0f2342] text-2xl font-bold text-white dark:bg-blue-600 font-display">
              {activeUser.avatarInitials}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold text-[#0f2342] dark:text-white">
                {activeUser.name}
              </h1>
              <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
                {activeUser.role}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" />
                  {activeUser.institution}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" />
                  {activeUser.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" />
                  Member since {formatDate(activeUser.joinedDate)}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Account Settings */}
          <form
            onSubmit={handleSaveSettings}
            className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 dark:border-slate-800 dark:bg-slate-900 h-fit"
          >
            <div className="flex items-center gap-2 text-base font-bold text-[#0f2342] dark:text-white">
              <Settings className="h-4 w-4" />
              <h2>Account Settings</h2>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Institution / University
              </label>
              <input
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Academic Track / Semester
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Bio
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <label className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-800 cursor-pointer">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Email digests for new study notes
              </span>
              <input
                type="checkbox"
                checked={notificationsEnabled}
                onChange={(e) => setNotificationsEnabled(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
            </label>

            <button
              type="submit"
              disabled={saving}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f2342] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#16325c] dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </form>

          {/* Uploaded Resources & Download Activity */}
          <div className="lg:col-span-2 space-y-6">
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Upload className="h-4 w-4 text-slate-500" />
                  <h2 className="text-lg font-bold text-[#0f2342] dark:text-white">
                    Uploaded Resources ({uploadedResources.length})
                  </h2>
                </div>
                <Link
                  to="/upload"
                  className="text-xs font-semibold text-blue-700 dark:text-blue-400"
                >
                  + Upload New
                </Link>
              </div>
              {uploadedResources.length > 0 ? (
                <div className="space-y-3">
                  {uploadedResources.map((res) => (
                    <ResourceCard key={res.id} resource={res} view="list" />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
                  You haven&apos;t uploaded any resources yet.
                </div>
              )}
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2 mb-4">
                <Download className="h-4 w-4 text-slate-500" />
                <h2 className="text-lg font-bold text-[#0f2342] dark:text-white">
                  Download Activity ({downloadHistory.length})
                </h2>
              </div>
              {downloadHistory.length > 0 ? (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {downloadHistory.map((item) => (
                    <div
                      key={`${item.resourceId}-${item.downloadedAt}`}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div className="min-w-0">
                        <Link
                          to={`/resources/${item.resourceId}`}
                          className="block truncate text-sm font-semibold text-slate-900 hover:text-blue-700 dark:text-slate-100"
                        >
                          {item.title}
                        </Link>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {item.category} • {item.fileType} ({formatFileSize(item.fileSize)})
                        </p>
                      </div>
                      <span className="text-xs text-slate-400 shrink-0">
                        {formatDate(item.downloadedAt)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No downloads recorded yet. Visit the{' '}
                  <Link
                    to="/resources"
                    className="font-semibold text-blue-700 dark:text-blue-400"
                  >
                    Resource Library
                  </Link>{' '}
                  to download study materials.
                </p>
              )}
            </section>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
