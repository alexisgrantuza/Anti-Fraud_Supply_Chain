import { Request, Response } from "express";
import { authService } from "../services/authServices.service";
import { z } from "zod";

// Validation schemas
const getNonceSchema = z.object({
  walletAddress: z
    .string()
    .regex(/^0x[a-fA-F0-9]{40}$/, "Invalid wallet address"),
});

const loginSchema = z.object({
  walletAddress: z
    .string()
    .regex(/^0x[a-fA-F0-9]{40}$/, "Invalid wallet address"),
  signature: z.string().min(1, "Signature is required"),
});

const updateProfileSchema = z.object({
  name: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  organization: z.string().optional(),
});

const createSupplierSchema = z.object({
  name: z.string().min(1, "Name is required"),
  licenseNumber: z.string().min(1, "License number is required"),
});

const completeOnboardingSchema = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  organization: z.string().min(1).optional(),
  roleChoice: z.enum(["SUPPLIER", "INSPECTOR", "PUBLIC"]).optional(),
  supplierName: z.string().min(1).optional(),
  supplierLicenseNumber: z.string().min(1).optional(),
});

export class AuthController {
  // GET /api/v2/auth/nonce
  async getNonce(req: Request, res: Response) {
    try {
      const { walletAddress } = getNonceSchema.parse(req.query);

      const result = await authService.getNonce(walletAddress);

      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // POST /api/v2/auth/login
  async login(req: Request, res: Response) {
    try {
      const { walletAddress, signature } = loginSchema.parse(req.body);

      const userAgent = req.headers["user-agent"];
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

  // GET /api/v2/auth/profile
  async getProfile(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      const profile = await authService.getProfile(req.user.userId);

      res.json(profile);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // PUT /api/v2/auth/profile
  async updateProfile(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      const data = updateProfileSchema.parse(req.body);

      const updatedProfile = await authService.updateProfile(
        req.user.userId,
        data
      );

      res.json(updatedProfile);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // POST /api/v2/auth/logout
  async logout(req: Request, res: Response) {
    try {
      const token = req.headers.authorization?.substring(7);

      if (token) {
        await authService.logout(token);
      }

      res.json({ message: "Logged out successfully" });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // POST /api/v2/auth/supplier
  async createSupplier(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      const data = createSupplierSchema.parse(req.body);

      const supplier = await authService.createSupplierProfile(
        req.user.userId,
        data
      );

      res.status(201).json(supplier);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // GET /api/v2/auth/verify
  async verify(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Not authenticated" });
      }

      res.json({
        valid: true,
        user: req.user,
      });
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  }

  async getOnboardingStatus(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Not authenticated" });
      }
      const result = await authService.getOnboardingStatus(req.user.userId);
      res.json(result);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  async completeOnboarding(req: Request, res: Response) {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Not authenticated" });
      }
      const data = completeOnboardingSchema.parse(req.body);
      const updated = await authService.completeOnboarding(
        req.user.userId,
        data
      );
      res.json(updated);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}

export const authController = new AuthController();
