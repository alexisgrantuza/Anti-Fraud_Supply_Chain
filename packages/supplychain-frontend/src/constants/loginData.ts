import { Shield, Lock, CheckCircle } from "lucide-react";
import type { WalletOption } from "../types/web3";
import type { Feature, Stat } from "../types";

export const WALLET_OPTIONS: WalletOption[] = [
  {
    id: "metamask",
    name: "MetaMask",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg",
    enabled: true,
  },
  {
    id: "coinbase",
    name: "Coinbase",
    logo: "https://avatars.githubusercontent.com/u/18060234?s=200&v=4",
    enabled: true,
  },
];

export const LOGIN_FEATURES: Feature[] = [
  {
    icon: Shield,
    title: "Blockchain Security",
    description: "All material batches are recorded on immutable blockchain",
  },
  {
    icon: Lock,
    title: "Fraud Prevention",
    description: "Verify material authenticity with QR codes on-site",
  },
  {
    icon: CheckCircle,
    title: "Transparent Supply Chain",
    description: "Track materials from supplier to construction site",
  },
];

export const LOGIN_STATS: Stat[] = [
  { value: "100%", label: "Transparent", color: "text-orange-400" },
  { value: "24/7", label: "Verification", color: "text-amber-400" },
  { value: "0", label: "Fraud Tolerance", color: "text-red-400" },
];
