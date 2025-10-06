import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { FileService } from "../services/file.service";
import { BlockchainService } from "../services/blockchain.service";
import { BatchService } from "../services/batch.service";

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
}

export const batchController = new BatchController();
