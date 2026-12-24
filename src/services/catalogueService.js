import {
  INITIAL_CATEGORIES,
  INITIAL_COURSES,
  INITIAL_SPECIALISATIONS,
  INITIAL_UNIVERSITIES,
} from '../data/catalogueSeed';

const CATALOGUE_KEY = 'aspirantscafe_catalogue_v1';

function createInitialCatalogue() {
  return {
    categories: INITIAL_CATEGORIES,
    courses: INITIAL_COURSES,
    specialisations: INITIAL_SPECIALISATIONS,
    universities: INITIAL_UNIVERSITIES,
    schemes: [],
    semesters: [],
    subjects: [],
  };
}

export const catalogueService = {
  getCatalogue() {
    try {
      const raw = localStorage.getItem(CATALOGUE_KEY);
      if (!raw) {
        const initial = createInitialCatalogue();
        localStorage.setItem(CATALOGUE_KEY, JSON.stringify(initial));
        return initial;
      }
      const parsed = JSON.parse(raw);
      return {
        categories: parsed.categories || INITIAL_CATEGORIES,
        courses: parsed.courses || INITIAL_COURSES,
        specialisations: parsed.specialisations || INITIAL_SPECIALISATIONS,
        universities: parsed.universities || INITIAL_UNIVERSITIES,
        schemes: parsed.schemes || [],
        semesters: parsed.semesters || [],
        subjects: parsed.subjects || [],
      };
    } catch {
      return createInitialCatalogue();
    }
  },

  saveCatalogue(catalogue) {
    localStorage.setItem(CATALOGUE_KEY, JSON.stringify(catalogue));
    return catalogue;
  },

  upsertEntity(collectionKey, item) {
    const cat = this.getCatalogue();
    const list = cat[collectionKey] || [];
    const exists = list.some((x) => x.id === item.id);
    const nextList = exists
      ? list.map((x) => (x.id === item.id ? { ...x, ...item } : x))
      : [item, ...list];
    const next = { ...cat, [collectionKey]: nextList };
    return this.saveCatalogue(next);
  },

  deleteEntity(collectionKey, id) {
    const cat = this.getCatalogue();
    const nextList = (cat[collectionKey] || []).filter((x) => x.id !== id);
    const next = { ...cat, [collectionKey]: nextList };
    return this.saveCatalogue(next);
  },

  toggleActive(collectionKey, id) {
    const cat = this.getCatalogue();
    const nextList = (cat[collectionKey] || []).map((x) =>
      x.id === id ? { ...x, active: x.active === false } : x
    );
    const next = { ...cat, [collectionKey]: nextList };
    return this.saveCatalogue(next);
  },

  importData({ collectionKey, items }) {
    const cat = this.getCatalogue();
    const existing = cat[collectionKey] || [];
    const byId = new Map(existing.map((e) => [e.id, e]));
    items.forEach((raw) => {
      const id =
        raw.id ||
        `${collectionKey.slice(0, 3)}-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 6)}`;
      byId.set(id, { active: true, ...raw, id });
    });
    const next = { ...cat, [collectionKey]: Array.from(byId.values()) };
    return this.saveCatalogue(next);
  },
};
