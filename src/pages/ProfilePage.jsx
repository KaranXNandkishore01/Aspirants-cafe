import { Save } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ResourceCard } from '../components/resources/ResourceCard';
import { DEFAULT_USER } from '../data/mockData';
import { useApp } from '../hooks/useApp';
import { formatDate, formatFileSize } from '../utils/formatters';

export function ProfilePage() {
  const { user, isAdmin, resources, downloadHistory, updateProfile } = useApp();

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

  const inputClass =
    'w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white';
  const labelClass =
    'block text-[11px] font-bold uppercase tracking-[0.08em] text-[#777777] mb-1.5';

  return (
    <AppLayout>
      <div className="space-y-8">
        {!user && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-2 border-[#2563EB] bg-[#EFF6FF] p-4 dark:bg-[#1D4ED8]/15">
            <p className="text-xs text-[#111111] dark:text-[#DBEAFE]">
              Guest profile preview. Sign in or create an account to persist your own profile.
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/login"
                className="bg-[#2563EB] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8]"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="border border-[#111111] bg-[#FFFFFF] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white"
              >
                Register
              </Link>
            </div>
          </div>
        )}

        {/* Profile Header */}
        <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 sm:p-8 dark:border-[#2E2E2E] dark:bg-[#181818]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center bg-[#2563EB] text-2xl font-black text-white font-display">
              {activeUser.avatarInitials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                {activeUser.role || 'Scholar'}
              </p>
              <h1 className="mt-1 text-3xl font-extrabold text-[#111111] dark:text-white">
                {activeUser.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs uppercase tracking-wider text-[#777777]">
                {activeUser.institution && <span>{activeUser.institution}</span>}
                {activeUser.email && <span>{activeUser.email}</span>}
                <span>Joined {formatDate(activeUser.joinedDate)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Account Settings */}
          <form
            onSubmit={handleSaveSettings}
            className="lg:col-span-4 border border-[#D9D9D9] bg-[#FFFFFF] p-6 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818] h-fit"
          >
            <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-3 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
              Account Settings
            </h2>

            <div>
              <label className={labelClass}>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Institution</label>
              <input
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Academic Track</label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Bio</label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className={inputClass}
              />
            </div>

            <label className="flex items-center justify-between gap-3 border border-[#D9D9D9] p-3 dark:border-[#333333] cursor-pointer">
              <span className="text-xs font-medium text-[#111111] dark:text-white">
                Email digests for new notes
              </span>
              <input
                type="checkbox"
                checked={notificationsEnabled}
                onChange={(e) => setNotificationsEnabled(e.target.checked)}
                className="h-4 w-4 accent-[#2563EB]"
              />
            </label>

            <button
              type="submit"
              disabled={saving}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#2563EB] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </form>

          {/* Uploaded Resources & Download Activity */}
          <div className="lg:col-span-8 space-y-8">
            <section className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
                <h2 className="text-lg font-extrabold text-[#111111] dark:text-white">
                  Uploaded Resources ({uploadedResources.length})
                </h2>
                {isAdmin && (
                  <Link
                    to="/upload"
                    className="text-xs font-bold uppercase tracking-wider text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    + Upload New
                  </Link>
                )}
              </div>
              {uploadedResources.length > 0 ? (
                <div className="border-t border-x border-[#D9D9D9] dark:border-[#2E2E2E]">
                  {uploadedResources.map((res) => (
                    <ResourceCard key={res.id} resource={res} view="list" />
                  ))}
                </div>
              ) : (
                <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-8 text-center text-xs text-[#777777] dark:border-[#2E2E2E] dark:bg-[#181818]">
                  You haven&apos;t uploaded any resources yet.
                </div>
              )}
            </section>

            <section className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818]">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
                Download Activity ({downloadHistory.length})
              </h2>
              {downloadHistory.length > 0 ? (
                <div className="divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
                  {downloadHistory.map((item) => (
                    <div
                      key={`${item.resourceId}-${item.downloadedAt}`}
                      className="flex items-center justify-between gap-4 py-3.5"
                    >
                      <div className="min-w-0">
                        <Link
                          to={`/resources/${item.resourceId}`}
                          className="block truncate text-sm font-bold text-[#111111] hover:text-[#2563EB] dark:text-white"
                        >
                          {item.title}
                        </Link>
                        <p className="text-[11px] uppercase tracking-wider text-[#777777] mt-0.5">
                          {item.category} &bull; {item.fileType} ({formatFileSize(item.fileSize)})
                        </p>
                      </div>
                      <span className="text-[11px] uppercase tracking-wider text-[#777777] shrink-0">
                        {formatDate(item.downloadedAt)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="pt-4 text-xs text-[#777777]">
                  No downloads recorded yet. Visit the{' '}
                  <Link
                    to="/resources"
                    className="font-bold text-[#2563EB] hover:underline"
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
