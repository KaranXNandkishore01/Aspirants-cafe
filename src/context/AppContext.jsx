import { createContext, useCallback, useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { resourceService } from '../services/resourceService';
import { fileStorage } from '../services/fileStorage';
import { catalogueService } from '../services/catalogueService';

export const AppContext = createContext(null);

const THEME_KEY = 'aspirantscafe_theme';

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const [resources, setResources] = useState(() =>
    resourceService.getAllResources()
  );
  const [catalogue, setCatalogue] = useState(() =>
    catalogueService.getCatalogue()
  );
  const [downloadHistory, setDownloadHistory] = useState(() =>
    resourceService.getDownloadHistory()
  );
  const [recentIds, setRecentIds] = useState(() => resourceService.getRecentIds());
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || 'light';
    } catch {
      return 'light';
    }
  });
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    ({ type = 'info', title, message, duration = 3800 }) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, type, title, message }]);
      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
      return id;
    },
    [removeToast]
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const login = useCallback(
    async (credentials) => {
      const loggedIn = await authService.signIn(credentials);
      setUser(loggedIn);
      addToast({
        type: 'success',
        title: 'Welcome back',
        message: `Signed in as ${loggedIn.name}`,
      });
      return loggedIn;
    },
    [addToast]
  );

  const register = useCallback(
    async (payload) => {
      const created = await authService.signUp(payload);
      setUser(created);
      addToast({
        type: 'success',
        title: 'Account created',
        message: 'Welcome to AspirantsCafe!',
      });
      return created;
    },
    [addToast]
  );

  const logout = useCallback(() => {
    authService.signOut();
    setUser(null);
    addToast({
      type: 'info',
      title: 'Signed out',
      message: 'You have been signed out of your session.',
    });
  }, [addToast]);

  const updateProfile = useCallback(
    async (updates) => {
      const updated = await authService.updateProfile(updates);
      setUser(updated);
      addToast({
        type: 'success',
        title: 'Profile updated',
        message: 'Your account preferences have been saved.',
      });
      return updated;
    },
    [addToast]
  );

  const isAdmin = user?.accountType === 'admin';

  const addResource = useCallback(
    async (payload, file) => {
      if (!isAdmin) {
        addToast({
          type: 'error',
          title: 'Admin access required',
          message: 'Only administrators can upload notes and resources.',
        });
        throw new Error('Only administrators can upload notes and resources.');
      }
      const created = resourceService.createResource(payload);
      if (file) {
        try {
          await fileStorage.saveFile(created.id, file);
        } catch {
          // ignore IndexedDB quota errors
        }
      }
      setResources(resourceService.getAllResources());
      addToast({
        type: 'success',
        title: 'Resource published',
        message: `"${created.title}" is now available in the library.`,
      });
      return created;
    },
    [isAdmin, addToast]
  );

  const updateResource = useCallback(
    (resourceId, updates) => {
      if (!isAdmin) {
        addToast({
          type: 'error',
          title: 'Admin access required',
          message: 'Only administrators can update notes and resources.',
        });
        throw new Error('Only administrators can update notes and resources.');
      }
      const updated = resourceService.updateResource(resourceId, updates);
      setResources(resourceService.getAllResources());
      if (updated) {
        addToast({
          type: 'success',
          title: 'Resource updated',
          message: `"${updated.title}" has been updated.`,
        });
      }
      return updated;
    },
    [isAdmin, addToast]
  );

  const downloadResource = useCallback(
    async (resourceId) => {
      const target = resourceService.recordDownload(
        resourceId,
        user?.email || 'guest'
      );
      setResources(resourceService.getAllResources());
      setDownloadHistory(resourceService.getDownloadHistory());
      if (target) {
        const storedFile = await fileStorage.getFile(resourceId);
        if (storedFile) {
          const url = URL.createObjectURL(storedFile);
          const link = document.createElement('a');
          link.href = url;
          link.download = target.fileName || `${target.title}.${target.fileType.toLowerCase()}`;
          document.body.appendChild(link);
          link.click();
          link.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
        addToast({
          type: 'success',
          title: 'Download started',
          message: `Preparing ${target.fileName || target.title} (${target.fileType})`,
        });
      }
      return target;
    },
    [user, addToast]
  );

  const upsertCatalogueItem = useCallback(
    (collectionKey, item) => {
      if (!isAdmin) {
        addToast({
          type: 'error',
          title: 'Admin access required',
          message: 'Only administrators can modify the course catalogue.',
        });
        return null;
      }
      const next = catalogueService.upsertEntity(collectionKey, item);
      setCatalogue(next);
      addToast({
        type: 'success',
        title: 'Catalogue updated',
        message: 'Changes saved to the academic catalogue.',
      });
      return next;
    },
    [isAdmin, addToast]
  );

  const deleteCatalogueItem = useCallback(
    (collectionKey, id) => {
      if (!isAdmin) return null;
      const next = catalogueService.deleteEntity(collectionKey, id);
      setCatalogue(next);
      addToast({
        type: 'info',
        title: 'Entry removed',
        message: 'Catalogue entry has been deleted.',
      });
      return next;
    },
    [isAdmin, addToast]
  );

  const toggleCatalogueActive = useCallback(
    (collectionKey, id) => {
      if (!isAdmin) return null;
      const next = catalogueService.toggleActive(collectionKey, id);
      setCatalogue(next);
      return next;
    },
    [isAdmin]
  );

  const importCatalogueData = useCallback(
    ({ collectionKey, items }) => {
      if (!isAdmin) return null;
      const next = catalogueService.importData({ collectionKey, items });
      setCatalogue(next);
      addToast({
        type: 'success',
        title: 'Import complete',
        message: `Imported ${items.length} entries into ${collectionKey}.`,
      });
      return next;
    },
    [isAdmin, addToast]
  );

  const recordView = useCallback((resourceId) => {
    resourceService.recordRecentView(resourceId);
    setRecentIds(resourceService.getRecentIds());
  }, []);

  return (
    <AppContext.Provider
      value={{
        user,
        isAdmin,
        resources,
        catalogue,
        downloadHistory,
        recentIds,
        theme,
        toasts,
        toggleTheme,
        addToast,
        removeToast,
        login,
        register,
        logout,
        updateProfile,
        addResource,
        updateResource,
        downloadResource,
        recordView,
        upsertCatalogueItem,
        deleteCatalogueItem,
        toggleCatalogueActive,
        importCatalogueData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
