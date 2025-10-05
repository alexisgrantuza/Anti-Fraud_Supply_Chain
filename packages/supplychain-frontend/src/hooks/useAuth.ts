import { useAuthStore } from "../store/authStore";
import type { WalletType } from "../types/web3";

/**
 * useAuth Hook
 * Convenience hook that wraps Zustand authStore
 * Provides authentication state and helper methods
 * 
 * Note: User loading is handled by RouteGuard middleware
 */
export const useAuth = () => {
  const { user, token, isAuthenticated, isLoading, login, logout, loadUser } =
    useAuthStore();

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    login: (wallet?: WalletType) => login(wallet),
    logout,
    loadUser,
    hasRole: (role: string) => user?.role === role,
    isAdmin: user?.role === "ADMIN",
    isSupplier: user?.role === "SUPPLIER",
    isInspector: user?.role === "INSPECTOR",
  };
};
