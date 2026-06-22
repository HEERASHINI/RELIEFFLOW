import React, { createContext, useContext, useState, useCallback } from 'react';

export type UserRole = 'admin' | 'donor' | 'volunteer' | 'manager';
export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  approvalStatus: ApprovalStatus;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  users: User[];
  login: (email: string, password: string) => Promise<User>;
  signup: (data: { email: string; password: string; name: string; role: UserRole }) => Promise<User>;
  logout: () => void;
  updateUserStatus: (userId: string, status: ApprovalStatus) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = 'reliefflow_users';
const SESSION_KEY = 'reliefflow_session';

function getStoredUsers(): User[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
  } catch {}
  // Default admin
  const admin: User = {
    id: 'admin-1',
    email: 'admin@reliefflow.org',
    name: 'System Admin',
    role: 'admin',
    approvalStatus: 'approved',
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([admin]));
  return [admin];
}

function getStoredPasswords(): Record<string, string> {
  try {
    const data = localStorage.getItem('reliefflow_passwords');
    if (data) return JSON.parse(data);
  } catch {}
  const defaults: Record<string, string> = { 'admin@reliefflow.org': 'admin123' };
  localStorage.setItem('reliefflow_passwords', JSON.stringify(defaults));
  return defaults;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(getStoredUsers);
  const [user, setUser] = useState<User | null>(() => {
    try {
      const s = localStorage.getItem(SESSION_KEY);
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  });

  const persistUsers = (u: User[]) => {
    setUsers(u);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
  };

  const login = useCallback(async (email: string, password: string): Promise<User> => {
    const passwords = getStoredPasswords();
    if (passwords[email] !== password) throw new Error('Invalid credentials');
    const allUsers = getStoredUsers();
    const found = allUsers.find(u => u.email === email);
    if (!found) throw new Error('User not found');
    if (found.role !== 'admin' && found.approvalStatus !== 'approved') {
      throw new Error('Your account is pending admin approval');
    }
    setUser(found);
    localStorage.setItem(SESSION_KEY, JSON.stringify(found));
    return found;
  }, []);

  const signup = useCallback(async (data: { email: string; password: string; name: string; role: UserRole }): Promise<User> => {
    const allUsers = getStoredUsers();
    if (allUsers.find(u => u.email === data.email)) throw new Error('Email already registered');
    const newUser: User = {
      id: crypto.randomUUID(),
      email: data.email,
      name: data.name,
      role: data.role,
      approvalStatus: data.role === 'donor' ? 'approved' : 'pending',
      createdAt: new Date().toISOString(),
    };
    const passwords = getStoredPasswords();
    passwords[data.email] = data.password;
    localStorage.setItem('reliefflow_passwords', JSON.stringify(passwords));
    const updated = [...allUsers, newUser];
    persistUsers(updated);
    return newUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(SESSION_KEY);
  }, []);

  const updateUserStatus = useCallback((userId: string, status: ApprovalStatus) => {
    const allUsers = getStoredUsers();
    const updated = allUsers.map(u => u.id === userId ? { ...u, approvalStatus: status } : u);
    persistUsers(updated);
  }, []);

  return (
    <AuthContext.Provider value={{ user, users, login, signup, logout, updateUserStatus }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
