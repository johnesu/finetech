import { create } from "zustand";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
};

interface AdminState {
  currentUser: AdminUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const DEFAULT_ADMIN = {
  email: "admin@fintech.com",
  password: "Admin123!",
};

export const useAdminStore = create<AdminState>((set) => ({
  currentUser: null,
  isAuthenticated: false,

  login: async (email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (email === DEFAULT_ADMIN.email && password === DEFAULT_ADMIN.password) {
      set({
        currentUser: {
          id: "ADM-001",
          name: "Alex Morgan",
          email: "admin@fintech.com",
          role: "Super Admin",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
        },
        isAuthenticated: true,
      });
      return true;
    }
    return false;
  },

  logout: () => set({ currentUser: null, isAuthenticated: false }),
}));
