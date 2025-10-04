export type WalletType = "metamask" | "coinbase" | null;

export interface WalletOption {
    id: WalletType;
    name: string;
    logo: string;
    enabled: boolean;
  }