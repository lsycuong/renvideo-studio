"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { authFetch, publicFetch } from "@/services/authFetch";

export interface User {
  id: string;
  fullName?: string;
  userName?: string;
  firstName?: string;
  lastName?: string;
  email: string;
  phone?: string;
  avatar?: string;
  credits: number;
  tier?: string;
  billingCycle?: string;
  isAutoRenew?: boolean;
}

export type AuthResult = {
  success: boolean;
  errors?: Record<string, string>;
};

interface RegisterPayload {
  firstName: string;
  lastName: string;
  password: string;
  email: string;
}

interface AuthState {
  user: User | null;
  loading: boolean;
  isFetchingMe: boolean;
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;

  login: (
    email: string,
    password: string,
    rememberMe?: boolean,
  ) => Promise<AuthResult>;
  loginWithGoogle: (idToken: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
  sendVerificationCode: (email: string) => Promise<AuthResult>;
  register: (payload: RegisterPayload, code: string) => Promise<AuthResult>;
  getProfile: () => Promise<void>;
  updateLocalProfile: (data: Partial<User>) => void;
  showAuthModal: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  showSubModal: boolean;
  openSubModal: () => void;
  closeSubModal: () => void;
  selectedVoiceId: string;
  selectedVoiceName: string;
  showVoiceModal: boolean;
  openVoiceModal: () => void;
  closeVoiceModal: () => void;
  setVoice: (id: string, name: string) => void;
  verifyCode: (email: string, code: string) => Promise<AuthResult>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      loading: false,
      isFetchingMe: false,
      _hasHydrated: false,
      setHasHydrated: (state: boolean) => set({ _hasHydrated: state }),

      login: async (email, password) => {
        set({ loading: true });
        try {
          const res = await publicFetch("/auth/login", {
            method: "POST",
            body: { email, password },
          });

          if (!res.ok) {
            const errorData = await res.json();
            throw errorData;
          }

          const data = await res.json();
          set({ user: data.user, loading: false });
          return { success: true };
        } catch (err: any) {
          set({ loading: false });

          let errorMessage = "Login failed";
          if (err.message) {
            errorMessage = Array.isArray(err.message)
              ? err.message[0]
              : err.message;
          }

          return {
            success: false,
            errors: { global: errorMessage },
          };
        }
      },

      loginWithGoogle: async (idToken) => {
        set({ loading: true });
        try {
          const res = await publicFetch("/auth/google-login", {
            method: "POST",
            body: { token: idToken },
          });
          const data = await res.json();
          set({ user: data.user, loading: false });
          return { success: true };
        } catch (err: any) {
          set({ loading: false });
          return {
            success: false,
            errors: { global: err.message || "Google login failed" },
          };
        }
      },

      sendVerificationCode: async (email) => {
        set({ loading: true });
        try {
          const res = await publicFetch("/auth/send-code", {
            method: "POST",
            body: { email },
          });

          if (!res.ok) {
            const errorData = await res.json();
            throw errorData;
          }
          set({ loading: false });
          return { success: true };
        } catch (err: any) {
          set({ loading: false });
          return {
            success: false,
            errors: { global: err.message || "Failed to send verification code" },
          };
        }
      },

      verifyCode: async (email, code) => {
        set({ loading: true });
        try {
          const res = await publicFetch("/auth/verify-code", {
            method: "POST",
            body: { email, code },
          });
          if (!res.ok) throw await res.json();
          set({ loading: false });
          return { success: true };
        } catch (err: any) {
          set({ loading: false });
          return {
            success: false,
            errors: { global: err.message || "Invalid verification code" },
          };
        }
      },

      register: async (payload, code) => {
        set({ loading: true });
        try {
          const res = await publicFetch("/auth/register", {
            method: "POST",
            body: { dto: payload, code },
          });

          if (!res.ok) {
            const errorData = await res.json();
            throw errorData;
          }

          set({ loading: false });
          return { success: true };
        } catch (err: any) {
          set({ loading: false });
          let errorMessage = "Registration failed";
          if (err.message) {
            errorMessage = Array.isArray(err.message)
              ? err.message[0]
              : err.message;
          }
          return {
            success: false,
            errors: { global: errorMessage },
          };
        }
      },

      logout: async () => {
        try {
          await publicFetch("/auth/logout", { method: "POST" });
        } catch (e) {
          console.error("Logout API error", e);
        }
        set({ user: null });
        window.location.href = "/sign-in";
      },

      getProfile: async () => {
        if (get().isFetchingMe) return;

        set({ isFetchingMe: true });
        try {
          const res = await authFetch("/auth/profile", {}, () => {
            get().logout();
          });

          const user = await res.json();
          set({ user });
        } catch (err) {
          console.error("Failed to fetch profile:", err);
        } finally {
          set({ isFetchingMe: false });
        }
      },

      updateLocalProfile: (data) => {
        const currentUser = get().user;
        if (currentUser) {
          set({ user: { ...currentUser, ...data } });
        }
      },

      showAuthModal: false,
      openAuthModal: () => set({ showAuthModal: true }),
      closeAuthModal: () => set({ showAuthModal: false }),

      showSubModal: false,
      openSubModal: () => set({ showSubModal: true }),
      closeSubModal: () => set({ showSubModal: false }),

      showVoiceModal: false,
      openVoiceModal: () => set({ showVoiceModal: true }),
      closeVoiceModal: () => set({ showVoiceModal: false }),
      selectedVoiceId: "",
      selectedVoiceName: "Choose a voice",
      setVoice: (id: string, name: string) =>
        set({
          selectedVoiceId: id,
          selectedVoiceName: name,
        }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
