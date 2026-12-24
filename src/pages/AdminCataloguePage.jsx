import { CheckCircle2, Plus, Shield, Trash2, Upload } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { DEGREE_TYPES } from '../data/catalogueSeed';
import { useApp } from '../hooks/useApp';

const TABS = [
  { id: 'categories', label: 'Categories' },
  { id: 'courses', label: 'Courses' },
  { id: 'specialisations', label: 'Branches' },
  { id: 'universities', label: 'Universities' },
  { id: 'schemes', label: 'Schemes & Semesters' },
  { id: 'subjects', label: 'Subjects' },
  { id: 'verification', label: 'Resource Verification' },
  { id: 'import', label: 'CSV / JSON Import' },
];

export function AdminCataloguePage() {
  const {
    isAdmin,
    catalogue,
    resources,
    upsertCatalogueItem,
    deleteCatalogueItem,
    toggleCatalogueActive,
    importCatalogueData,
    updateResource,
    addToast,
  } = useApp();

  const [tab, setTab] = useState('categories');

  // Category Form
  const [catCode, setCatCode] = useState('');
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');

  // Course Form
  const [crsAbbr, setCrsAbbr] = useState('');
  const [crsFull, setCrsFull] = useState('');
  const [crsDegree, setCrsDegree] = useState(DEGREE_TYPES[0]);
  const [crsCatId, setCrsCatId] = useState('cat-eng');

  // Specialisation Form
  const [specName, setSpecName] = useState('');
  const [specCourseId, setSpecCourseId] = useState('crs-btech');

  // University Form
  const [uniShort, setUniShort] = useState('');
  const [uniFull, setUniFull] = useState('');
  const [uniLoc, setUniLoc] = useState('');

  // Scheme & Semester Forms
  const [schemeName, setSchemeName] = useState('');
  const [schemeCourseId, setSchemeCourseId] = useState('crs-btech');
  const [schemeUniId, setSchemeUniId] = useState('uni-rgpv');
  const [schemeSession, setSchemeSession] = useState('2025-26');
  const [semName, setSemName] = useState('');
  const [semOrder, setSemOrder] = useState('1');

  // Subject Form
  const [subName, setSubName] = useState('');
  const [subCode, setSubCode] = useState('');
  const [subCourseId, setSubCourseId] = useState('crs-btech');
  const [subUniId, setSubUniId] = useState('uni-rgpv');
  const [subSyllabus, setSubSyllabus] = useState('');

  // Import Form
  const [importTarget, setImportTarget] = useState('courses');
  const [importText, setImportText] = useState('');

  if (!isAdmin) {
    return (
      <AppLayout>
        <div className="mx-auto max-w-2xl border border-[#D9D9D9] bg-[#FFFFFF] p-10 text-center dark:border-[#2E2E2E] dark:bg-[#181818]">
          <Shield className="mx-auto h-9 w-9 text-[#2563EB]" />
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
            Restricted Access
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-[#111111] dark:text-white">
            Administrator Access Required
          </h1>
          <p className="mt-2 text-sm text-[#777777]">
            Only administrators can manage categories, courses, universities, schemes, subjects, and resource verification.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/catalogue"
              className="bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8]"
            >
              Browse Catalogue
            </Link>
            <Link
              to="/login"
              className="border border-[#111111] bg-[#FFFFFF] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white"
            >
              Sign In as Admin
            </Link>
          </div>
        </div>
      </AppLayout>
    );
  }

  const inputClass =
    'w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white';
  const btnPrimary =
    'inline-flex items-center gap-1.5 bg-[#2563EB] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer';

  const handleImportSubmit = (e) => {
    e.preventDefault();
    const raw = importText.trim();
    if (!raw) return;

    try {
      let items = [];
      if (raw.startsWith('[') || raw.startsWith('{')) {
        const parsed = JSON.parse(raw);
        items = Array.isArray(parsed) ? parsed : [parsed];
      } else {
        // Simple CSV parser: first row headers
        const lines = raw.split(/\r?\n/).filter((l) => l.trim());
        if (lines.length < 2) {
          throw new Error('CSV requires a header row and at least one data row.');
        }
        const headers = lines[0].split(',').map((h) => h.trim());
        items = lines.slice(1).map((line) => {
          const cols = line.split(',').map((c) => c.trim());
          const obj = {};
          headers.forEach((h, i) => {
            obj[h] = cols[i] || '';
          });
          return obj;
        });
      }
      importCatalogueData({ collectionKey: importTarget, items });
      setImportText('');
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Import failed',
        message: err.message || 'Invalid JSON or CSV format.',
      });
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="border-b border-[#D9D9D9] pb-6 dark:border-[#2E2E2E]">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
            Administration
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] dark:text-white">
            Catalogue &amp; Resource Management
          </h1>
          <p className="mt-1 text-sm text-[#777777]">
            Manage categories, canonical courses, branches, universities, schemes, subjects, and resource verification.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#D9D9D9] pb-4 dark:border-[#2E2E2E]">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`border px-3.5 py-2 text-xs font-bold uppercase tracking-wider cursor-pointer ${
                tab === t.id
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-[#D9D9D9] bg-[#FFFFFF] text-[#111111] hover:border-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Categories */}
        {tab === 'categories' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!catName.trim()) return;
                upsertCatalogueItem('categories', {
                  id: `cat-${Date.now()}`,
                  code: catCode.trim() || 'N',
                  name: catName.trim(),
                  description: catDesc.trim(),
                  active: true,
                });
                setCatCode('');
                setCatName('');
                setCatDesc('');
              }}
              className="border border-[#D9D9D9] bg-[#FFFFFF] p-5 grid grid-cols-1 gap-3 sm:grid-cols-4 dark:border-[#2E2E2E] dark:bg-[#181818]"
            >
              <input
                type="text"
                value={catCode}
                onChange={(e) => setCatCode(e.target.value)}
                placeholder="Code (e.g. N)"
                className={inputClass}
              />
              <input
                type="text"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="Category Name *"
                className={inputClass}
              />
              <input
                type="text"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                placeholder="Short description"
                className={inputClass}
              />
              <button type="submit" className={btnPrimary}>
                <Plus className="h-3.5 w-3.5" /> Add Category
              </button>
            </form>

            <div className="border border-[#D9D9D9] bg-[#FFFFFF] divide-y divide-[#D9D9D9] dark:border-[#2E2E2E] dark:bg-[#181818] dark:divide-[#2E2E2E]">
              {catalogue.categories.map((c) => (
                <div key={c.id} className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <p className="text-sm font-bold text-[#111111] dark:text-white">
                      {c.code}. {c.name}
                    </p>
                    <p className="text-xs text-[#777777]">{c.description}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleCatalogueActive('categories', c.id)}
                      className="border border-[#D9D9D9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider dark:border-[#333333] cursor-pointer"
                    >
                      {c.active === false ? 'Activate' : 'Deactivate'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCatalogueItem('categories', c.id)}
                      className="border border-[#D9D9D9] p-1.5 text-[#777777] hover:text-[#111111] dark:border-[#333333] cursor-pointer"
                      aria-label="Delete category"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Courses */}
        {tab === 'courses' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!crsAbbr.trim() || !crsFull.trim()) return;
                upsertCatalogueItem('courses', {
                  id: `crs-${Date.now()}`,
                  abbreviation: crsAbbr.trim(),
                  fullName: crsFull.trim(),
                  degreeType: crsDegree,
                  categoryIds: [crsCatId],
                  active: true,
                  verified: true,
                });
                setCrsAbbr('');
                setCrsFull('');
              }}
              className="border border-[#D9D9D9] bg-[#FFFFFF] p-5 grid grid-cols-1 gap-3 sm:grid-cols-5 dark:border-[#2E2E2E] dark:bg-[#181818]"
            >
              <input
                type="text"
                value={crsAbbr}
                onChange={(e) => setCrsAbbr(e.target.value)}
                placeholder="Abbreviation (B.Tech)"
                className={inputClass}
              />
              <input
                type="text"
                value={crsFull}
                onChange={(e) => setCrsFull(e.target.value)}
                placeholder="Full Name *"
                className={inputClass}
              />
              <select
                value={crsDegree}
                onChange={(e) => setCrsDegree(e.target.value)}
                className={inputClass}
              >
                {DEGREE_TYPES.map((dt) => (
                  <option key={dt} value={dt}>
                    {dt}
                  </option>
                ))}
              </select>
              <select
                value={crsCatId}
                onChange={(e) => setCrsCatId(e.target.value)}
                className={inputClass}
              >
                {catalogue.categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.code}. {cat.name}
                  </option>
                ))}
              </select>
              <button type="submit" className={btnPrimary}>
                <Plus className="h-3.5 w-3.5" /> Add Course
              </button>
            </form>

            <div className="border border-[#D9D9D9] bg-[#FFFFFF] divide-y divide-[#D9D9D9] dark:border-[#2E2E2E] dark:bg-[#181818] dark:divide-[#2E2E2E]">
              {catalogue.courses.slice(0, 40).map((c) => (
                <div key={c.id} className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <p className="text-sm font-bold text-[#111111] dark:text-white">
                      {c.abbreviation} — {c.fullName}
                    </p>
                    <p className="text-[11px] uppercase tracking-wider text-[#2563EB]">
                      {c.degreeType} {c.active === false ? '• Inactive' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleCatalogueActive('courses', c.id)}
                      className="border border-[#D9D9D9] px-3 py-1 text-[11px] font-bold uppercase tracking-wider dark:border-[#333333] cursor-pointer"
                    >
                      {c.active === false ? 'Activate' : 'Deactivate'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCatalogueItem('courses', c.id)}
                      className="border border-[#D9D9D9] p-1.5 text-[#777777] hover:text-[#111111] dark:border-[#333333] cursor-pointer"
                      aria-label="Delete course"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Branches / Specialisations */}
        {tab === 'specialisations' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!specName.trim()) return;
                upsertCatalogueItem('specialisations', {
                  id: `spec-${Date.now()}`,
                  name: specName.trim(),
                  courseIds: [specCourseId],
                  active: true,
                });
                setSpecName('');
              }}
              className="border border-[#D9D9D9] bg-[#FFFFFF] p-5 grid grid-cols-1 gap-3 sm:grid-cols-3 dark:border-[#2E2E2E] dark:bg-[#181818]"
            >
              <input
                type="text"
                value={specName}
                onChange={(e) => setSpecName(e.target.value)}
                placeholder="Branch / Specialisation Name *"
                className={inputClass}
              />
              <select
                value={specCourseId}
                onChange={(e) => setSpecCourseId(e.target.value)}
                className={inputClass}
              >
                {catalogue.courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.abbreviation}
                  </option>
                ))}
              </select>
              <button type="submit" className={btnPrimary}>
                <Plus className="h-3.5 w-3.5" /> Add Branch
              </button>
            </form>

            <div className="border border-[#D9D9D9] bg-[#FFFFFF] divide-y divide-[#D9D9D9] dark:border-[#2E2E2E] dark:bg-[#181818] dark:divide-[#2E2E2E]">
              {catalogue.specialisations.map((sp) => (
                <div key={sp.id} className="flex items-center justify-between gap-4 p-4">
                  <p className="text-sm font-bold text-[#111111] dark:text-white">
                    {sp.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => deleteCatalogueItem('specialisations', sp.id)}
                    className="border border-[#D9D9D9] p-1.5 text-[#777777] hover:text-[#111111] dark:border-[#333333] cursor-pointer"
                    aria-label="Delete branch"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Universities */}
        {tab === 'universities' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!uniShort.trim() || !uniFull.trim()) return;
                upsertCatalogueItem('universities', {
                  id: `uni-${Date.now()}`,
                  shortName: uniShort.trim(),
                  fullName: uniFull.trim(),
                  location: uniLoc.trim(),
                  active: true,
                });
                setUniShort('');
                setUniFull('');
                setUniLoc('');
              }}
              className="border border-[#D9D9D9] bg-[#FFFFFF] p-5 grid grid-cols-1 gap-3 sm:grid-cols-4 dark:border-[#2E2E2E] dark:bg-[#181818]"
            >
              <input
                type="text"
                value={uniShort}
                onChange={(e) => setUniShort(e.target.value)}
                placeholder="Short Name (RGPV) *"
                className={inputClass}
              />
              <input
                type="text"
                value={uniFull}
                onChange={(e) => setUniFull(e.target.value)}
                placeholder="Full University Name *"
                className={inputClass}
              />
              <input
                type="text"
                value={uniLoc}
                onChange={(e) => setUniLoc(e.target.value)}
                placeholder="City / State"
                className={inputClass}
              />
              <button type="submit" className={btnPrimary}>
                <Plus className="h-3.5 w-3.5" /> Add University
              </button>
            </form>

            <div className="border border-[#D9D9D9] bg-[#FFFFFF] divide-y divide-[#D9D9D9] dark:border-[#2E2E2E] dark:bg-[#181818] dark:divide-[#2E2E2E]">
              {catalogue.universities.map((u) => (
                <div key={u.id} className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <p className="text-sm font-bold text-[#111111] dark:text-white">
                      {u.shortName} — {u.fullName}
                    </p>
                    <p className="text-xs text-[#777777]">{u.location}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCatalogueItem('universities', u.id)}
                    className="border border-[#D9D9D9] p-1.5 text-[#777777] hover:text-[#111111] dark:border-[#333333] cursor-pointer"
                    aria-label="Delete university"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Schemes & Semesters */}
        {tab === 'schemes' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!schemeName.trim()) return;
                upsertCatalogueItem('schemes', {
                  id: `sch-${Date.now()}`,
                  name: schemeName.trim(),
                  courseId: schemeCourseId,
                  universityId: schemeUniId,
                  academicSession: schemeSession.trim(),
                  active: true,
                });
                setSchemeName('');
              }}
              className="border border-[#D9D9D9] bg-[#FFFFFF] p-5 grid grid-cols-1 gap-3 sm:grid-cols-5 dark:border-[#2E2E2E] dark:bg-[#181818]"
            >
              <input
                type="text"
                value={schemeName}
                onChange={(e) => setSchemeName(e.target.value)}
                placeholder="Scheme Name (CBCS / NEP) *"
                className={inputClass}
              />
              <select
                value={schemeCourseId}
                onChange={(e) => setSchemeCourseId(e.target.value)}
                className={inputClass}
              >
                {catalogue.courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.abbreviation}
                  </option>
                ))}
              </select>
              <select
                value={schemeUniId}
                onChange={(e) => setSchemeUniId(e.target.value)}
                className={inputClass}
              >
                {catalogue.universities.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.shortName}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={schemeSession}
                onChange={(e) => setSchemeSession(e.target.value)}
                placeholder="Session (2025-26)"
                className={inputClass}
              />
              <button type="submit" className={btnPrimary}>
                <Plus className="h-3.5 w-3.5" /> Add Scheme
              </button>
            </form>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!semName.trim()) return;
                upsertCatalogueItem('semesters', {
                  id: `sem-${Date.now()}`,
                  name: semName.trim(),
                  courseId: schemeCourseId,
                  universityId: schemeUniId,
                  order: Number(semOrder) || 1,
                });
                setSemName('');
              }}
              className="border border-[#D9D9D9] bg-[#FFFFFF] p-5 grid grid-cols-1 gap-3 sm:grid-cols-4 dark:border-[#2E2E2E] dark:bg-[#181818]"
            >
              <input
                type="text"
                value={semName}
                onChange={(e) => setSemName(e.target.value)}
                placeholder="Semester / Year (e.g. Semester 3) *"
                className={inputClass}
              />
              <input
                type="number"
                value={semOrder}
                onChange={(e) => setSemOrder(e.target.value)}
                placeholder="Order"
                className={inputClass}
              />
              <select
                value={schemeCourseId}
                onChange={(e) => setSchemeCourseId(e.target.value)}
                className={inputClass}
              >
                {catalogue.courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.abbreviation}
                  </option>
                ))}
              </select>
              <button type="submit" className={btnPrimary}>
                <Plus className="h-3.5 w-3.5" /> Add Semester
              </button>
            </form>
          </div>
        )}

        {/* Subjects */}
        {tab === 'subjects' && (
          <div className="space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!subName.trim()) return;
                upsertCatalogueItem('subjects', {
                  id: `sub-${Date.now()}`,
                  name: subName.trim(),
                  code: subCode.trim(),
                  courseId: subCourseId,
                  universityId: subUniId,
                  syllabus: subSyllabus.trim(),
                  units: [],
                });
                setSubName('');
                setSubCode('');
                setSubSyllabus('');
              }}
              className="border border-[#D9D9D9] bg-[#FFFFFF] p-5 space-y-3 dark:border-[#2E2E2E] dark:bg-[#181818]"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                <input
                  type="text"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder="Subject Name *"
                  className={inputClass}
                />
                <input
                  type="text"
                  value={subCode}
                  onChange={(e) => setSubCode(e.target.value)}
                  placeholder="Official Subject Code"
                  className={inputClass}
                />
                <select
                  value={subCourseId}
                  onChange={(e) => setSubCourseId(e.target.value)}
                  className={inputClass}
                >
                  {catalogue.courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.abbreviation}
                    </option>
                  ))}
                </select>
                <select
                  value={subUniId}
                  onChange={(e) => setSubUniId(e.target.value)}
                  className={inputClass}
                >
                  {catalogue.universities.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.shortName}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                rows={2}
                value={subSyllabus}
                onChange={(e) => setSubSyllabus(e.target.value)}
                placeholder="Official syllabus summary (optional)"
                className={inputClass}
              />
              <button type="submit" className={btnPrimary}>
                <Plus className="h-3.5 w-3.5" /> Add Subject
              </button>
            </form>

            <div className="border border-[#D9D9D9] bg-[#FFFFFF] divide-y divide-[#D9D9D9] dark:border-[#2E2E2E] dark:bg-[#181818] dark:divide-[#2E2E2E]">
              {(catalogue.subjects || []).map((sub) => (
                <div key={sub.id} className="flex items-center justify-between gap-4 p-4">
                  <Link
                    to={`/catalogue/subject/${sub.id}`}
                    className="text-sm font-bold text-[#111111] hover:text-[#2563EB] dark:text-white"
                  >
                    {sub.code ? `${sub.code} — ` : ''}
                    {sub.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => deleteCatalogueItem('subjects', sub.id)}
                    className="border border-[#D9D9D9] p-1.5 text-[#777777] hover:text-[#111111] dark:border-[#333333] cursor-pointer"
                    aria-label="Delete subject"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Resource Verification */}
        {tab === 'verification' && (
          <div className="border border-[#D9D9D9] bg-[#FFFFFF] divide-y divide-[#D9D9D9] dark:border-[#2E2E2E] dark:bg-[#181818] dark:divide-[#2E2E2E]">
            {resources.length > 0 ? (
              resources.map((res) => (
                <div key={res.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
                  <div className="min-w-0">
                    <Link
                      to={`/resources/${res.id}`}
                      className="text-sm font-bold text-[#111111] hover:text-[#2563EB] dark:text-white"
                    >
                      {res.title}
                    </Link>
                    <p className="text-[11px] uppercase tracking-wider text-[#777777]">
                      {res.course} &bull; {res.resourceType || res.fileType} &bull; Status:{' '}
                      <span className="text-[#2563EB] font-bold">
                        {res.verificationStatus || 'Pending'}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateResource(res.id, {
                        verificationStatus:
                          res.verificationStatus === 'Verified'
                            ? 'Pending'
                            : 'Verified',
                      })
                    }
                    className={btnPrimary}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {res.verificationStatus === 'Verified'
                      ? 'Mark Pending'
                      : 'Verify Resource'}
                  </button>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-xs text-[#777777]">
                No resources uploaded yet.
              </div>
            )}
          </div>
        )}

        {/* CSV / JSON Import */}
        {tab === 'import' && (
          <form
            onSubmit={handleImportSubmit}
            className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818]"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <select
                value={importTarget}
                onChange={(e) => setImportTarget(e.target.value)}
                className={inputClass}
              >
                <option value="courses">Courses</option>
                <option value="specialisations">Branches / Specialisations</option>
                <option value="universities">Universities</option>
                <option value="subjects">Subjects</option>
              </select>
            </div>
            <textarea
              rows={6}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder='Paste JSON array (e.g. [{"name":"Data Structures","code":"CS301","courseId":"crs-btech"}]) or CSV with header row...'
              className={inputClass}
            />
            <button type="submit" className={btnPrimary}>
              <Upload className="h-3.5 w-3.5" />
              Import Catalogue Data
            </button>
          </form>
        )}
      </div>
    </AppLayout>
  );
}
