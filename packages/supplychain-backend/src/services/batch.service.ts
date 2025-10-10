import { PrismaClient, BatchStatus } from "@prisma/client";
import { FileService, UploadedFile } from "./file.service";
import { BlockchainService } from "./blockchain.service";
import { sha256Hex, stableStringify } from "../utils/hash";
import QRCode from "qrcode";
import dotenv from "dotenv";
dotenv.config();

export interface CreateBatchInput {
  supplierId: string;
  batchNumber: string;
  productionDate: string; // ISO
  materialSpec: string;
  materialType: string;
  quantity: number;
}

export class BatchService {
  constructor(
    private prisma: PrismaClient,
    private files: FileService,
    private chain: BlockchainService
  ) {}

  async createBatch(input: CreateBatchInput, files: UploadedFile[]) {
    // 1) Upload certificates to Pinata and compute file hashes
    const uploaded: {
      name: string;
      url: string;
      ipfsHash: string;
      sha256: string;
    }[] = [];

    for (const f of files) {
      // Validate size handled by multer, compute file hash
      const fileBuffer = await import("fs").then((m) =>
        m.readFileSync(f.localPath)
      );
      const fileHash = sha256Hex(fileBuffer);
      console.log("JOBILLEEEEE");
      
      const { ipfsHash, gatewayUrl } = await this.files.uploadToPinata(f);
      uploaded.push({
        name: f.name,
        url: gatewayUrl,
        ipfsHash,
        sha256: fileHash,
      });
    }

    // 2) Build metadata for hashing
    const meta = {
      supplierId: input.supplierId,
      batchNumber: input.batchNumber,
      productionDate: input.productionDate,
      materialSpec: input.materialSpec,
      materialType: input.materialType,
      quantity: input.quantity,
      certificates: uploaded.map((u) => ({
        name: u.name,
        ipfsHash: u.ipfsHash,
        sha256: u.sha256,
      })),
    };

    console.log(meta);

    const normalized = stableStringify(meta);
    const batchHashHex = "0x" + sha256Hex(Buffer.from(normalized, "utf8"));

    // 3) Call chain to anchor hash
    const { txHash, batchId } = await this.chain.registerBatch(
      input.batchNumber,
      batchHashHex
    );

    console.log(batchId);

    // 4) Generate a QR code payload (public verification URL placeholder)
    const publicBase =
      process.env.PUBLIC_VERIFY_BASE_URL || "https://example.com/verify";
    const verifyUrl = `${publicBase}/${batchId.toString()}`;
    const qrDataUrl = await QRCode.toDataURL(verifyUrl, {
      margin: 1,
      scale: 6,
    });

    console.log(qrDataUrl);

    // 5) Persist to DB
    const created = await this.prisma.materialBatch.create({
      data: {
        supplierId: input.supplierId,
        batchNumber: input.batchNumber,
        productionDate: new Date(input.productionDate),
        materialSpec: input.materialSpec,
        materialType: input.materialType,
        quantity: input.quantity,
        certificateUrls: uploaded.map((u) => u.url),
        certificateHash: uploaded.length ? uploaded[0].sha256 : null,
        batchHash: batchHashHex,
        onChainBatchId: Number(batchId),
        blockchainTx: txHash,
        qrCode: qrDataUrl,
        status: BatchStatus.REGISTERED,
      },
    });

    return { ...created, verifyUrl };
  }
}
