import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types';

interface UserState {
  user: User | null;
  isAuthenticated: boolean;

  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  loginAsGuest: () => void;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  upgradePlan: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Mock authentication - in real app, this would validate against backend
        if (email && password.length >= 6) {
          set({
            user: {
              id: '1',
              name: email.split('@')[0],
              email,
              plan: 'free',
              theme: 'dark',
            },
            isAuthenticated: true,
          });
          return true;
        }
        return false;
      },

      signup: async (name: string, email: string, password: string) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (name && email && password.length >= 6) {
          set({
            user: {
              id: '1',
              name,
              email,
              plan: 'free',
              theme: 'dark',
            },
            isAuthenticated: true,
          });
          return true;
        }
        return false;
      },

      loginAsGuest: () => {
        set({
          user: {
            id: `guest-${Date.now()}`,
            name: 'Guest User',
            email: '',
            plan: 'free',
            theme: 'dark',
          },
          isAuthenticated: true,
        });
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      updateProfile: (updates: Partial<User>) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, ...updates } });
        }
      },

      setTheme: (theme: 'light' | 'dark') => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, theme } });
        }
        document.documentElement.classList.toggle('dark', theme === 'dark');
      },

      upgradePlan: () => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, plan: 'pro' } });
        }
      },
    }),
    {
      name: 'user-storage',
    }
  )
);
