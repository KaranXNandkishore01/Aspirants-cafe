import {
  CheckCircle2,
  Download,
  Plus,
  Trash2,
  Upload,
  AlertCircle,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { useApp } from '../hooks/useApp';

const TABS = [
  { id: 'courses', label: 'Categories & Courses' },
  { id: 'branches', label: 'Branches' },
  { id: 'universities', label: 'Universities & Schemes' },
  { id: 'subjects', label: 'Subjects' },
  { id: 'resources', label: 'Resource Verification' },
  { id: 'import', label: 'Import / Export' },
];

export function AdminCataloguePage() {
  const {
    catalogue,
    resources,
    upsertCatalogueItem,
    toggleCatalogueItem,
    deleteCatalogueItem,
    verifyResource,
    importCatalogueData,
    addToast,
  } = useApp();

  const [activeTab, setActiveTab] = useState('courses');
  const [errorMsg, setErrorMsg] = useState('');

  // Category form
  const [catName, setCatName] = useState('');
  const [catCode, setCatCode] = useState('');
  const [catDesc, setCatDesc] = useState('');

  // Course form
  const [crsAbbr, setCrsAbbr] = useState('');
  const [crsFull, setCrsFull] = useState('');
  const [crsType, setCrsType] = useState('Undergraduate');
  const [crsCatId, setCrsCatId] = useState(
    catalogue.categories?.[0]?.id || 'cat-eng-tech'
  );

  // Branch form
  const [branchName, setBranchName] = useState('');
  const [branchCourseId, setBranchCourseId] = useState(
    catalogue.courses?.[0]?.id || 'crs-btech'
  );

  // University form
  const [uniAbbr, setUniAbbr] = useState('');
  const [uniName, setUniName] = useState('');
  const [uniLocation, setUniLocation] = useState('');

  // Scheme form
  const [schName, setSchName] = useState('');
  const [schSession, setSchSession] = useState('');
  const [schUniId, setSchUniId] = useState(
    catalogue.universities?.[0]?.id || 'uni-rgpv'
  );
  const [schCourseId, setSchCourseId] = useState(
    catalogue.courses?.[0]?.id || 'crs-btech'
  );

  // Subject form
  const [subName, setSubName] = useState('');
  const [subCode, setSubCode] = useState('');
  const [subCourseId, setSubCourseId] = useState(
    catalogue.courses?.[0]?.id || 'crs-btech'
  );
  const [subUniId, setSubUniId] = useState(
    catalogue.universities?.[0]?.id || 'uni-rgpv'
  );
  const [subSyllabus, setSubSyllabus] = useState('');
  const [subUnits, setSubUnits] = useState('');

  // Import state
  const [importFormat, setImportFormat] = useState('json');
  const [importText, setImportText] = useState('');

  const inputClass =
    'w-full border border-[#D9D9D9] bg-[#FFFFFF] px-3 py-2 text-sm text-[#111111] focus:border-[#2563EB] focus:outline-none dark:border-[#333333] dark:bg-[#111111] dark:text-white';
  const labelClass =
    'block text-[10px] font-bold uppercase tracking-[0.08em] text-[#777777] mb-1.5';

  const runSafe = (fn) => {
    setErrorMsg('');
    try {
      fn();
    } catch (err) {
      setErrorMsg(err.message || 'Operation failed.');
    }
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!catName.trim()) return setErrorMsg('Category name is required.');
    runSafe(() => {
      upsertCatalogueItem(
        'categories',
        {
          name: catName.trim(),
          code: (catCode.trim() || catName.slice(0, 3)).toUpperCase(),
          description: catDesc.trim(),
        },
        ['name']
      );
      setCatName('');
      setCatCode('');
      setCatDesc('');
    });
  };

  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!crsAbbr.trim() || !crsFull.trim()) {
      return setErrorMsg('Course abbreviation and full name are required.');
    }
    runSafe(() => {
      upsertCatalogueItem(
        'courses',
        {
          abbreviation: crsAbbr.trim(),
          fullName: crsFull.trim(),
          degreeType: crsType,
          categoryIds: [crsCatId],
        },
        ['abbreviation']
      );
      setCrsAbbr('');
      setCrsFull('');
    });
  };

  const handleAddBranch = (e) => {
    e.preventDefault();
    if (!branchName.trim()) return setErrorMsg('Branch name is required.');
    runSafe(() => {
      upsertCatalogueItem(
        'specialisations',
        {
          name: branchName.trim(),
          courseIds: [branchCourseId],
        },
        ['name']
      );
      setBranchName('');
    });
  };

  const handleAddUniversity = (e) => {
    e.preventDefault();
    if (!uniAbbr.trim() || !uniName.trim()) {
      return setErrorMsg('University abbreviation and name are required.');
    }
    runSafe(() => {
      upsertCatalogueItem(
        'universities',
        {
          abbreviation: uniAbbr.trim(),
          name: uniName.trim(),
          location: uniLocation.trim() || 'India',
        },
        ['name']
      );
      setUniAbbr('');
      setUniName('');
      setUniLocation('');
    });
  };

  const handleAddScheme = (e) => {
    e.preventDefault();
    if (!schName.trim()) return setErrorMsg('Scheme name is required.');
    runSafe(() => {
      upsertCatalogueItem(
        'schemes',
        {
          name: schName.trim(),
          session: schSession.trim(),
          universityId: schUniId,
          courseId: schCourseId,
        },
        ['name', 'universityId', 'courseId']
      );
      setSchName('');
      setSchSession('');
    });
  };

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!subName.trim()) return setErrorMsg('Subject name is required.');
    runSafe(() => {
      const unitsArray = subUnits
        .split(/\r?\n/)
        .map((u) => u.trim())
        .filter(Boolean);
      upsertCatalogueItem(
        'subjects',
        {
          name: subName.trim(),
          code: subCode.trim().toUpperCase(),
          courseId: subCourseId,
          universityId: subUniId,
          syllabus: subSyllabus.trim(),
          units: unitsArray,
        },
        ['name', 'code', 'universityId']
      );
      setSubName('');
      setSubCode('');
      setSubSyllabus('');
      setSubUnits('');
    });
  };

  const handleImport = (e) => {
    e.preventDefault();
    if (!importText.trim()) return setErrorMsg('Paste CSV or JSON data to import.');
    runSafe(() => {
      importCatalogueData(importText, importFormat);
      setImportText('');
    });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(catalogue, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aspirantscafe-catalogue.json';
    a.click();
    URL.revokeObjectURL(url);
    addToast({
      type: 'success',
      title: 'Exported JSON',
      message: 'Catalogue snapshot downloaded.',
    });
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="border-b border-[#D9D9D9] pb-6 dark:border-[#2E2E2E] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563EB]">
              Administration
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] dark:text-white">
              Catalogue Management
            </h1>
            <p className="mt-2 text-xs uppercase tracking-wider text-[#777777]">
              Manage categories, canonical courses, branches, universities, schemes, subjects, and resource verification.
            </p>
          </div>
          <Link
            to="/catalogue"
            className="border border-[#111111] bg-[#FFFFFF] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white self-start sm:self-auto"
          >
            View Public Catalogue
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#D9D9D9] pb-4 dark:border-[#2E2E2E]">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setErrorMsg('');
              }}
              className={`border px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                  : 'border-[#D9D9D9] bg-[#FFFFFF] text-[#111111] hover:border-[#2563EB] dark:border-[#333333] dark:bg-[#181818] dark:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {errorMsg && (
          <div className="flex items-center gap-2 border-l-2 border-[#111111] bg-[#FFFFFF] p-4 text-xs font-semibold text-[#111111] dark:border-white dark:bg-[#181818] dark:text-white">
            <AlertCircle className="h-4 w-4 text-[#2563EB] shrink-0" />
            {errorMsg}
          </div>
        )}

        {/* TAB 1: Categories & Courses */}
        {activeTab === 'courses' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <form
                onSubmit={handleAddCategory}
                className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818]"
              >
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                  Add Category
                </h2>
                <div>
                  <label className={labelClass}>Category Name *</label>
                  <input
                    type="text"
                    value={catName}
                    onChange={(e) => setCatName(e.target.value)}
                    placeholder="e.g., Architecture & Urban Planning"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Code</label>
                  <input
                    type="text"
                    value={catCode}
                    onChange={(e) => setCatCode(e.target.value)}
                    placeholder="e.g., ARC"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Description</label>
                  <input
                    type="text"
                    value={catDesc}
                    onChange={(e) => setCatDesc(e.target.value)}
                    placeholder="Short category summary"
                    className={inputClass}
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#2563EB] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Category
                </button>
              </form>

              <form
                onSubmit={handleAddCourse}
                className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818]"
              >
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                  Add Canonical Course
                </h2>
                <div>
                  <label className={labelClass}>Abbreviation *</label>
                  <input
                    type="text"
                    value={crsAbbr}
                    onChange={(e) => setCrsAbbr(e.target.value)}
                    placeholder="e.g., B.Tech"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Full Name *</label>
                  <input
                    type="text"
                    value={crsFull}
                    onChange={(e) => setCrsFull(e.target.value)}
                    placeholder="e.g., Bachelor of Technology"
                    className={inputClass}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Programme Type</label>
                    <select
                      value={crsType}
                      onChange={(e) => setCrsType(e.target.value)}
                      className={inputClass}
                    >
                      <option value="Undergraduate">Undergraduate</option>
                      <option value="Integrated">Integrated</option>
                      <option value="Diploma">Diploma</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Primary Category</label>
                    <select
                      value={crsCatId}
                      onChange={(e) => setCrsCatId(e.target.value)}
                      className={inputClass}
                    >
                      {(catalogue.categories || []).map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#2563EB] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Course
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818] h-fit">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
                Courses ({(catalogue.courses || []).length})
              </h2>
              <div className="max-h-[560px] overflow-y-auto divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
                {(catalogue.courses || []).map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center justify-between gap-4 py-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-[#111111] dark:text-white truncate">
                        {c.abbreviation} &mdash; {c.fullName}
                      </p>
                      <p className="text-[11px] uppercase tracking-wider text-[#777777]">
                        {c.degreeType} &bull; {c.active !== false ? 'Active' : 'Inactive'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleCatalogueItem('courses', c.id)}
                        className="border border-[#D9D9D9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] dark:border-[#333333] dark:text-white cursor-pointer"
                      >
                        {c.active !== false ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCatalogueItem('courses', c.id)}
                        className="p-1 text-[#777777] hover:text-[#111111] dark:hover:text-white cursor-pointer"
                        aria-label="Delete course"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Branches */}
        {activeTab === 'branches' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddBranch}
              className="lg:col-span-4 border border-[#D9D9D9] bg-[#FFFFFF] p-6 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818] h-fit"
            >
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                Add Branch / Specialisation
              </h2>
              <div>
                <label className={labelClass}>Branch Name *</label>
                <input
                  type="text"
                  value={branchName}
                  onChange={(e) => setBranchName(e.target.value)}
                  placeholder="e.g., VLSI Design"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Linked Course</label>
                <select
                  value={branchCourseId}
                  onChange={(e) => setBranchCourseId(e.target.value)}
                  className={inputClass}
                >
                  {(catalogue.courses || []).map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.abbreviation} — {c.fullName}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 bg-[#2563EB] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Branch
              </button>
            </form>

            <div className="lg:col-span-8 border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818]">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
                Branches &amp; Specialisations ({(catalogue.specialisations || []).length})
              </h2>
              <div className="max-h-[520px] overflow-y-auto divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
                {(catalogue.specialisations || []).map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between gap-4 py-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#111111] dark:text-white">
                        {s.name}
                      </p>
                      <p className="text-[11px] uppercase tracking-wider text-[#777777]">
                        {s.active !== false ? 'Active' : 'Inactive'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleCatalogueItem('specialisations', s.id)}
                        className="border border-[#D9D9D9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider dark:border-[#333333] cursor-pointer"
                      >
                        {s.active !== false ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCatalogueItem('specialisations', s.id)}
                        className="p-1 text-[#777777] hover:text-[#111111] cursor-pointer"
                        aria-label="Delete branch"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Universities & Schemes */}
        {activeTab === 'universities' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <form
                onSubmit={handleAddUniversity}
                className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818]"
              >
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                  Add University
                </h2>
                <div>
                  <label className={labelClass}>Abbreviation *</label>
                  <input
                    type="text"
                    value={uniAbbr}
                    onChange={(e) => setUniAbbr(e.target.value)}
                    placeholder="e.g., RGPV"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>University Full Name *</label>
                  <input
                    type="text"
                    value={uniName}
                    onChange={(e) => setUniName(e.target.value)}
                    placeholder="Full official name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    type="text"
                    value={uniLocation}
                    onChange={(e) => setUniLocation(e.target.value)}
                    placeholder="City, State"
                    className={inputClass}
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#2563EB] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add University
                </button>
              </form>

              <form
                onSubmit={handleAddScheme}
                className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818]"
              >
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                  Create Academic Scheme
                </h2>
                <div>
                  <label className={labelClass}>University</label>
                  <select
                    value={schUniId}
                    onChange={(e) => setSchUniId(e.target.value)}
                    className={inputClass}
                  >
                    {(catalogue.universities || []).map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.abbreviation} — {u.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Course</label>
                  <select
                    value={schCourseId}
                    onChange={(e) => setSchCourseId(e.target.value)}
                    className={inputClass}
                  >
                    {(catalogue.courses || []).map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.abbreviation} — {c.fullName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Scheme Name *</label>
                  <input
                    type="text"
                    value={schName}
                    onChange={(e) => setSchName(e.target.value)}
                    placeholder="e.g., CBCS Grading Scheme"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Academic Session</label>
                  <input
                    type="text"
                    value={schSession}
                    onChange={(e) => setSchSession(e.target.value)}
                    placeholder="e.g., 2024–2028"
                    className={inputClass}
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#2563EB] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Save Scheme
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818] h-fit">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
                Universities ({(catalogue.universities || []).length})
              </h2>
              <div className="divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
                {(catalogue.universities || []).map((u) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between gap-4 py-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-[#111111] dark:text-white">
                        {u.abbreviation} &mdash; {u.name}
                      </p>
                      <p className="text-[11px] uppercase tracking-wider text-[#777777]">
                        {u.location}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleCatalogueItem('universities', u.id)}
                      className="border border-[#D9D9D9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider dark:border-[#333333] cursor-pointer"
                    >
                      {u.active !== false ? 'Active' : 'Inactive'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Subjects */}
        {activeTab === 'subjects' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddSubject}
              className="lg:col-span-5 border border-[#D9D9D9] bg-[#FFFFFF] p-6 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818] h-fit"
            >
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                Add Official Subject
              </h2>
              <div>
                <label className={labelClass}>Subject Name *</label>
                <input
                  type="text"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder="e.g., Operating Systems"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Subject Code</label>
                <input
                  type="text"
                  value={subCode}
                  onChange={(e) => setSubCode(e.target.value)}
                  placeholder="e.g., CS-502"
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelClass}>Course</label>
                  <select
                    value={subCourseId}
                    onChange={(e) => setSubCourseId(e.target.value)}
                    className={inputClass}
                  >
                    {(catalogue.courses || []).map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.abbreviation}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>University</label>
                  <select
                    value={subUniId}
                    onChange={(e) => setSubUniId(e.target.value)}
                    className={inputClass}
                  >
                    {(catalogue.universities || []).map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.abbreviation}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass}>Syllabus Summary</label>
                <textarea
                  rows={2}
                  value={subSyllabus}
                  onChange={(e) => setSubSyllabus(e.target.value)}
                  placeholder="Official syllabus overview..."
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Units (one per line)</label>
                <textarea
                  rows={3}
                  value={subUnits}
                  onChange={(e) => setSubUnits(e.target.value)}
                  placeholder="Process Management&#10;Memory Management&#10;File Systems"
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 bg-[#2563EB] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Save Subject
              </button>
            </form>

            <div className="lg:col-span-7 border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818] h-fit">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
                Configured Subjects ({(catalogue.subjects || []).length})
              </h2>
              {(catalogue.subjects || []).length > 0 ? (
                <div className="divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
                  {(catalogue.subjects || []).map((sub) => (
                    <div
                      key={sub.id}
                      className="flex items-center justify-between gap-4 py-3 text-xs"
                    >
                      <div>
                        <Link
                          to={`/catalogue/subject/${sub.id}`}
                          className="font-bold text-[#111111] hover:text-[#2563EB] dark:text-white"
                        >
                          {sub.code ? `${sub.code} — ` : ''}
                          {sub.name}
                        </Link>
                        <p className="text-[11px] uppercase tracking-wider text-[#777777]">
                          {sub.units?.length || 0} units
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteCatalogueItem('subjects', sub.id)}
                        className="p-1 text-[#777777] hover:text-[#111111] cursor-pointer"
                        aria-label="Delete subject"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="pt-4 text-xs text-[#777777]">
                  No subjects added yet. Use the form to add official university subjects.
                </p>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: Resource Verification */}
        {activeTab === 'resources' && (
          <div className="border border-[#D9D9D9] bg-[#FFFFFF] p-6 dark:border-[#2E2E2E] dark:bg-[#181818]">
            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB] pb-4 border-b border-[#D9D9D9] dark:border-[#2E2E2E]">
              Uploaded Resources ({resources.length})
            </h2>
            {resources.length > 0 ? (
              <div className="divide-y divide-[#D9D9D9] dark:divide-[#2E2E2E]">
                {resources.map((res) => {
                  const isVerified = res.verificationStatus === 'verified';
                  return (
                    <div
                      key={res.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 text-xs"
                    >
                      <div className="min-w-0">
                        <Link
                          to={`/resources/${res.id}`}
                          className="font-bold text-sm text-[#111111] hover:text-[#2563EB] dark:text-white"
                        >
                          {res.title}
                        </Link>
                        <p className="text-[11px] uppercase tracking-wider text-[#777777] mt-1">
                          {res.subject} &bull; {res.resourceType || res.fileType} &bull; Uploaded by {res.uploadedBy}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          verifyResource(res.id, isVerified ? 'pending' : 'verified')
                        }
                        className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider cursor-pointer shrink-0 ${
                          isVerified
                            ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                            : 'border-[#D9D9D9] bg-[#F2F1ED] text-[#111111] dark:border-[#333333] dark:bg-[#111111] dark:text-white'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {isVerified ? 'Verified' : 'Mark Verified'}
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="pt-4 text-xs text-[#777777]">
                No resources uploaded yet.
              </p>
            )}
          </div>
        )}

        {/* TAB 6: Import / Export */}
        {activeTab === 'import' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleImport}
              className="lg:col-span-8 border border-[#D9D9D9] bg-[#FFFFFF] p-6 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818]"
            >
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                Import Catalogue Data (CSV / JSON)
              </h2>
              <div>
                <label className={labelClass}>Format</label>
                <select
                  value={importFormat}
                  onChange={(e) => setImportFormat(e.target.value)}
                  className={inputClass}
                >
                  <option value="json">JSON</option>
                  <option value="csv">CSV (type,name,abbreviation,parentId,code,degreeType)</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Payload</label>
                <textarea
                  rows={8}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  placeholder={
                    importFormat === 'csv'
                      ? 'type,name,abbreviation,parentId,code,degreeType\nsubject,Data Structures,DS,crs-btech,CS-301,Undergraduate'
                      : '{ "subjects": [ { "id": "sub-1", "name": "Data Structures", "code": "CS-301", "courseId": "crs-btech" } ] }'
                  }
                  className={inputClass}
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#2563EB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#1D4ED8] cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                Import Data
              </button>
            </form>

            <div className="lg:col-span-4 border border-[#D9D9D9] bg-[#FFFFFF] p-6 space-y-4 dark:border-[#2E2E2E] dark:bg-[#181818] h-fit">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                Export Snapshot
              </h2>
              <p className="text-xs text-[#777777] leading-relaxed">
                Download the complete Indian Graduation Course Catalogue as a JSON file for backup or migration.
              </p>
              <button
                type="button"
                onClick={handleExportJson}
                className="w-full inline-flex items-center justify-center gap-2 border border-[#111111] bg-[#FFFFFF] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#333333] dark:bg-[#111111] dark:text-white cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Export JSON
              </button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
