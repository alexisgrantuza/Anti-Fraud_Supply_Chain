import { Router } from "express";
import { authController } from "../controllers/authController.controller";
import { authenticate, optionalAuth } from "../middleware/auth";

const router = Router();

// Public routes
router.get("/nonce", authController.getNonce.bind(authController));
router.post("/login", authController.login.bind(authController));

// Protected routes
router.get(
  "/profile",
  authenticate,
  authController.getProfile.bind(authController)
);
router.put(
  "/profile",
  authenticate,
  authController.updateProfile.bind(authController)
);
router.post(
  "/logout",
  authenticate,
  authController.logout.bind(authController)
);
router.post(
  "/supplier",
  authenticate,
  authController.createSupplier.bind(authController)
);
router.get("/verify", authenticate, authController.verify.bind(authController));

router.get(
  "/onboarding/status",
  authenticate,
  authController.getOnboardingStatus.bind(authController)
);
router.post(
  "/onboarding/complete",
  authenticate,
  authController.completeOnboarding.bind(authController)
);

export default router;
