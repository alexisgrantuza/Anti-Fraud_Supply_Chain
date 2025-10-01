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

export const UserRole = {
  ADMIN: "ADMIN",
  SUPPLIER: "SUPPLIER",
  INSPECTOR: "INSPECTOR",
  PUBLIC: "PUBLIC",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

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
