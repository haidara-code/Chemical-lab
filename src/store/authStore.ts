// ============================================================
//  متجر المصادقة — Auth Store (تسجيل دخول + مزامنة سحابية)
// ============================================================

import { create } from "zustand";
import { persist } from "zustand/middleware";

// عنوان الخادم — يُعدّل حسب بيئة النشر
const API_URL =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_URL) ||
  "http://localhost:3001";

interface User {
  id: number;
  username: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  cloudSyncEnabled: boolean;

  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  getAuthHeaders: () => Record<string, string>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      cloudSyncEnabled: false,

      register: async (username, password) => {
        try {
          const res = await fetch(`${API_URL}/api/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
          });
          const data = await res.json();
          if (!res.ok) return { success: false, error: data.error };
          set({ token: data.token, user: { id: data.userId, username: data.username }, isAuthenticated: true, cloudSyncEnabled: true });
          return { success: true };
        } catch {
          return { success: false, error: "تعذّر الاتصال بالخادم" };
        }
      },

      login: async (username, password) => {
        try {
          const res = await fetch(`${API_URL}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
          });
          const data = await res.json();
          if (!res.ok) return { success: false, error: data.error };
          set({ token: data.token, user: { id: data.userId, username: data.username }, isAuthenticated: true, cloudSyncEnabled: true });
          return { success: true };
        } catch {
          return { success: false, error: "تعذّر الاتصال بالخادم" };
        }
      },

      logout: () => set({ token: null, user: null, isAuthenticated: false, cloudSyncEnabled: false }),

      getAuthHeaders: () => {
        const token = get().token;
        const headers: Record<string, string> = { "Content-Type": "application/json" };
        if (token) headers.Authorization = `Bearer ${token}`;
        return headers;
      },
    }),
    { name: "chemlab-auth" }
  )
);

export { API_URL };
