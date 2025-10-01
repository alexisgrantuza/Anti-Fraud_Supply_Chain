import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/jwt";
import { authService } from "../services/authServices.service";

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

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "No token provided" });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify JWT token
    const payload = verifyToken(token);

    // Verify session in database
    const isValidSession = await authService.verifySession(token);

    if (!isValidSession) {
      return res.status(401).json({ error: "Invalid or expired session" });
    }

    // Attach user to request
    req.user = payload;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Authentication failed" });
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

    if (authHeader && authHeader.startsWith("Bearer ")) {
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
