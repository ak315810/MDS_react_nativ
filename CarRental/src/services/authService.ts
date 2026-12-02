import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_DB_KEY = '@users_db_v1';
const CURRENT_USER_KEY = '@current_user_v1';

export interface StoredUser {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

export interface AuthSessionUser {
  id: string;
  email: string;
  createdAt: string;
}

// Lightweight password hashing utility to avoid storing plain-text passwords in AsyncStorage
const hashPassword = (password: string): string => {
  const salted = `carrental_salt_${password}_2026`;
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < salted.length; i++) {
    const ch = salted.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `hash_${(h2 >>> 0).toString(16)}${(h1 >>> 0).toString(16)}`;
};

// Retrieve all registered users from local storage
const getUsers = async (): Promise<StoredUser[]> => {
  const existingUsersJson = await AsyncStorage.getItem(USERS_DB_KEY);
  return existingUsersJson ? (JSON.parse(existingUsersJson) as StoredUser[]) : [];
};

export const authService = {
  // Register a new user and automatically start an active session
  register: async (email: string, password: string): Promise<AuthSessionUser> => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail.includes('@') || !normalizedEmail.includes('.')) {
      throw new Error('Please enter a valid email address.');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters long.');
    }

    const users = await getUsers();

    // Check if an account with this email already exists
    const userExists = users.some((u) => u.email === normalizedEmail);
    if (userExists) {
      throw new Error('An account with this email already exists.');
    }

    const newUser: StoredUser = {
      id: `user_${Date.now()}`,
      email: normalizedEmail,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    await AsyncStorage.setItem(USERS_DB_KEY, JSON.stringify(users));

    // Save active session without exposing the password hash
    const sessionUser: AuthSessionUser = {
      id: newUser.id,
      email: newUser.email,
      createdAt: newUser.createdAt,
    };

    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(sessionUser));
    return sessionUser;
  },

  // Authenticate an existing user
  login: async (email: string, password: string): Promise<AuthSessionUser> => {
    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = hashPassword(password);
    const users = await getUsers();

    const user = users.find(
      (u) => u.email === normalizedEmail && u.passwordHash === passwordHash
    );

    if (!user) {
      throw new Error('Invalid email or password.');
    }

    // Save active session
    const sessionUser: AuthSessionUser = {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt,
    };

    await AsyncStorage.setItem(CURRENT_USER_KEY, JSON.stringify(sessionUser));
    return sessionUser;
  },

  // Clear the active user session
  logout: async (): Promise<void> => {
    try {
      await AsyncStorage.removeItem(CURRENT_USER_KEY);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  },

  // Get the currently logged-in user
  getCurrentUser: async (): Promise<AuthSessionUser | null> => {
    try {
      const userJson = await AsyncStorage.getItem(CURRENT_USER_KEY);
      return userJson ? (JSON.parse(userJson) as AuthSessionUser) : null;
    } catch (error) {
      return null;
    }
  },
};