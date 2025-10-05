import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

/**
 * RouteGuard Component
 * Global route middleware that uses Zustand for authentication state
 * Handles automatic redirects and authentication checks
 */
export const RouteGuard: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated, isLoading, loadUser } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Load user on mount if not already loaded
    loadUser();
  }, [loadUser]);

  useEffect(() => {
    // Skip redirects while loading
    if (isLoading) return;

    const publicPaths = ["/login", "/verify"];
    const isPublicPath = publicPaths.some((path) =>
      location.pathname.startsWith(path)
    );

    // Redirect authenticated users away from login
    if (isAuthenticated && location.pathname === "/login") {
      navigate("/dashboard", { replace: true });
    }

    // Redirect unauthenticated users to login (except on public paths)
    if (!isAuthenticated && !isPublicPath && location.pathname !== "/") {
      navigate("/login", { replace: true, state: { from: location } });
    }
  }, [isAuthenticated, isLoading, location, navigate]);

  return <>{children}</>;
};
