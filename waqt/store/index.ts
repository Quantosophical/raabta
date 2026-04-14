import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  phone: string;
  role: 'CUSTOMER' | 'PROVIDER' | 'ADMIN' | 'TOURIST';
  avatar?: string;
}

interface AppState {
  user: User | null;
  token: string | null;
  isHydrated: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  setHydrated: (state: boolean) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  token: null,
  isHydrated: false,
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  setHydrated: (state) => set({ isHydrated: state }),
  logout: () => set({ user: null, token: null }),
}));
