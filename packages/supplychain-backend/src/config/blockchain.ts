// packages/backend/src/config/blockchain.ts
import { ethers } from "ethers";
import { config } from "./environment";

// Contract ABI and address (imported from blockchain package)
import { SupplyChain__factory } from "../../blockchain/typechain-types";

export class BlockchainService {
  private provider: ethers.JsonRpcProvider;
  private wallet: ethers.Wallet;
  private contract: any;

  constructor() {
    this.provider = new ethers.JsonRpcProvider(config.BLOCKCHAIN_RPC_URL);
    this.wallet = new ethers.Wallet(config.PRIVATE_KEY!, this.provider);
    this.contract = SupplyChain__factory.connect(
      config.CONTRACT_ADDRESS,
      this.wallet
    );
  }

  async registerBatch(
    batchId: string,
    supplierId: string,
    materialType: string
  ) {
    try {
      const tx = await this.contract.registerBatch(
        batchId,
        supplierId,
        materialType
      );
      await tx.wait();
      return tx.hash;
    } catch (error) {
      throw new Error(`Blockchain registration failed: ${error}`);
    }
  }

  async getBatch(batchId: string) {
    return await this.contract.getBatch(batchId);
  }
}

export const blockchainService = new BlockchainService();
