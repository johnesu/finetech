import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { AuthUser } from "@/types/auth"

interface AuthState {
  user: AuthUser | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  isBiometricAvailable: boolean
  _hydrated: boolean
  setUser: (user: AuthUser) => void
  setToken: (token: string) => void
  setLoading: (loading: boolean) => void
  setBiometricAvailable: (available: boolean) => void
  login: (user: AuthUser, token: string) => void
  logout: () => void
  updateUser: (updates: Partial<AuthUser>) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      isBiometricAvailable: false,
      _hydrated: false,

      setUser: (user) => set({ user }),

      setToken: (token) => set({ token }),

      setLoading: (isLoading) => set({ isLoading }),

      setBiometricAvailable: (isBiometricAvailable) => set({ isBiometricAvailable }),

      login: (user, token) =>
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        }),

      logout: () =>
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        }),

      updateUser: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
    }),
    {
      name: "fintech-auth",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => () => {
        useAuthStore.setState({ _hydrated: true })
      },
    }
  )
)
