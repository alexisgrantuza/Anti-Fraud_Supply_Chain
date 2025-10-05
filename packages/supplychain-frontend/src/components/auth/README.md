# Authentication & Route Protection Architecture

## Overview

This authentication system uses **Zustand** for client-side state management and **TanStack Query** for server-side data fetching. The route protection is implemented through a middleware pattern with specialized route guards.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         App.tsx                              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              QueryClientProvider                       │  │
│  │  (TanStack Query - Server State)                      │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │           BrowserRouter                          │  │  │
│  │  │  ┌───────────────────────────────────────────┐  │  │  │
│  │  │  │         RouteGuard                         │  │  │  │
│  │  │  │  (Zustand - Client State Middleware)      │  │  │  │
│  │  │  │  ┌─────────────────────────────────────┐  │  │  │  │
│  │  │  │  │           Routes                     │  │  │  │  │
│  │  │  │  │  - PublicRoute (login)              │  │  │  │  │
│  │  │  │  │  - ProtectedRoute (dashboard)       │  │  │  │  │
│  │  │  │  │  - RoleBasedRoute (admin, etc.)     │  │  │  │  │
│  │  │  │  └─────────────────────────────────────┘  │  │  │  │
│  │  │  └───────────────────────────────────────────┘  │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Components

### 1. RouteGuard (Middleware)

**Purpose:** Global route middleware that handles authentication state initialization and automatic redirects.

**Responsibilities:**
- Loads user authentication state on app mount
- Automatically redirects authenticated users away from login
- Redirects unauthenticated users to login (except public paths)
- Uses Zustand store for authentication state

**Usage:**
```tsx
<RouteGuard>
  <Routes>
    {/* Your routes here */}
  </Routes>
</RouteGuard>
```

### 2. ProtectedRoute

**Purpose:** Guards routes that require authentication.

**Features:**
- Checks authentication status from Zustand store
- Shows loading spinner while verifying authentication
- Redirects to login if not authenticated
- Supports role-based access control (optional)
- Preserves intended destination for post-login redirect

**Usage:**
```tsx
// Basic protection
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

// With role-based access
<Route
  path="/admin/*"
  element={
    <ProtectedRoute requiredRole={["ADMIN"]}>
      <AdminPanel />
    </ProtectedRoute>
  }
/>
```

### 3. PublicRoute

**Purpose:** Guards routes that should only be accessible to unauthenticated users.

**Features:**
- Prevents authenticated users from accessing login/register pages
- Automatically redirects authenticated users to dashboard
- Shows loading spinner while checking authentication
- Uses Zustand store for authentication state

**Usage:**
```tsx
<Route
  path="/login"
  element={
    <PublicRoute>
      <LoginForm />
    </PublicRoute>
  }
/>
```

## State Management

### Zustand Store (Client-Side)

Located in: `src/store/authStore.ts`

**State:**
```typescript
{
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
```

**Actions:**
- `login(wallet?: WalletType)` - Authenticate user with Web3 wallet
- `logout()` - Clear authentication state
- `loadUser()` - Load user from stored token
- `updateUser(user: User)` - Update user information
- `setLoading(loading: boolean)` - Set loading state

**Persistence:**
Uses `zustand/middleware/persist` to save auth state to localStorage.

### TanStack Query (Server-Side)

Used for:
- Fetching user profile data
- API calls that require authentication
- Caching server responses
- Automatic refetching and invalidation

## Flow Diagrams

### Login Flow
```
User visits /login
    ↓
PublicRoute checks isAuthenticated (Zustand)
    ↓
If authenticated → Redirect to /dashboard
If not authenticated → Show LoginForm
    ↓
User connects wallet & signs message
    ↓
authStore.login() called
    ↓
Token stored in localStorage & Zustand
    ↓
Navigate to /dashboard
```

### Protected Route Access
```
User visits /dashboard
    ↓
ProtectedRoute checks isAuthenticated (Zustand)
    ↓
If loading → Show spinner
If not authenticated → Redirect to /login (save intended route)
If authenticated but wrong role → Show access denied
If authenticated with correct role → Render Dashboard
```

### App Initialization
```
App mounts
    ↓
RouteGuard calls loadUser()
    ↓
Check localStorage for token
    ↓
If token exists → Fetch user profile from API
    ↓
Update Zustand store with user data
    ↓
Routes render based on auth state
```

## Best Practices

### ✅ Do's

1. **Use Zustand for authentication state**
   - Fast, synchronous access to auth state
   - No prop drilling needed
   - Persisted across page refreshes

2. **Use TanStack Query for API calls**
   - Automatic caching and refetching
   - Loading and error states
   - Optimistic updates

3. **Always wrap protected routes**
   ```tsx
   <ProtectedRoute>
     <YourComponent />
   </ProtectedRoute>
   ```

4. **Use RouteGuard at the root level**
   - Ensures auth state is loaded before routing
   - Handles global redirects

### ❌ Don'ts

1. **Don't mix auth state management**
   - Don't store auth state in both Zustand and TanStack Query
   - Zustand = client state (auth status, token)
   - TanStack Query = server state (user profile, data)

2. **Don't bypass route guards**
   - Always use ProtectedRoute for authenticated pages
   - Always use PublicRoute for login/register pages

3. **Don't store sensitive data in Zustand**
   - Only store necessary auth info (token, basic user data)
   - Fetch sensitive data via TanStack Query when needed

## Adding New Protected Routes

```tsx
// 1. Import the component
import { NewProtectedPage } from "./pages/NewProtectedPage";

// 2. Add route with ProtectedRoute wrapper
<Route
  path="/new-page"
  element={
    <ProtectedRoute requiredRole={["ADMIN", "USER"]}>
      <NewProtectedPage />
    </ProtectedRoute>
  }
/>
```

## Adding New Public Routes

```tsx
// 1. Import the component
import { Register } from "./pages/Register";

// 2. Add route with PublicRoute wrapper
<Route
  path="/register"
  element={
    <PublicRoute>
      <Register />
    </PublicRoute>
  }
/>
```

## Troubleshooting

### Issue: Infinite redirect loop
**Cause:** RouteGuard and route-level guards conflicting
**Solution:** Ensure public paths are listed in RouteGuard's `publicPaths` array

### Issue: User logged out unexpectedly
**Cause:** Token expired or invalid
**Solution:** Check `loadUser()` error handling in authStore

### Issue: Loading spinner never disappears
**Cause:** `isLoading` not being set to false
**Solution:** Ensure all async operations in authStore set `isLoading: false` in finally blocks

## Security Considerations

1. **Token Storage:** Tokens are stored in localStorage (consider httpOnly cookies for production)
2. **Token Expiration:** Implement token refresh logic in authStore
3. **Role Validation:** Always validate roles on the backend as well
4. **HTTPS Only:** Ensure all API calls use HTTPS in production
