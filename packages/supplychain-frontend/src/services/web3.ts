import { ethers, BrowserProvider } from "ethers";
import type { WalletType } from "../types/web3";

export class Web3Service {
  private provider: BrowserProvider | null = null;
  private signer: ethers.JsonRpcSigner | null = null;

  private isMobile(): boolean {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
  }

  private openCoinbaseMobile() {
    const dappUrl = window.location.href;
    const encodedUrl = encodeURIComponent(dappUrl);

    // Coinbase Wallet deep link for mobile
    const deepLink = `https://go.cb-w.com/dapp?cb_url=${encodedUrl}`;

    window.location.href = deepLink;
  }

  private openMetaMaskMobile() {
    const dappUrl = window.location.href;

    // MetaMask deep link for mobile
    const deepLink = `https://metamask.app.link/dapp/${dappUrl.replace(
      /^https?:\/\//,
      ""
    )}`;

    window.location.href = deepLink;
  }

  async connectWallet(wallet: WalletType = "metamask"): Promise<string> {
    const anyWindow = window as any;
    const ethereum = anyWindow?.ethereum;

    // Handle mobile Coinbase Wallet
    if (wallet === "coinbase" && this.isMobile()) {
      if (!ethereum?.isCoinbaseWallet) {
        // Open Coinbase Wallet app on mobile
        this.openCoinbaseMobile();
        throw new Error(
          "Redirecting to Coinbase Wallet app. Please approve the connection there."
        );
      }
    }

    // Handle mobile MetaMask
    if (wallet === "metamask" && this.isMobile()) {
      if (!ethereum?.isMetaMask) {
        // Open MetaMask app on mobile
        this.openMetaMaskMobile();
        throw new Error(
          "Redirecting to MetaMask app. Please approve the connection there."
        );
      }
    }

    if (!ethereum) {
      if (wallet === "coinbase") {
        if (this.isMobile()) {
          this.openCoinbaseMobile();
        }
        throw new Error("Coinbase Wallet is not installed");
      }
      // default/metaMask path
      if (this.isMobile()) {
        this.openMetaMaskMobile();
      }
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
      return null;
    };

    const selectedProvider = pickProvider(wallet) || providers[0];

    // Check if the requested wallet provider is available
    if (wallet === "metamask" && !selectedProvider?.isMetaMask) {
      if (this.isMobile()) {
        this.openMetaMaskMobile();
      }
      throw new Error(
        "MetaMask provider not found. Please install MetaMask or disable other wallet extensions."
      );
    }

    if (wallet === "coinbase" && !selectedProvider?.isCoinbaseWallet) {
      if (this.isMobile()) {
        this.openCoinbaseMobile();
      }
      throw new Error(
        "Coinbase Wallet provider not found. Please install/enable Coinbase Wallet extension."
      );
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
      throw new Error(
        `Failed to connect wallet: ${error?.message || String(error)}`
      );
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
