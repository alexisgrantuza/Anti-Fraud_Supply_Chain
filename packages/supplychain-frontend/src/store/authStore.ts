import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, AuthState } from "../types/auth";
import { apiService } from "../services/api";
import { web3Service } from "../services/web3";
import type { WalletType } from "../types/web3";

interface AuthStore extends AuthState {
  needsOnboarding: boolean;
  login: (wallet?: WalletType) => Promise<void>;
  logout: () => void;
  loadUser: () => Promise<void>;
  updateUser: (user: User) => void;
  setLoading: (loading: boolean) => void;
  fetchOnboardingStatus: () => Promise<void>;
  completeOnboarding: (data: {
    name?: string;
    email?: string;
    phone?: string;
    organization?: string;
    roleChoice?: "SUPPLIER" | "INSPECTOR" | "PUBLIC";
    supplierName?: string;
    supplierLicenseNumber?: string;
  }) => Promise<void>;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      needsOnboarding: false,

      login: async (wallet: WalletType | undefined) => {
        try {
          set({ isLoading: true });

          // Step 1: Connect wallet
          const walletAddress = await web3Service.connectWallet(wallet);

          // Step 2: Get nonce from backend
          const { message } = await apiService.getNonce(walletAddress);

          // Step 3: Sign message with wallet
          const signature = await web3Service.signMessage(message);

          // Step 4: Send signature to backend for verification
          const { token, user } = await apiService.login(
            walletAddress,
            signature
          );

          // Step 5: Store token and user data
          localStorage.setItem("authToken", token);

          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });

          await get().fetchOnboardingStatus();
        } catch (error: any) {
          console.error("Login failed:", error);
          set({ isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        try {
          await apiService.logout();
        } catch (error) {
          console.error("Logout error:", error);
        } finally {
          localStorage.removeItem("authToken");
          web3Service.disconnect();
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            needsOnboarding: false,
          });
        }
      },

      loadUser: async () => {
        const token = localStorage.getItem("authToken");
        if (!token) {
          set({ isAuthenticated: false, isLoading: false, needsOnboarding: false });
          return;
        }

        try {
          set({ isLoading: true });
          const user = await apiService.getProfile();
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
          await get().fetchOnboardingStatus();
        } catch (error) {
          console.error("Failed to load user:", error);
          localStorage.removeItem("authToken");
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            needsOnboarding: false,
          });
        }
      },

      updateUser: (user: User) => {
        set({ user });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      fetchOnboardingStatus: async () => {
        try {
          const res = await apiService.getOnboardingStatus();
          set({ needsOnboarding: res.needsOnboarding, user: res.user });
        } catch (e) {
          console.error("Failed to fetch onboarding status", e);
        }
      },

      completeOnboarding: async (data) => {
        const updated = await apiService.completeOnboarding(data);
        set({ user: updated, needsOnboarding: false });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        needsOnboarding: state.needsOnboarding,
      }),
    }
  )
);
