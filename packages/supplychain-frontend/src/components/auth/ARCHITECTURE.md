# Route Protection Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                            Browser                                   │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                         App.tsx                                │  │
│  │  ┌─────────────────────────────────────────────────────────┐  │  │
│  │  │          QueryClientProvider (TanStack Query)           │  │  │
│  │  │              ↓ Server State Management                  │  │  │
│  │  │  ┌───────────────────────────────────────────────────┐  │  │  │
│  │  │  │              BrowserRouter                         │  │  │  │
│  │  │  │  ┌─────────────────────────────────────────────┐  │  │  │  │
│  │  │  │  │           RouteGuard (Middleware)           │  │  │  │  │
│  │  │  │  │  ↓ Uses Zustand for Auth State             │  │  │  │  │
│  │  │  │  │  ↓ Initializes auth on mount                │  │  │  │  │
│  │  │  │  │  ↓ Handles global redirects                 │  │  │  │  │
│  │  │  │  │  ┌───────────────────────────────────────┐  │  │  │  │  │
│  │  │  │  │  │            Routes                      │  │  │  │  │  │
│  │  │  │  │  │                                        │  │  │  │  │  │
│  │  │  │  │  │  ┌──────────────────────────────┐    │  │  │  │  │  │
│  │  │  │  │  │  │  PublicRoute (/login)        │    │  │  │  │  │  │
│  │  │  │  │  │  │  ↓ Redirects if authenticated│    │  │  │  │  │  │
│  │  │  │  │  │  │  ↓ Shows LoginForm           │    │  │  │  │  │  │
│  │  │  │  │  │  └──────────────────────────────┘    │  │  │  │  │  │
│  │  │  │  │  │                                        │  │  │  │  │  │
│  │  │  │  │  │  ┌──────────────────────────────┐    │  │  │  │  │  │
│  │  │  │  │  │  │  ProtectedRoute (/dashboard) │    │  │  │  │  │  │
│  │  │  │  │  │  │  ↓ Checks authentication     │    │  │  │  │  │  │
│  │  │  │  │  │  │  ↓ Validates roles (optional)│    │  │  │  │  │  │
│  │  │  │  │  │  │  ↓ Shows Dashboard           │    │  │  │  │  │  │
│  │  │  │  │  │  └──────────────────────────────┘    │  │  │  │  │  │
│  │  │  │  │  │                                        │  │  │  │  │  │
│  │  │  │  │  │  ┌──────────────────────────────┐    │  │  │  │  │  │
│  │  │  │  │  │  │  Home (/)                    │    │  │  │  │  │  │
│  │  │  │  │  │  │  ↓ Conditional render        │    │  │  │  │  │  │
│  │  │  │  │  │  └──────────────────────────────┘    │  │  │  │  │  │
│  │  │  │  │  └───────────────────────────────────────┘  │  │  │  │  │
│  │  │  │  └─────────────────────────────────────────────┘  │  │  │  │
│  │  │  └───────────────────────────────────────────────────┘  │  │  │
│  │  └─────────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                 ↕
┌─────────────────────────────────────────────────────────────────────┐
│                    Zustand Store (authStore.ts)                      │
│                      ↓ Client State Layer                            │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │  State:                                                        │  │
│  │  • user: User | null                                          │  │
│  │  • token: string | null                                       │  │
│  │  • isAuthenticated: boolean                                   │  │
│  │  • isLoading: boolean                                         │  │
│  │                                                                │  │
│  │  Actions:                                                      │  │
│  │  • login(wallet)                                              │  │
│  │  • logout()                                                    │  │
│  │  • loadUser()                                                  │  │
│  │  • updateUser(user)                                           │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                 ↕                                    │
│                         localStorage                                 │
│                    (Persisted via middleware)                        │
└─────────────────────────────────────────────────────────────────────┘
                                 ↕
┌─────────────────────────────────────────────────────────────────────┐
│                    Backend API (via apiService)                      │
│  • POST /auth/nonce                                                 │
│  • POST /auth/login                                                 │
│  • GET  /auth/profile                                               │
│  • POST /auth/logout                                                │
└─────────────────────────────────────────────────────────────────────┘
```

## Component Interaction Flow

### 1. App Initialization

```
App Mounts
    ↓
RouteGuard renders
    ↓
RouteGuard.useEffect() → loadUser()
    ↓
authStore.loadUser()
    ↓
Check localStorage for token
    ↓
┌─────────────────────┬─────────────────────┐
│  Token exists       │  No token           │
│  ↓                  │  ↓                  │
│  Fetch /auth/profile│  Set isAuth=false   │
│  ↓                  │  ↓                  │
│  Update Zustand     │  Render routes      │
│  ↓                  │                     │
│  Render routes      │                     │
└─────────────────────┴─────────────────────┘
```

### 2. Login Flow

```
User navigates to /login
    ↓
PublicRoute component renders
    ↓
Check: useAuthStore().isAuthenticated
    ↓
┌──────────────────────┬──────────────────────┐
│  isLoading = true    │  isAuthenticated     │
│  ↓                   │  ↓                   │
│  Show spinner        │  <Navigate to="/dashboard" />
│                      │                      │
└──────────────────────┴──────────────────────┘
    ↓
isAuthenticated = false
    ↓
Render <LoginForm />
    ↓
User clicks "Connect Wallet"
    ↓
authStore.login(wallet) called
    ↓
1. Connect wallet (web3Service)
    ↓
2. Get nonce (API: POST /auth/nonce)
    ↓
3. Sign message (web3Service)
    ↓
4. Verify signature (API: POST /auth/login)
    ↓
5. Receive { token, user }
    ↓
6. Store in localStorage
    ↓
7. Update Zustand: { token, user, isAuthenticated: true }
    ↓
8. navigate("/dashboard")
```

### 3. Protected Route Access

```
User navigates to /dashboard
    ↓
ProtectedRoute component renders
    ↓
Check: useAuthStore()
    ↓
┌──────────────────┬──────────────────┬──────────────────┐
│  isLoading=true  │  !isAuthenticated│  isAuthenticated │
│  ↓               │  ↓               │  ↓               │
│  Show spinner    │  <Navigate       │  Check role?     │
│                  │   to="/login"    │  ↓               │
│                  │   state={{from}} │  ┌──────┬──────┐ │
│                  │  />              │  │ Has  │ No   │ │
│                  │                  │  │ role │ role │ │
│                  │                  │  │ ↓    │ ↓    │ │
│                  │                  │  │ Show │ Show │ │
│                  │                  │  │ page │ 403  │ │
│                  │                  │  └──────┴──────┘ │
└──────────────────┴──────────────────┴──────────────────┘
```

### 4. Logout Flow

```
User clicks logout button
    ↓
authStore.logout() called
    ↓
1. Call API: POST /auth/logout
    ↓
2. Remove token from localStorage
    ↓
3. Disconnect wallet (web3Service)
    ↓
4. Update Zustand: { user: null, token: null, isAuthenticated: false }
    ↓
5. RouteGuard detects !isAuthenticated
    ↓
6. Redirect to /login
```

## State Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Component Layer                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ RouteGuard   │  │ProtectedRoute│  │ PublicRoute  │      │
│  │              │  │              │  │              │      │
│  │ useAuthStore │  │ useAuthStore │  │ useAuthStore │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│         │                 │                 │               │
│         └─────────────────┼─────────────────┘               │
│                           ↓                                 │
└───────────────────────────┼─────────────────────────────────┘
                            ↓
┌───────────────────────────┼─────────────────────────────────┐
│                    Zustand Store                             │
│                           ↓                                  │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  State (Single Source of Truth)                        │ │
│  │  • isAuthenticated: boolean                            │ │
│  │  • isLoading: boolean                                  │ │
│  │  • user: User | null                                   │ │
│  │  • token: string | null                                │ │
│  └────────────────────────────────────────────────────────┘ │
│                           ↕                                  │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Actions (State Mutations)                             │ │
│  │  • login() → set({ isAuthenticated: true, user, token })│ │
│  │  • logout() → set({ isAuthenticated: false, ... })    │ │
│  │  • loadUser() → fetch & set user                       │ │
│  └────────────────────────────────────────────────────────┘ │
│                           ↕                                  │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Middleware (Persistence)                              │ │
│  │  • persist() → save to localStorage                    │ │
│  │  • hydrate() → load from localStorage                  │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            ↕
┌─────────────────────────────────────────────────────────────┐
│                    localStorage                              │
│  {                                                           │
│    "auth-storage": {                                         │
│      "state": {                                              │
│        "token": "eyJhbGc...",                                │
│        "user": { "id": 1, "name": "...", "role": "..." },   │
│        "isAuthenticated": true                               │
│      }                                                        │
│    }                                                          │
│  }                                                            │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow: Zustand vs TanStack Query

```
┌─────────────────────────────────────────────────────────────┐
│                    Component                                 │
│  const { isAuthenticated } = useAuthStore() ← Zustand       │
│  const { data: batches } = useQuery(...) ← TanStack Query   │
└────────────┬──────────────────────────┬─────────────────────┘
             ↓                          ↓
┌────────────────────────┐  ┌──────────────────────────────┐
│   Zustand Store        │  │   TanStack Query Cache       │
│   (Client State)       │  │   (Server State)             │
│                        │  │                              │
│   Fast, Synchronous    │  │   Async, Cached              │
│   ↓                    │  │   ↓                          │
│   • isAuthenticated    │  │   • user.profile             │
│   • isLoading          │  │   • batches[]                │
│   • token              │  │   • suppliers[]              │
│   • basic user info    │  │   • inspections[]            │
│                        │  │                              │
│   Persisted:           │  │   Persisted:                 │
│   localStorage         │  │   Memory (temporary)         │
└────────────────────────┘  └──────────────────────────────┘
```

## Security Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React)                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  1. User connects wallet                               │ │
│  │  2. Sign authentication message (no gas fee)           │ │
│  │  3. Send signature to backend                          │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────────────┬───────────────────────────────┘
                               ↓
┌──────────────────────────────────────────────────────────────┐
│                    Backend API                                │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  1. Verify signature matches wallet address           │  │
│  │  2. Check if wallet is registered                      │  │
│  │  3. Generate JWT token                                 │  │
│  │  4. Return { token, user }                             │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────────┬───────────────────────────────┘
                               ↓
┌──────────────────────────────────────────────────────────────┐
│                    Frontend (React)                           │
│  ┌────────────────────────────────────────────────────────┐  │
│  │  1. Store token in localStorage                        │  │
│  │  2. Update Zustand store                               │  │
│  │  3. All API requests include: Authorization: Bearer... │  │
│  └────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

## Route Decision Tree

```
                    User navigates to route
                            ↓
                    RouteGuard checks
                            ↓
                    ┌───────────────┐
                    │  isLoading?   │
                    └───────┬───────┘
                            ↓
                    ┌───────────────┐
                    │  Yes → Spinner│
                    │  No → Continue│
                    └───────┬───────┘
                            ↓
            ┌───────────────────────────────┐
            │  What type of route?          │
            └───────┬───────────────────────┘
                    ↓
    ┌───────────────┼───────────────┐
    ↓               ↓               ↓
┌────────┐    ┌──────────┐    ┌─────────┐
│ Public │    │Protected │    │  Home   │
│ Route  │    │  Route   │    │  (/)    │
└───┬────┘    └────┬─────┘    └────┬────┘
    ↓              ↓               ↓
┌────────┐    ┌──────────┐    ┌─────────┐
│isAuth? │    │isAuth?   │    │isAuth?  │
└───┬────┘    └────┬─────┘    └────┬────┘
    ↓              ↓               ↓
┌────────┐    ┌──────────┐    ┌─────────┐
│Yes→    │    │No→       │    │Yes→     │
│Redirect│    │Redirect  │    │Dashboard│
│to      │    │to /login │    │No→      │
│/dash   │    │          │    │Home     │
│        │    │Yes→      │    │         │
│No→     │    │Check role│    │         │
│Show    │    │          │    │         │
│Login   │    │Valid→    │    │         │
│        │    │Show page │    │         │
│        │    │          │    │         │
│        │    │Invalid→  │    │         │
│        │    │Show 403  │    │         │
└────────┘    └──────────┘    └─────────┘
```

## Key Principles

1. **Single Source of Truth**: Zustand store holds auth state
2. **Declarative Guards**: Routes declare their protection needs
3. **Middleware Pattern**: RouteGuard handles global concerns
4. **Separation of Concerns**: 
   - Zustand = Client state (auth status)
   - TanStack Query = Server state (data)
5. **Progressive Enhancement**: Loading states → Auth checks → Render
6. **Security First**: Always validate on backend, frontend is UX only
