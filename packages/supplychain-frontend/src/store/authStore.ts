import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, AuthState } from "../types/auth";
import { apiService } from "../services/api";
import { web3Service } from "../services/web3";
import type { WalletType } from "../types/web3";

interface AuthStore extends AuthState {
  login: (wallet?: WalletType) => Promise<void>;
  logout: () => void;
  loadUser: () => Promise<void>;
  updateUser: (user: User) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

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
          });
        }
      },

      loadUser: async () => {
        const token = localStorage.getItem("authToken");
        if (!token) {
          set({ isAuthenticated: false, isLoading: false });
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
        } catch (error) {
          console.error("Failed to load user:", error);
          localStorage.removeItem("authToken");
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },

      updateUser: (user: User) => {
        set({ user });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
