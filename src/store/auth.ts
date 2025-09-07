import { create } from "zustand";
import { clearTokens, setAccessToken, setRefreshToken } from "@/utils/token";

type User = { id: string; email: string; username?: string } | null;

type State = {
  user: User;
  isAuthenticated: boolean;
  loading: boolean;
};

type Actions = {
  setUser: (u: User) => void;
  setLoading: (v: boolean) => void;
  loginSuccess: (payload: {
    user: User;
    accessToken: string;
    refreshToken?: string;
  }) => void;
  logout: () => void;
  hydrateFromStorage: () => void;
};

export const authStore = create<State & Actions>((set) => ({
  user: null,
  isAuthenticated: false,
  loading: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setLoading: (v) => set({ loading: v }),

  loginSuccess: ({ user, accessToken, refreshToken }) => {
    setAccessToken(accessToken);
    if (refreshToken) setRefreshToken(refreshToken);
    set({ user, isAuthenticated: true, loading: false });
  },

  logout: () => {
    clearTokens();
    set({ user: null, isAuthenticated: false });
  },

  hydrateFromStorage: () => {},
}));
