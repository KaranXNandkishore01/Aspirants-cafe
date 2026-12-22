import { DEFAULT_USER } from '../data/mockData';

const USER_STORAGE_KEY = 'aspirantscafe_auth_user';
const REGISTERED_USERS_KEY = 'aspirantscafe_registered_users';

/**
 * Mock Authentication Service
 * Structured with async signatures matching Amazon Cognito / Amplify Auth flows
 * so real Cognito calls can be swapped in without changing UI components.
 */
export const authService = {
  getCurrentUser() {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  async signIn({ email, password }) {
    await new Promise((resolve) => setTimeout(resolve, 450));

    if (!email || !password) {
      throw new Error('Please enter both email and password.');
    }

    const registeredRaw = localStorage.getItem(REGISTERED_USERS_KEY);
    const registeredUsers = registeredRaw ? JSON.parse(registeredRaw) : [];
    const matched = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (matched) {
      if (matched.password && matched.password !== password) {
        throw new Error('Invalid email or password.');
      }
      const { password: _pw, ...safeUser } = matched;
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(safeUser));
      return safeUser;
    }

    // Allow demo sign-in with any valid-looking credentials for smooth evaluation
    const namePart = email.split('@')[0].replace(/[._-]/g, ' ');
    const formattedName = namePart
      .split(' ')
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

    const demoUser = {
      ...DEFAULT_USER,
      name:
        email.toLowerCase() === DEFAULT_USER.email.toLowerCase()
          ? DEFAULT_USER.name
          : formattedName || 'Aspirant User',
      email,
      avatarInitials: (formattedName || 'AU')
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
    };

    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(demoUser));
    return demoUser;
  },

  async signUp({ name, email, password, institution, role }) {
    await new Promise((resolve) => setTimeout(resolve, 550));

    if (!name || !email || !password) {
      throw new Error('All required fields must be completed.');
    }

    const registeredRaw = localStorage.getItem(REGISTERED_USERS_KEY);
    const registeredUsers = registeredRaw ? JSON.parse(registeredRaw) : [];

    if (registeredUsers.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }

    const initials = name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const newUser = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      password,
      institution: institution?.trim() || 'AspirantsCafe Scholar',
      role: role?.trim() || 'Undergraduate Aspirant',
      bio: 'Passionate learner sharing curated notes and exam preparation resources.',
      joinedDate: new Date().toISOString().split('T')[0],
      avatarInitials: initials || 'AC',
      notificationsEnabled: true,
      publicProfile: true,
    };

    registeredUsers.push(newUser);
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(registeredUsers));

    const { password: _pw, ...safeUser } = newUser;
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(safeUser));
    return safeUser;
  },

  async forgotPassword({ email }) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (!email || !email.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    return {
      sent: true,
      message: `Password reset instructions sent to ${email} (Mock Cognito Flow).`,
    };
  },

  async updateProfile(updates) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const current = this.getCurrentUser() || DEFAULT_USER;
    const updated = { ...current, ...updates };
    if (updates.name) {
      updated.avatarInitials = updates.name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
    }
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  },

  signOut() {
    localStorage.removeItem(USER_STORAGE_KEY);
  },
};
