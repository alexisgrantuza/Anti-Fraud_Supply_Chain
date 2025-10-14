import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

interface PublicRouteProps {
  children: React.ReactNode;
  redirectTo?: string;
}

/**
 * PublicRoute Component
 * Uses Zustand store for client-side authentication state
 * Redirects authenticated users away from public-only pages (like login)
 * Prevents authenticated users from accessing login/register pages
 */
export const PublicRoute: React.FC<PublicRouteProps> = ({
  children,
  redirectTo = "/dashboard",
}) => {
  const { isAuthenticated, isLoading, needsOnboarding } = useAuthStore();
  const location = useLocation();

  // Show loading spinner while checking authentication status
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect authenticated users appropriately
  if (isAuthenticated) {
    if (needsOnboarding) {
      // If already on /onboarding, allow rendering the onboarding page
      if (location.pathname === "/onboarding") {
        return <>{children}</>;
      }
      return <Navigate to="/onboarding" replace />;
    }
    return <Navigate to={redirectTo} replace />;
  }

  // User is not authenticated, allow access to public route
  return <>{children}</>;
};
