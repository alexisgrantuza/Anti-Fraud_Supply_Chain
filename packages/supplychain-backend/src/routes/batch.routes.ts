import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { requireSupplier } from "../middleware/roleCheck";
import { upload } from "../middleware/upload";
import { batchController } from "../controllers/batch.controller";

const router = Router();

// Create batch with certificates upload
router.post(
  "/",
  authenticate,
  requireSupplier,
  upload.array("certificates", 5),
  batchController.create.bind(batchController)
);

// Delivery confirmation via QR payload
router.post(
  "/:onChainBatchId/delivery",
  authenticate,
  batchController.confirmDelivery.bind(batchController)
);

export default router;
