import { ethers } from "ethers";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

const ABI_PATH = path.join(__dirname, "../abi/MaterialBatchRegistry.json");
const { abi } = JSON.parse(fs.readFileSync(ABI_PATH, "utf-8"));

export class BlockchainService {
  private provider: ethers.JsonRpcProvider;
  private wallet: ethers.Wallet;
  private contract: ethers.Contract;

  constructor() {
    const rpcUrl = process.env.POLYGON_RPC_URL as string;
    const privateKey = process.env.PRIVATE_KEY as string;
    const registryAddress = process.env.REGISTRY_ADDRESS as string;

    if (!rpcUrl || !privateKey || !registryAddress) {
      throw new Error(
        "BlockchainService env missing: CHAIN_RPC_URL, CHAIN_PRIVATE_KEY, REGISTRY_ADDRESS"
      );
    }

    this.provider = new ethers.JsonRpcProvider(rpcUrl);
    this.wallet = new ethers.Wallet(privateKey, this.provider);
    this.contract = new ethers.Contract(registryAddress, abi, this.wallet);
  }

  async registerBatch(
    batchNumber: string,
    batchHashHex: string
  ): Promise<{
    txHash: string;
    batchId: bigint;
    receipt: ethers.TransactionReceipt;
  }> {
    // batchHashHex must be 0x-prefixed 32-byte hex
    if (!batchHashHex.startsWith("0x") || batchHashHex.length !== 66) {
      throw new Error(
        "batchHash must be 0x-prefixed 32-byte hex (64 hex chars)"
      );
    }
    const tx = await this.contract.registerBatch(batchNumber, batchHashHex);
    const receipt = await tx.wait();

    // Parse event to get batchId
    let batchId: bigint = 0n;
    const iface = this.contract.interface;
    for (const log of receipt.logs) {
      try {
        const parsed = iface.parseLog(log);
        if (parsed?.name === "BatchRegistered") {
          batchId = parsed.args[0] as bigint;
          break;
        }
      } catch {}
    }

    return { txHash: receipt.hash, batchId, receipt };
  }
}
