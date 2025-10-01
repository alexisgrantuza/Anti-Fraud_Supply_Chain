import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { JWTPayload } from "../types/auth";

dotenv.config({ path: "../.env" });

const JWT_SECRET = process.env.JWT_SECRET!;

// Use the environment variable for expiration, with a fallback if it's not defined.
const JWT_EXPIRE = (process.env.JWT_EXPIRE ||
  "1h") as jwt.SignOptions["expiresIn"];

export const generateToken = (payload: JWTPayload): string => {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRE,
  });
};

export const verifyToken = (token: string): JWTPayload => {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    throw new Error("Invalid or expired token");
  }
};

export const decodeToken = (token: string): JWTPayload | null => {
  try {
    return jwt.decode(token) as JWTPayload;
  } catch (error) {
    return null;
  }
};
