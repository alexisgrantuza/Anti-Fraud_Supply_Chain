import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { FileService } from "../services/file.service";
import { BlockchainService } from "../services/blockchain.service";
import { BatchService } from "../services/batch.service";
import { sha256Hex, stableStringify } from "../utils/hash";
import { BatchStatus, DeliveryStatus } from "@prisma/client";

const prisma = new PrismaClient();
const files = new FileService();
const chain = new BlockchainService();
const batchService = new BatchService(prisma, files, chain);

export class BatchController {
  async create(req: Request, res: Response) {
    try {
      // Expect authenticated supplier
      const user = req.user;
      if (!user) return res.status(401).json({ error: "Unauthorized" });

      const {
        batchNumber,
        productionDate,
        materialSpec,
        materialType,
        quantity,
        supplierId,
      } = req.body;

      // Collect files from multer
      const uploadFiles = (req.files as Express.Multer.File[] | undefined) || [];
      const prepared = uploadFiles.map((f) => ({
        name: f.originalname,
        size: f.size,
        mimetype: f.mimetype,
        localPath: f.path,
      }));

      const result = await batchService.createBatch(
        {
          supplierId,
          batchNumber,
          productionDate,
          materialSpec,
          materialType,
          quantity: Number(quantity),
        },
        prepared
      );

      return res.status(201).json(result);
    } catch (err: any) {
      console.error("Create batch error:", err);
      return res.status(400).json({ error: err.message || "Failed to create batch" });
    }
  }

  async confirmDelivery(req: Request, res: Response) {
    try {
      const user = req.user;
      if (!user) return res.status(401).json({ error: "Unauthorized" });

      const onChainBatchId = Number(req.params.onChainBatchId);
      if (!Number.isFinite(onChainBatchId)) {
        return res.status(400).json({ error: "Invalid onChainBatchId" });
      }

      const { recipientName, recipientAddress, evidence } = req.body as {
        recipientName: string;
        recipientAddress: string; // EVM address
        evidence?: any; // optional additional fields (photo/signature/time/location)
      };

      if (!recipientName || !recipientAddress) {
        return res.status(400).json({ error: "recipientName and recipientAddress are required" });
      }

      // Find internal batch by on-chain id
      const batch = await prisma.materialBatch.findFirst({
        where: { onChainBatchId },
      });
      if (!batch) return res.status(404).json({ error: "Batch not found" });

      // Build normalized payload for hashing
      const deliveryMeta = {
        onChainBatchId,
        recipientName,
        recipientAddress,
        evidence: evidence ?? null,
      };
      const normalized = stableStringify(deliveryMeta);
      const deliveryHashHex = "0x" + sha256Hex(Buffer.from(normalized, "utf8"));

      // Call smart contract to anchor delivery
      const { txHash } = await chain.recordDelivery(onChainBatchId, recipientAddress, deliveryHashHex);

      // Persist delivery and update batch status
      const [delivery, updatedBatch] = await prisma.$transaction([
        prisma.delivery.create({
          data: {
            batchId: batch.id,
            recipientName,
            recipientAddress,
            deliveryDate: new Date(),
            signatureHash: deliveryHashHex,
            status: DeliveryStatus.CONFIRMED,
          },
        }),
        prisma.materialBatch.update({
          where: { id: batch.id },
          data: { status: BatchStatus.DELIVERED },
        }),
      ]);

      return res.status(201).json({
        success: true,
        txHash,
        deliveryHash: deliveryHashHex,
        delivery,
        batch: updatedBatch,
      });
    } catch (err: any) {
      console.error("Confirm delivery error:", err);
      return res.status(400).json({ error: err.message || "Failed to confirm delivery" });
    }
  }
}

export const batchController = new BatchController();
