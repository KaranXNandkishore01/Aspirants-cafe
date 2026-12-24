import { INITIAL_RESOURCES } from '../data/mockData';

const RESOURCES_KEY = 'aspirantscafe_resources_v2';
const DOWNLOADS_KEY = 'aspirantscafe_user_downloads_v2';
const RECENT_KEY = 'aspirantscafe_recent_views_v2';

/**
 * Resource Service
 * Mirrors future Amazon API Gateway + AWS Lambda + DynamoDB + S3 endpoints.
 */
export const resourceService = {
  getAllResources() {
    try {
      const raw = localStorage.getItem(RESOURCES_KEY);
      if (!raw) {
        localStorage.setItem(RESOURCES_KEY, JSON.stringify(INITIAL_RESOURCES));
        return INITIAL_RESOURCES;
      }
      return JSON.parse(raw);
    } catch {
      return INITIAL_RESOURCES;
    }
  },

  getResourceById(id) {
    const all = this.getAllResources();
    return all.find((r) => r.id === id) || null;
  },

  getRelatedResources(resource, limit = 3) {
    if (!resource) return [];
    const all = this.getAllResources();
    return all
      .filter(
        (r) =>
          r.id !== resource.id &&
          (r.category === resource.category || r.subject === resource.subject)
      )
      .slice(0, limit);
  },

  createResource(newResource) {
    const all = this.getAllResources();
    const created = {
      ...newResource,
      id: `res-${Date.now()}`,
      uploadDate: new Date().toISOString().split('T')[0],
      downloads: 0,
      views: 1,
      featured: false,
    };
    const updated = [created, ...all];
    localStorage.setItem(RESOURCES_KEY, JSON.stringify(updated));
    return created;
  },

  updateResource(resourceId, updates) {
    const all = this.getAllResources();
    let updatedItem = null;
    const next = all.map((r) => {
      if (r.id === resourceId) {
        updatedItem = {
          ...r,
          ...updates,
          updatedDate: new Date().toISOString().split('T')[0],
        };
        return updatedItem;
      }
      return r;
    });
    localStorage.setItem(RESOURCES_KEY, JSON.stringify(next));
    return updatedItem;
  },

  recordDownload(resourceId, userEmail = 'guest') {
    const all = this.getAllResources();
    const updated = all.map((r) =>
      r.id === resourceId ? { ...r, downloads: (r.downloads || 0) + 1 } : r
    );
    localStorage.setItem(RESOURCES_KEY, JSON.stringify(updated));

    const downloads = this.getDownloadHistory();
    const target = updated.find((r) => r.id === resourceId);
    if (target) {
      const entry = {
        resourceId: target.id,
        title: target.title,
        category: target.category,
        fileType: target.fileType,
        fileSize: target.fileSize,
        downloadedAt: new Date().toISOString(),
        userEmail,
      };
      const nextHistory = [
        entry,
        ...downloads.filter((d) => d.resourceId !== resourceId),
      ].slice(0, 20);
      localStorage.setItem(DOWNLOADS_KEY, JSON.stringify(nextHistory));
    }
    return target;
  },

  getDownloadHistory() {
    try {
      const raw = localStorage.getItem(DOWNLOADS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  recordRecentView(resourceId) {
    const recentIds = this.getRecentIds();
    const next = [resourceId, ...recentIds.filter((id) => id !== resourceId)].slice(
      0,
      8
    );
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  },

  getRecentIds() {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },
};
