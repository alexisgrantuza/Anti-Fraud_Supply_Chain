import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useAuthStore } from "./store/authStore";

// Auth Components (using Zustand for client-side state)
import {
  LoginForm,
  ProtectedRoute,
  PublicRoute,
  RouteGuard,
} from "./components/auth";

// Pages
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import SupplierBatchCreate from "./pages/SupplierBatchCreate";
import DeliveryScan from "./pages/DeliveryScan";
import OnBoarding from "./pages/onBoarding/OnBoarding";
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
  const { isAuthenticated } = useAuthStore();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <RouteGuard>
          <Routes>
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <LoginForm />
                </PublicRoute>
              }
            />

            <Route
              path="/onboarding"
              element={
                <PublicRoute>
                  <OnBoarding />
                </PublicRoute>
              }
            />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* Role-based protected routes */}
            <Route
              path="/supplier/batches/new"
              element={
                <ProtectedRoute requiredRole={["ADMIN", "SUPPLIER"]}>
                  <SupplierBatchCreate />
                </ProtectedRoute>
              }
            />

            <Route
              path="/scan"
              element={
                <ProtectedRoute>
                  <DeliveryScan />
                </ProtectedRoute>
              }
            />

            {/* <Route
              path="/inspector/*"
              element={
                <ProtectedRoute requiredRole={["ADMIN", "INSPECTOR"]}>
                  <InspectorPortal />
                </ProtectedRoute>
              }
            /> */}

            {/* Home/Root route - conditional redirect */}
            <Route
              path="/"
              element={
                isAuthenticated ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <Home />
                )
              }
            />

            {/* 404 */}
            <Route path="*" element={<div>404 - Page Not Found</div>} />
          </Routes>
        </RouteGuard>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
