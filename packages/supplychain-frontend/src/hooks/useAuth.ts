import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import type { WalletType } from "../services/web3";

export const useAuth = () => {
  const { user, token, isAuthenticated, isLoading, login, logout, loadUser } =
    useAuthStore();

  useEffect(() => {
    // Load user on mount if token exists
    if (token && !user) {
      loadUser();
    }
  }, [token, user, loadUser]);

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    login: (wallet?: WalletType) => login(wallet),
    logout,
    hasRole: (role: string) => user?.role === role,
    isAdmin: user?.role === "ADMIN",
    isSupplier: user?.role === "SUPPLIER",
    isInspector: user?.role === "INSPECTOR",
  };
};
