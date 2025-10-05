# Route Protection Implementation Guide

## 🎯 Overview

This project uses a **middleware-based route protection system** with:
- **Zustand** for client-side authentication state management
- **TanStack Query** for server-side data fetching
- **Route Guards** for declarative route protection

## 🏗️ Architecture

### Three-Layer Protection System

1. **RouteGuard (Middleware Layer)**
   - Global authentication initialization
   - Automatic redirects based on auth state
   - Runs before any route renders

2. **Route-Level Guards**
   - `ProtectedRoute` - Requires authentication
   - `PublicRoute` - Only for unauthenticated users
   - Role-based access control

3. **Zustand Store (State Layer)**
   - Single source of truth for auth state
   - Persisted to localStorage
   - Fast, synchronous access

## 📁 File Structure

```
src/
├── components/
│   └── auth/
│       ├── ProtectedRoute.tsx    # Guards authenticated routes
│       ├── PublicRoute.tsx       # Guards public-only routes (login)
│       ├── RouteGuard.tsx        # Global middleware
│       ├── LoginForm.tsx         # Login component
│       ├── index.ts              # Barrel export
│       └── README.md             # Detailed documentation
├── store/
│   └── authStore.ts              # Zustand auth store
├── hooks/
│   └── useAuth.ts                # Convenience hook
└── App.tsx                       # Route configuration
```

## 🚀 Quick Start

### 1. The App.tsx Structure

```tsx
function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <RouteGuard> {/* ← Middleware wraps all routes */}
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={
              <PublicRoute>
                <LoginForm />
              </PublicRoute>
            } />

            {/* Protected routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />

            {/* Role-based routes */}
            <Route path="/admin" element={
              <ProtectedRoute requiredRole={["ADMIN"]}>
                <AdminPanel />
              </ProtectedRoute>
            } />

            {/* Conditional root */}
            <Route path="/" element={
              isAuthenticated ? 
                <Navigate to="/dashboard" /> : 
                <Home />
            } />
          </Routes>
        </RouteGuard>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
```

### 2. Using Auth in Components

```tsx
import { useAuth } from "@/hooks/useAuth";

function MyComponent() {
  const { user, isAuthenticated, logout, hasRole } = useAuth();

  if (!isAuthenticated) return null;

  return (
    <div>
      <h1>Welcome {user?.name}</h1>
      {hasRole("ADMIN") && <AdminButton />}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### 3. Direct Zustand Access (Alternative)

```tsx
import { useAuthStore } from "@/store/authStore";

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuthStore();
  
  // Same usage as useAuth hook
}
```

## 🔐 Authentication Flow

### Login Process

```
1. User visits /login
   ↓
2. PublicRoute checks if already authenticated
   ↓ (if authenticated)
3. Redirect to /dashboard
   ↓ (if not authenticated)
4. Show LoginForm
   ↓
5. User connects wallet & signs message
   ↓
6. authStore.login() called
   ↓
7. Token saved to localStorage & Zustand
   ↓
8. Navigate to /dashboard
```

### Protected Route Access

```
1. User visits /dashboard
   ↓
2. RouteGuard loads user (if not loaded)
   ↓
3. ProtectedRoute checks authentication
   ↓ (if loading)
4. Show loading spinner
   ↓ (if not authenticated)
5. Redirect to /login (save intended route)
   ↓ (if authenticated)
6. Check role (if requiredRole specified)
   ↓ (if authorized)
7. Render Dashboard
```

## 📝 Common Use Cases

### Adding a New Protected Page

```tsx
// 1. Create your page component
// src/pages/NewPage.tsx
export default function NewPage() {
  return <div>Protected Content</div>;
}

// 2. Add route in App.tsx
import NewPage from "./pages/NewPage";

<Route
  path="/new-page"
  element={
    <ProtectedRoute>
      <NewPage />
    </ProtectedRoute>
  }
/>
```

### Adding Role-Based Access

```tsx
<Route
  path="/admin-panel"
  element={
    <ProtectedRoute requiredRole={["ADMIN"]}>
      <AdminPanel />
    </ProtectedRoute>
  }
/>

// Multiple roles allowed
<Route
  path="/supplier-portal"
  element={
    <ProtectedRoute requiredRole={["ADMIN", "SUPPLIER"]}>
      <SupplierPortal />
    </ProtectedRoute>
  }
/>
```

### Adding a Public-Only Page (like Register)

```tsx
<Route
  path="/register"
  element={
    <PublicRoute redirectTo="/dashboard">
      <RegisterForm />
    </PublicRoute>
  }
/>
```

### Conditional Rendering Based on Auth

```tsx
function Navbar() {
  const { isAuthenticated, user } = useAuth();

  return (
    <nav>
      {isAuthenticated ? (
        <>
          <span>Welcome, {user?.name}</span>
          <Link to="/dashboard">Dashboard</Link>
        </>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </nav>
  );
}
```

## 🎨 Customization

### Changing Redirect Paths

```tsx
// In PublicRoute.tsx
<PublicRoute redirectTo="/home"> {/* Custom redirect */}
  <LoginForm />
</PublicRoute>

// In RouteGuard.tsx
const publicPaths = ["/login", "/register", "/verify", "/about"];
```

### Custom Loading Spinner

```tsx
// In ProtectedRoute.tsx or PublicRoute.tsx
if (isLoading) {
  return <YourCustomSpinner />;
}
```

### Custom Access Denied Page

```tsx
// In ProtectedRoute.tsx
if (requiredRole && !hasAccess) {
  return <AccessDeniedPage requiredRole={requiredRole} userRole={user.role} />;
}
```

## 🐛 Troubleshooting

### Issue: "Cannot access /dashboard after login"
**Solution:** Check if ProtectedRoute is properly wrapping the route and RouteGuard is at root level.

### Issue: "Infinite redirect loop"
**Solution:** Ensure the redirect destination is not also a protected/public route that redirects back.

### Issue: "Auth state not persisting"
**Solution:** Check Zustand persist configuration in `authStore.ts` and localStorage permissions.

### Issue: "Loading spinner stuck"
**Solution:** Ensure `isLoading` is set to `false` in all code paths (success, error, finally blocks).

## 🔍 Key Differences: Zustand vs TanStack Query

| Aspect | Zustand | TanStack Query |
|--------|---------|----------------|
| **Purpose** | Client-side state | Server-side state |
| **Use For** | Auth status, UI state | API data, user profile |
| **Updates** | Synchronous | Async with caching |
| **Persistence** | localStorage | Cache (temporary) |
| **Example** | `isAuthenticated`, `token` | `user.profile`, `batches` |

## ✅ Best Practices

1. ✅ Always wrap protected routes with `<ProtectedRoute>`
2. ✅ Always wrap login/register with `<PublicRoute>`
3. ✅ Use Zustand for auth state (fast, synchronous)
4. ✅ Use TanStack Query for API calls (caching, refetching)
5. ✅ Keep RouteGuard at the root level
6. ✅ Validate roles on backend as well
7. ✅ Handle loading states gracefully
8. ✅ Clear sensitive data on logout

## 📚 Additional Resources

- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [React Router Documentation](https://reactrouter.com/)
- Detailed implementation: `src/components/auth/README.md`
