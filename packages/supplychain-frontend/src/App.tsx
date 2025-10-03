import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAuthStore } from "./store/authStore";

// Pages
import { LoginForm } from "./components/auth/LoginForm";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
// import { SupplierPortal } from "./pages/SupplierPortal";
// import { InspectorPortal } from "./pages/InspectorPortal";
// import { PublicVerification } from "./pages/PublicVerification";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  const { loadUser, isAuthenticated } = useAuthStore();

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginForm />} />
          {/* <Route path="/verify/:batchId?" element={<PublicVerification />} /> */}

          {/* Protected routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<Home />} />

          {/* <Route
            path="/supplier/*"
            element={
              <ProtectedRoute requiredRole={["ADMIN", "SUPPLIER"]}>
                <SupplierPortal />
              </ProtectedRoute>
            }
          /> */}

          {/* <Route
            path="/inspector/*"
            element={
              <ProtectedRoute requiredRole={["ADMIN", "INSPECTOR"]}>
                <InspectorPortal />
              </ProtectedRoute>
            }
          /> */}

          {/* Root redirect */}
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          {/* 404 */}
          <Route path="*" element={<div>404 - Page Not Found</div>} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
