import { ethers, BrowserProvider } from "ethers";

export type WalletType = "metamask" | "coinbase" | "walletconnect";

export class Web3Service {
  private provider: BrowserProvider | null = null;
  private signer: ethers.JsonRpcSigner | null = null;

  async connectWallet(wallet: WalletType = "metamask"): Promise<string> {
    const anyWindow = window as any;
    const ethereum = anyWindow?.ethereum;

    // WalletConnect: not injected; fail early with specific guidance
    if (wallet === "walletconnect") {
      throw new Error(
        "WalletConnect is not configured. Please add WalletConnect provider with a projectId to enable this option."
      );
    }

    if (!ethereum) {
      if (wallet === "coinbase") {
        throw new Error("Coinbase Wallet is not installed");
      }
      // default/metaMask path
      throw new Error("MetaMask is not installed");
    }

    const providers: any[] = Array.isArray(ethereum?.providers)
      ? ethereum.providers
      : [ethereum].filter(Boolean);

    const pickProvider = (type: WalletType) => {
      if (type === "metamask") {
        return (
          providers.find((p) => p?.isMetaMask) ||
          // fallback to single ethereum if it is metamask
          (ethereum?.isMetaMask ? ethereum : null)
        );
      }
      if (type === "coinbase") {
        return (
          providers.find((p) => p?.isCoinbaseWallet) ||
          (ethereum?.isCoinbaseWallet ? ethereum : null)
        );
      }
      if (type === "walletconnect") {
        // WalletConnect is not typically injected. Requires provider setup.
        return null;
      }
      return null;
    };

    const selectedProvider = pickProvider(wallet) || providers[0];

    // If we still didn't get MetaMask explicitly and Coinbase is present, surface a clearer error
    if (wallet === "metamask" && !selectedProvider?.isMetaMask && (ethereum?.isCoinbaseWallet || providers.some((p) => p?.isCoinbaseWallet))) {
      // Still proceed, but inform the caller clearly that MetaMask wasn't found
      // Caller handles messaging based on error contents
      // However, if you want to hard-require MetaMask, uncomment the next line:
      // throw new Error("MetaMask provider not found. Please enable MetaMask or disable other wallet extensions.");
    }

    if (wallet === "coinbase" && !selectedProvider?.isCoinbaseWallet) {
      throw new Error("Coinbase Wallet provider not found. Please install/enable Coinbase Wallet extension.");
    }

    // walletconnect handled earlier

    try {
      // Request account access using the chosen provider
      await selectedProvider.request({ method: "eth_requestAccounts" });

      this.provider = new ethers.BrowserProvider(selectedProvider);
      this.signer = await this.provider.getSigner();

      const address = await this.signer.getAddress();
      return address;
    } catch (error: any) {
      throw new Error(`Failed to connect wallet: ${error?.message || String(error)}`);
    }
  }

  async signMessage(message: string): Promise<string> {
    if (!this.signer) {
      throw new Error("Wallet not connected");
    }

    try {
      const signature = await this.signer.signMessage(message);
      return signature;
    } catch (error: any) {
      throw new Error(`Failed to sign message: ${error.message}`);
    }
  }

  async getAddress(): Promise<string | null> {
    if (!this.signer) return null;
    return await this.signer.getAddress();
  }

  async getBalance(): Promise<string> {
    if (!this.provider || !this.signer) {
      throw new Error("Wallet not connected");
    }

    const address = await this.signer.getAddress();
    const balance = await this.provider.getBalance(address);
    return ethers.formatEther(balance);
  }

  isConnected(): boolean {
    return this.signer !== null;
  }

  disconnect() {
    this.provider = null;
    this.signer = null;
  }
}

export const web3Service = new Web3Service();

// Add ethereum to window type
declare global {
  interface Window {
    ethereum?: any;
  }
}
