// packages/frontend/src/services/blockchain.ts
import { ethers } from "ethers";
import { SupplyChain__factory } from "../../../blockchain/typechain-types";

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;
const RPC_URL = import.meta.env.VITE_RPC_URL;

export class Web3Service {
  private provider: ethers.BrowserProvider | ethers.JsonRpcProvider;
  private contract: any;

  constructor() {
    // Use MetaMask if available, otherwise use RPC
    if (window.ethereum) {
      this.provider = new ethers.BrowserProvider(window.ethereum);
    } else {
      this.provider = new ethers.JsonRpcProvider(RPC_URL);
    }
  }

  async connectWallet() {
    if (!window.ethereum) throw new Error("MetaMask not found");

    await window.ethereum.request({ method: "eth_requestAccounts" });
    const signer = await this.provider.getSigner();
    this.contract = SupplyChain__factory.connect(CONTRACT_ADDRESS, signer);

    return signer.getAddress();
  }

  async getBatch(batchId: string) {
    if (!this.contract) {
      const signer = await this.provider.getSigner();
      this.contract = SupplyChain__factory.connect(CONTRACT_ADDRESS, signer);
    }

    return await this.contract.getBatch(batchId);
  }
}

export const web3Service = new Web3Service();
