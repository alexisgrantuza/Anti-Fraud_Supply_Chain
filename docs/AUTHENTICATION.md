# Complete Authentication System - End to End Implementation

## 🔐 Authentication Flow Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Authentication Flow                          │
└─────────────────────────────────────────────────────────────────────┘

1. User clicks "Connect Wallet" → MetaMask popup
2. User approves wallet connection → Get wallet address
3. Frontend requests signature message → User signs with MetaMask
4. Frontend sends signature to backend → Backend verifies signature
5. Backend creates JWT token + stores session → Returns token + user data
6. Frontend stores token in localStorage → Redirects to dashboard
7. All API calls include JWT token → Backend validates on each request

┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   Frontend   │───►│   MetaMask   │───►│   Backend    │───►│   Database   │
│              │◄───│              │◄───│     API      │◄───│              │
└──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘
   React/TS          Web3 Wallet          Express/TS         PostgreSQL
```

---

## 📁 File Structure for Authentication

```
packages/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma               # User model
│   ├── src/
│   │   ├── middleware/
│   │   │   ├── auth.ts                 # JWT verification middleware
│   │   │   └── roleCheck.ts            # Role-based access control
│   │   ├── services/
│   │   │   └── AuthService.ts          # Authentication logic
│   │   ├── controllers/
│   │   │   └── authController.ts       # Auth endpoints
│   │   ├── routes/
│   │   │   └── auth.ts                 # Auth routes
│   │   ├── types/
│   │   │   └── auth.ts                 # Auth types
│   │   └── utils/
│   │       ├── jwt.ts                  # JWT helpers
│   │       └── web3.ts                 # Web3 signature verification
│   └── .env
│
└── frontend/
    └── src/
        ├── components/
        │   └── auth/
        │       ├── WalletConnect.tsx   # Wallet connection button
        │       ├── LoginForm.tsx       # Login component
        │       └── ProtectedRoute.tsx  # Route guard
        ├── hooks/
        │   └── useAuth.ts              # Auth hook
        ├── services/
        │   ├── api.ts                  # API client
        │   └── web3.ts                 # Web3 service
        ├── store/
        │   └── authStore.ts            # Auth state management
        └── types/
            └── auth.ts                 # Auth types
```

---

## 🗄️ Database Schema (Backend)

### packages/backend/prisma/schema.prisma

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id              String   @id @default(cuid())
  walletAddress   String   @unique
  nonce           String   // Random nonce for signature verification
  role            UserRole @default(SUPPLIER)
  isActive        Boolean  @default(true)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  lastLoginAt     DateTime?
  
  // Profile information (optional)
  name            String?
  email           String?
  phone           String?
  organization    String?
  
  // Relations
  supplier        Supplier?
  sessions        Session[]
  auditLogs       AuditLog[]
  
  @@map("users")
}

model Session {
  id              String   @id @default(cuid())
  userId          String
  token           String   @unique
  expiresAt       DateTime
  createdAt       DateTime @default(now())
  userAgent       String?
  ipAddress       String?
  
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@map("sessions")
  @@index([userId])
  @@index([token])
}

model Supplier {
  id              String   @id @default(cuid())
  userId          String   @unique
  name            String
  licenseNumber   String   @unique
  isVerified      Boolean  @default(false)
  verifiedAt      DateTime?
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  user            User     @relation(fields: [userId], references: [id])
  batches         MaterialBatch[]
  
  @@map("suppliers")
}

enum UserRole {
  ADMIN
  SUPPLIER
  INSPECTOR
  PUBLIC
}
```

---

## 🔧 Backend Implementation

### 1. Environment Variables (packages/backend/.env)

```bash
DATABASE_URL="postgresql://username:password@localhost:5432/anti_fraud_db"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRE="7d"
NODE_ENV="development"
PORT=3001
FRONTEND_URL="http://localhost:5173"
```

### 2. JWT Utility (packages/backend/src/utils/jwt.ts)

```typescript
import jwt from 'jsonwebtoken';
import { config } from '../config/environment';

export interface JWTPayload {
  userId: string;
  walletAddress: string;
  role: string;
}

export const generateToken = (payload: JWTPayload): string => {
  return jwt.sign(payload, config.JWT_SECRET, {
    expiresIn: config.JWT_EXPIRE,
  });
};

export const verifyToken = (token: string): JWTPayload => {
  try {
    return jwt.verify(token, config.JWT_SECRET) as JWTPayload;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
};

export const decodeToken = (token: string): JWTPayload | null => {
  try {
    return jwt.decode(token) as JWTPayload;
  } catch (error) {
    return null;
  }
};
```

### 3. Web3 Signature Verification (packages/backend/src/utils/web3.ts)

```typescript
import { ethers } from 'ethers';

export const generateNonce = (): string => {
  return Math.floor(Math.random() * 1000000).toString();
};

export const generateSignatureMessage = (
  walletAddress: string,
  nonce: string
): string => {
  return `Welcome to Anti-Fraud Supply Chain!\n\nSign this message to authenticate:\n\nWallet: ${walletAddress}\nNonce: ${nonce}\n\nThis signature will not trigger any blockchain transaction or cost any gas fees.`;
};

export const verifySignature = (
  message: string,
  signature: string,
  expectedAddress: string
): boolean => {
  try {
    const recoveredAddress = ethers.verifyMessage(message, signature);
    return recoveredAddress.toLowerCase() === expectedAddress.toLowerCase();
  } catch (error) {
    console.error('Signature verification failed:', error);
    return false;
  }
};
```

### 4. Auth Service (packages/backend/src/services/AuthService.ts)

```typescript
import { PrismaClient, UserRole } from '@prisma/client';
import { generateNonce, generateSignatureMessage, verifySignature } from '../utils/web3';
import { generateToken } from '../utils/jwt';

const prisma = new PrismaClient();

export class AuthService {
  // Step 1: Get nonce for wallet address
  async getNonce(walletAddress: string): Promise<{ nonce: string; message: string }> {
    const normalizedAddress = walletAddress.toLowerCase();
    
    // Find or create user
    let user = await prisma.user.findUnique({
      where: { walletAddress: normalizedAddress },
    });

    if (!user) {
      const nonce = generateNonce();
      user = await prisma.user.create({
        data: {
          walletAddress: normalizedAddress,
          nonce,
          role: UserRole.PUBLIC, // Default role
        },
      });
    } else {
      // Generate new nonce for existing user
      const nonce = generateNonce();
      user = await prisma.user.update({
        where: { walletAddress: normalizedAddress },
        data: { nonce },
      });
    }

    const message = generateSignatureMessage(normalizedAddress, user.nonce);
    
    return { nonce: user.nonce, message };
  }

  // Step 2: Verify signature and login
  async login(
    walletAddress: string,
    signature: string,
    userAgent?: string,
    ipAddress?: string
  ): Promise<{ token: string; user: any }> {
    const normalizedAddress = walletAddress.toLowerCase();

    // Get user
    const user = await prisma.user.findUnique({
      where: { walletAddress: normalizedAddress },
      include: { supplier: true },
    });

    if (!user) {
      throw new Error('User not found');
    }

    if (!user.isActive) {
      throw new Error('User account is deactivated');
    }

    // Verify signature
    const message = generateSignatureMessage(normalizedAddress, user.nonce);
    const isValid = verifySignature(message, signature, normalizedAddress);

    if (!isValid) {
      throw new Error('Invalid signature');
    }

    // Generate JWT token
    const token = generateToken({
      userId: user.id,
      walletAddress: user.walletAddress,
      role: user.role,
    });

    // Create session
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    await prisma.session.create({
      data: {
        userId: user.id,
        token,
        expiresAt,
        userAgent,
        ipAddress,
      },
    });

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    // Return token and user data (without sensitive info)
    return {
      token,
      user: {
        id: user.id,
        walletAddress: user.walletAddress,
        role: user.role,
        name: user.name,
        email: user.email,
        organization: user.organization,
        supplier: user.supplier,
        createdAt: user.createdAt,
      },
    };
  }

  // Get user profile
  async getProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { supplier: true },
      select: {
        id: true,
        walletAddress: true,
        role: true,
        name: true,
        email: true,
        phone: true,
        organization: true,
        isActive: true,
        createdAt: true,
        lastLoginAt: true,
        supplier: true,
      },
    });

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  // Update user profile
  async updateProfile(userId: string, data: any) {
    return await prisma.user.update({
      where: { id: userId },
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        organization: data.organization,
      },
    });
  }

  // Logout
  async logout(token: string) {
    await prisma.session.delete({
      where: { token },
    });
  }

  // Verify session token
  async verifySession(token: string): Promise<boolean> {
    const session = await prisma.session.findUnique({
      where: { token },
    });

    if (!session) {
      return false;
    }

    // Check if expired
    if (session.expiresAt < new Date()) {
      await prisma.session.delete({ where: { token } });
      return false;
    }

    return true;
  }

  // Create supplier profile
  async createSupplierProfile(
    userId: string,
    data: { name: string; licenseNumber: string }
  ) {
    // Check if supplier already exists
    const existingSupplier = await prisma.supplier.findUnique({
      where: { userId },
    });

    if (existingSupplier) {
      throw new Error('Supplier profile already exists');
    }

    // Update user role to SUPPLIER
    await prisma.user.update({
      where: { id: userId },
      data: { role: UserRole.SUPPLIER },
    });

    // Create supplier profile
    return await prisma.supplier.create({
      data: {
        userId,
        name: data.name,
        licenseNumber: data.licenseNumber,
      },
    });
  }
}

export const authService = new AuthService();
```

### 5. Auth Middleware (packages/backend/src/middleware/auth.ts)

```typescript
import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { authService } from '../services/AuthService';

// Extend Express Request type
declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        walletAddress: string;
        role: string;
      };
    }
  }
}

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify JWT token
    const payload = verifyToken(token);

    // Verify session in database
    const isValidSession = await authService.verifySession(token);
    
    if (!isValidSession) {
      return res.status(401).json({ error: 'Invalid or expired session' });
    }

    // Attach user to request
    req.user = payload;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Authentication failed' });
  }
};

// Optional authentication (doesn't fail if no token)
export const optionalAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      const payload = verifyToken(token);
      const isValidSession = await authService.verifySession(token);
      
      if (isValidSession) {
        req.user = payload;
      }
    }
    next();
  } catch (error) {
    // Continue without authentication
    next();
  }
};
```

### 6. Role Check Middleware (packages/backend/src/middleware/roleCheck.ts)

```typescript
import { Request, Response, NextFunction } from 'express';

export const requireRole = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        error: 'Insufficient permissions',
        required: allowedRoles,
        current: req.user.role 
      });
    }

    next();
  };
};

// Convenience functions
export const requireAdmin = requireRole('ADMIN');
export const requireSupplier = requireRole('ADMIN', 'SUPPLIER');
export const requireInspector = requireRole('ADMIN', 'INSPECTOR');
```

### 7. Auth Controller (packages/backend/src/controllers/authController.ts)

```typescript
import { Request, Response } from 'express';
import { authService } from '../services/AuthService';
import { z } from 'zod';

// Validation schemas
const getNonceSchema = z.object({
  walletAddress: z.string().regex(/^0x[a-fA-F0-9]{40}$/, 'Invalid wallet address'),
});

const loginSchema = z.object({
  walletAddress: z.string().regex(/^0x[a-fA-F0-9]{40}$/, 'Invalid wallet address'),
  signature: z.string().min(1, 'Signature is required'),
});

const updateProfileSchema = z.object({
  name: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  organization: z.string().optional(),
});

const createSupplierSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  licenseNumber: z.string().min(1, 'License number is required'),
});

export class AuthController {
  // GET /api/v1/auth/nonce
  async getNonce(req: Request, res: Response) {
    try {
      const { walletAddress } = getNonceSchema.parse(req.query);
      
      const result = await authService.getNonce(walletAddress);
      
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // POST /api/v1/auth/login
  async login(req: Request, res: Response) {
    try {
      const { walletAddress, signature } = loginSchema.parse(req.body);
      
      const userAgent = req.headers['user-agent'];
      const ipAddress = req.ip || req.socket.remoteAddress;
      
      const result = await authService.login(
        walletAddress,
        signature,
        userAgent,
        ipAddress
      );
      
      res.json(result);
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  }

  // GET /api/v1/auth/profile
  async getProfile(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const profile = await authService.getProfile(req.user.userId);
      
      res.json(profile);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // PUT /api/v1/auth/profile
  async updateProfile(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const data = updateProfileSchema.parse(req.body);
      
      const updatedProfile = await authService.updateProfile(req.user.userId, data);
      
      res.json(updatedProfile);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // POST /api/v1/auth/logout
  async logout(req: Request, res: Response) {
    try {
      const token = req.headers.authorization?.substring(7);
      
      if (token) {
        await authService.logout(token);
      }
      
      res.json({ message: 'Logged out successfully' });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // POST /api/v1/auth/supplier
  async createSupplier(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      const data = createSupplierSchema.parse(req.body);
      
      const supplier = await authService.createSupplierProfile(req.user.userId, data);
      
      res.status(201).json(supplier);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // GET /api/v1/auth/verify
  async verify(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: 'Not authenticated' });
      }

      res.json({ 
        valid: true,
        user: req.user 
      });
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  }
}

export const authController = new AuthController();
```

### 8. Auth Routes (packages/backend/src/routes/auth.ts)

```typescript
import { Router } from 'express';
import { authController } from '../controllers/authController';
import { authenticate, optionalAuth } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/nonce', authController.getNonce.bind(authController));
router.post('/login', authController.login.bind(authController));

// Protected routes
router.get('/profile', authenticate, authController.getProfile.bind(authController));
router.put('/profile', authenticate, authController.updateProfile.bind(authController));
router.post('/logout', authenticate, authController.logout.bind(authController));
router.post('/supplier', authenticate, authController.createSupplier.bind(authController));
router.get('/verify', authenticate, authController.verify.bind(authController));

export default router;
```

---

## 🎨 Frontend Implementation

### 1. Types (packages/frontend/src/types/auth.ts)

```typescript
export interface User {
  id: string;
  walletAddress: string;
  role: UserRole;
  name?: string;
  email?: string;
  phone?: string;
  organization?: string;
  supplier?: Supplier | null;
  createdAt: string;
  lastLoginAt?: string;
}

export interface Supplier {
  id: string;
  name: string;
  licenseNumber: string;
  isVerified: boolean;
}

export enum UserRole {
  ADMIN = 'ADMIN',
  SUPPLIER = 'SUPPLIER',
  INSPECTOR = 'INSPECTOR',
  PUBLIC = 'PUBLIC',
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginResponse {
  token: string;
  user: User;
}
```

### 2. Web3 Service (packages/frontend/src/services/web3.ts)

```typescript
import { ethers, BrowserProvider } from 'ethers';

export class Web3Service {
  private provider: BrowserProvider | null = null;
  private signer: ethers.JsonRpcSigner | null = null;

  async connectWallet(): Promise<string> {
    if (!window.ethereum) {
      throw new Error('MetaMask is not installed');
    }

    try {
      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' });

      this.provider = new ethers.BrowserProvider(window.ethereum);
      this.signer = await this.provider.getSigner();
      
      const address = await this.signer.getAddress();
      return address;
    } catch (error: any) {
      throw new Error(`Failed to connect wallet: ${error.message}`);
    }
  }

  async signMessage(message: string): Promise<string> {
    if (!this.signer) {
      throw new Error('Wallet not connected');
    }

    try {
      const signature = await this.signer.signMessage(message);
      return signature;
    } catch (error: any) {
      throw new Error(`Failed to sign message: ${error.message}`);
    }
  }

  async getAddress(): Promise<string | null> {
    if (!this.signer) return null;
    return await this.signer.getAddress();
  }

  async getBalance(): Promise<string> {
    if (!this.provider || !this.signer) {
      throw new Error('Wallet not connected');
    }

    const address = await this.signer.getAddress();
    const balance = await this.provider.getBalance(address);
    return ethers.formatEther(balance);
  }

  isConnected(): boolean {
    return this.signer !== null;
  }

  disconnect() {
    this.provider = null;
    this.signer = null;
  }
}

export const web3Service = new Web3Service();

// Add ethereum to window type
declare global {
  interface Window {
    ethereum?: any;
  }
}
```

### 3. API Service (packages/frontend/src/services/api.ts)

```typescript
import axios, { AxiosInstance } from 'axios';
import { LoginResponse, User } from '../types/auth';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api/v1';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Clear auth data and redirect to login
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async getNonce(walletAddress: string): Promise<{ nonce: string; message: string }> {
    const response = await this.client.get('/auth/nonce', {
      params: { walletAddress },
    });
    return response.data;
  }

  async login(walletAddress: string, signature: string): Promise<LoginResponse> {
    const response = await this.client.post('/auth/login', {
      walletAddress,
      signature,
    });
    return response.data;
  }

  async getProfile(): Promise<User> {
    const response = await this.client.get('/auth/profile');
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await this.client.put('/auth/profile', data);
    return response.data;
  }

  async logout(): Promise<void> {
    await this.client.post('/auth/logout');
  }

  async verifyToken(): Promise<{ valid: boolean; user: User }> {
    const response = await this.client.get('/auth/verify');
    return response.data;
  }

  async createSupplier(data: { name: string; licenseNumber: string }) {
    const response = await this.client.post('/auth/supplier', data);
    return response.data;
  }
}

export const apiService = new ApiService();
```

### 4. Auth Store (packages/frontend/src/store/authStore.ts)

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, AuthState } from '../types/auth';
import { apiService } from '../services/api';
import { web3Service } from '../services/web3';

interface AuthStore extends AuthState {
  login: () => Promise<void>;
  logout: () => void;
  loadUser: () => Promise<void>;
  updateUser: (user: User) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async () => {
        try {
          set({ isLoading: true });

          // Step 1: Connect wallet
          const walletAddress = await web3Service.connectWallet();

          // Step 2: Get nonce from backend
          const { message } = await apiService.getNonce(walletAddress);

          // Step 3: Sign message with wallet
          const signature = await web3Service.signMessage(message);

          // Step 4: Send signature to backend for verification
          const { token, user } = await apiService.login(walletAddress, signature);

          // Step 5: Store token and user data
          localStorage.setItem('authToken', token);
          
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error: any) {
          console.error('Login failed:', error);
          set({ isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        try {
          await apiService.logout();
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          localStorage.removeItem('authToken');
          web3Service.disconnect();
          set({
            user: null,
            token: null,
            isAuthenticated: false,
          });
        }
      },

      loadUser: async () => {
        const token = localStorage.getItem('authToken');
        if (!token) {
          set({ isAuthenticated: false, isLoading: false });
          return;
        }

        try {
          set({ isLoading: true });
          const user = await apiService.getProfile();
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          console.error('Failed to load user:', error);
          localStorage.removeItem('authToken');
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },

      updateUser: (user: User) => {
        set({ user });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
```

### 5. Auth Hook (packages/frontend/src/hooks/useAuth.ts)

```typescript
import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const {
    user,
    token,
    isAuthenticated,
    isLoading,
    login,
    logout,
    loadUser,
  } = useAuthStore();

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
    isAdmin: user?.role === 'ADMIN',
    isSupplier: user?.role === 'SUPPLIER',
    isInspector: user?.role === 'INSPECTOR',
  };
};