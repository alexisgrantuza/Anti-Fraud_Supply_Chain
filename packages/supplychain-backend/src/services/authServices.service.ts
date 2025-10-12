import { PrismaClient, UserRole } from "@prisma/client";
import {
  generateNonce,
  generateSignatureMessage,
  verifySignature,
} from "../utils/web3";
import { generateToken } from "../utils/jwt";

const prisma = new PrismaClient();

export class AuthService {
  // Step 1: Get nonce for wallet address
  async getNonce(
    walletAddress: string
  ): Promise<{ nonce: string; message: string }> {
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
          role: UserRole.SUPPLIER, // Default role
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
      throw new Error("User not found");
    }

    if (!user.isActive) {
      throw new Error("User account is deactivated");
    }

    // Verify signature
    const message = generateSignatureMessage(normalizedAddress, user.nonce);
    const isValid = verifySignature(message, signature, normalizedAddress);

    if (!isValid) {
      throw new Error("Invalid signature");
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
      throw new Error("User not found");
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
      throw new Error("Supplier profile already exists");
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

  async getOnboardingStatus(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { supplier: true },
    });
    if (!user) throw new Error("User not found");
    const needsOnboarding = !user.name || !user.organization || !user.email;
    return { needsOnboarding, user: {
      id: user.id,
      walletAddress: user.walletAddress,
      role: user.role,
      name: user.name ?? undefined,
      email: user.email ?? undefined,
      organization: user.organization ?? undefined,
      supplier: user.supplier ?? null,
      createdAt: user.createdAt,
      lastLoginAt: user.lastLoginAt ?? undefined,
    }};
  }

  async completeOnboarding(userId: string, data: {
    name?: string;
    email?: string;
    phone?: string;
    organization?: string;
    roleChoice?: "SUPPLIER" | "INSPECTOR" | "PUBLIC";
    supplierName?: string;
    supplierLicenseNumber?: string;
  }) {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        organization: data.organization,
        role: data.roleChoice ? (data.roleChoice as UserRole) : undefined,
      },
      include: { supplier: true },
    });

    if (
      data.roleChoice === "SUPPLIER" &&
      !updatedUser.supplier &&
      data.supplierName &&
      data.supplierLicenseNumber
    ) {
      await prisma.supplier.create({
        data: {
          userId,
          name: data.supplierName,
          licenseNumber: data.supplierLicenseNumber,
        },
      });
    }

    const finalUser = await prisma.user.findUnique({
      where: { id: userId },
      include: { supplier: true },
    });

    return finalUser;
  }
}

export const authService = new AuthService();
