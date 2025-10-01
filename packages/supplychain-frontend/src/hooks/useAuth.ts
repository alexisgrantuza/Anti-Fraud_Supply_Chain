import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";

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
    login,
    logout,
    hasRole: (role: string) => user?.role === role,
    isAdmin: user?.role === "ADMIN",
    isSupplier: user?.role === "SUPPLIER",
    isInspector: user?.role === "INSPECTOR",
  };
};
