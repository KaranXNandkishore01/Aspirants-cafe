import {
  INITIAL_CATEGORIES,
  INITIAL_COURSES,
  INITIAL_SCHEMES,
  INITIAL_SEMESTERS,
  INITIAL_SPECIALISATIONS,
  INITIAL_SUBJECTS,
  INITIAL_UNIVERSITIES,
} from '../data/catalogueSeed';

const CATALOGUE_KEY = 'aspirantscafe_catalogue_v1';

function getDefaultCatalogue() {
  return {
    categories: INITIAL_CATEGORIES,
    courses: INITIAL_COURSES,
    specialisations: INITIAL_SPECIALISATIONS,
    universities: INITIAL_UNIVERSITIES,
    schemes: INITIAL_SCHEMES,
    semesters: INITIAL_SEMESTERS,
    subjects: INITIAL_SUBJECTS,
  };
}

function saveCatalogue(data) {
  localStorage.setItem(CATALOGUE_KEY, JSON.stringify(data));
  return data;
}

export const catalogueService = {
  getCatalogue() {
    try {
      const raw = localStorage.getItem(CATALOGUE_KEY);
      if (!raw) {
        return saveCatalogue(getDefaultCatalogue());
      }
      const parsed = JSON.parse(raw);
      return {
        ...getDefaultCatalogue(),
        ...parsed,
      };
    } catch {
      return getDefaultCatalogue();
    }
  },

  resetToSeed() {
    return saveCatalogue(getDefaultCatalogue());
  },

  // Generic CRUD helpers with duplicate prevention
  upsertEntity(collectionKey, item, uniqueFields = []) {
    const data = this.getCatalogue();
    const list = data[collectionKey] || [];
    const isEdit = Boolean(item.id && list.some((x) => x.id === item.id));

    if (uniqueFields.length > 0) {
      const duplicate = list.find((existing) => {
        if (isEdit && existing.id === item.id) return false;
        return uniqueFields.every(
          (field) =>
            String(existing[field] || '').trim().toLowerCase() ===
            String(item[field] || '').trim().toLowerCase()
        );
      });
      if (duplicate) {
        throw new Error(`A duplicate entry already exists in ${collectionKey}.`);
      }
    }

    const record = isEdit
      ? { ...list.find((x) => x.id === item.id), ...item }
      : {
          ...item,
          id: item.id || `${collectionKey.slice(0, 3)}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          active: item.active !== undefined ? item.active : true,
        };

    const nextList = isEdit
      ? list.map((x) => (x.id === record.id ? record : x))
      : [record, ...list];

    return saveCatalogue({ ...data, [collectionKey]: nextList });
  },

  toggleActive(collectionKey, id) {
    const data = this.getCatalogue();
    const list = data[collectionKey] || [];
    const nextList = list.map((item) =>
      item.id === id ? { ...item, active: !item.active } : item
    );
    return saveCatalogue({ ...data, [collectionKey]: nextList });
  },

  deleteEntity(collectionKey, id) {
    const data = this.getCatalogue();
    const list = data[collectionKey] || [];
    const nextList = list.filter((item) => item.id !== id);
    return saveCatalogue({ ...data, [collectionKey]: nextList });
  },

  importData(payload, format = 'json') {
    const current = this.getCatalogue();
    let parsed = payload;

    if (format === 'csv') {
      // CSV format: type,name,abbreviation,parentId,code,degreeType
      const lines = String(payload)
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length < 2) {
        throw new Error('CSV must include a header row and at least one data row.');
      }
      const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
      const rows = lines.slice(1).map((line) => {
        const cols = line.split(',').map((c) => c.trim());
        const obj = {};
        headers.forEach((h, i) => {
          obj[h] = cols[i] || '';
        });
        return obj;
      });

      const next = { ...current };
      let added = 0;
      rows.forEach((row) => {
        const kind = (row.type || '').toLowerCase();
        if (kind === 'course' && row.name) {
          const exists = next.courses.some(
            (c) =>
              c.abbreviation.toLowerCase() === (row.abbreviation || row.name).toLowerCase()
          );
          if (!exists) {
            next.courses = [
              {
                id: `crs-${Date.now()}-${added}`,
                abbreviation: row.abbreviation || row.name,
                fullName: row.name,
                degreeType: row.degreetype || 'Undergraduate',
                categoryIds: row.parentid ? [row.parentid] : ['cat-other-prof'],
                active: true,
              },
              ...next.courses,
            ];
            added += 1;
          }
        } else if (kind === 'university' && row.name) {
          const exists = next.universities.some(
            (u) => u.name.toLowerCase() === row.name.toLowerCase()
          );
          if (!exists) {
            next.universities = [
              {
                id: `uni-${Date.now()}-${added}`,
                abbreviation: row.abbreviation || row.name.slice(0, 6).toUpperCase(),
                name: row.name,
                location: row.location || 'India',
                active: true,
              },
              ...next.universities,
            ];
            added += 1;
          }
        } else if (kind === 'subject' && row.name) {
          const exists = next.subjects.some(
            (s) =>
              s.name.toLowerCase() === row.name.toLowerCase() &&
              (s.code || '').toLowerCase() === (row.code || '').toLowerCase()
          );
          if (!exists) {
            next.subjects = [
              {
                id: `sub-${Date.now()}-${added}`,
                name: row.name,
                code: row.code || '',
                courseId: row.parentid || '',
                universityId: row.universityid || '',
                schemeId: row.schemeid || '',
                semesterId: row.semesterid || '',
                syllabus: row.syllabus || '',
                units: [],
                active: true,
              },
              ...next.subjects,
            ];
            added += 1;
          }
        }
      });

      saveCatalogue(next);
      return { data: next, importedCount: added };
    }

    if (typeof payload === 'string') {
      parsed = JSON.parse(payload);
    }

    const merged = { ...current };
    const keys = [
      'categories',
      'courses',
      'specialisations',
      'universities',
      'schemes',
      'semesters',
      'subjects',
    ];
    let count = 0;

    keys.forEach((key) => {
      if (Array.isArray(parsed[key])) {
        const existingIds = new Set(merged[key].map((x) => x.id));
        const additions = parsed[key].filter((x) => x.id && !existingIds.has(x.id));
        merged[key] = [...additions, ...merged[key]];
        count += additions.length;
      }
    });

    saveCatalogue(merged);
    return { data: merged, importedCount: count };
  },

  searchIndex(query, catalogue) {
    const q = (query || '').trim().toLowerCase();
    if (!q) return [];

    const results = [];

    (catalogue.courses || [])
      .filter((c) => c.active !== false)
      .forEach((c) => {
        if (
          c.abbreviation.toLowerCase().includes(q) ||
          c.fullName.toLowerCase().includes(q)
        ) {
          results.push({
            type: 'Course',
            id: c.id,
            label: `${c.abbreviation} — ${c.fullName}`,
            sublabel: c.degreeType,
            to: `/catalogue/course/${c.id}`,
          });
        }
      });

    (catalogue.specialisations || [])
      .filter((s) => s.active !== false)
      .forEach((s) => {
        if (s.name.toLowerCase().includes(q)) {
          const targetCourseId = s.courseIds?.[0];
          if (targetCourseId) {
            results.push({
              type: 'Branch',
              id: s.id,
              label: s.name,
              sublabel: 'Branch / Specialisation',
              to: `/catalogue/course/${targetCourseId}?branch=${encodeURIComponent(s.name)}`,
            });
          }
        }
      });

    (catalogue.universities || [])
      .filter((u) => u.active !== false)
      .forEach((u) => {
        if (
          u.name.toLowerCase().includes(q) ||
          u.abbreviation.toLowerCase().includes(q)
        ) {
          results.push({
            type: 'University',
            id: u.id,
            label: `${u.abbreviation} — ${u.name}`,
            sublabel: u.location || 'India',
            to: `/resources?q=${encodeURIComponent(u.abbreviation)}`,
          });
        }
      });

    (catalogue.subjects || [])
      .filter((sub) => sub.active !== false)
      .forEach((sub) => {
        if (
          sub.name.toLowerCase().includes(q) ||
          (sub.code && sub.code.toLowerCase().includes(q))
        ) {
          results.push({
            type: 'Subject',
            id: sub.id,
            label: sub.code ? `${sub.code} — ${sub.name}` : sub.name,
            sublabel: 'Subject',
            to: `/catalogue/subject/${sub.id}`,
          });
        }
      });

    return results.slice(0, 10);
  },
};
