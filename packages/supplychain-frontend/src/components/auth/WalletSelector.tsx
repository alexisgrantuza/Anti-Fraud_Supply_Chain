import React, { memo } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import type { WalletType, WalletOption } from "../../types/web3";

interface WalletSelectorProps {
  walletOptions: WalletOption[];
  selectedWallet: WalletType;
  onWalletSelect: (walletId: WalletType) => void;
}

export const WalletSelector: React.FC<WalletSelectorProps> = memo(
  ({ walletOptions, selectedWallet, onWalletSelect }) => {
    return (
      <div className="mb-6 space-y-3">
        <label className="text-sm font-medium text-gray-300 block">
          Select Wallet
        </label>
        <div className="grid grid-cols-2 gap-3">
          {walletOptions.map((wallet) => (
            <motion.button
              key={wallet.id}
              onClick={() => onWalletSelect(wallet.id)}
              disabled={!wallet.enabled}
              className={`
                relative flex flex-col items-center justify-center p-4 border rounded-lg transition-all cursor-pointer
                ${
                  selectedWallet === wallet.id
                    ? "border-orange-600 bg-orange-950/30 shadow-lg shadow-orange-500/20"
                    : "border-neutral-700 hover:border-orange-600/50 hover:bg-orange-950/10"
                }
                ${!wallet.enabled && "opacity-50 cursor-not-allowed"}
              `}
              whileHover={{ scale: wallet.enabled ? 1.02 : 1 }}
              whileTap={{ scale: wallet.enabled ? 0.98 : 1 }}
            >
              {selectedWallet === wallet.id && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
              <img
                src={wallet.logo}
                alt={wallet.name}
                className="w-10 h-10 mb-2"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  const parent = target.parentElement;
                  if (parent) {
                    const text = document.createElement("div");
                    text.className = "text-xs font-medium text-gray-400";
                    text.textContent = wallet.name;
                    parent.appendChild(text);
                  }
                }}
              />
              <span className="text-xs font-medium text-gray-300">
                {wallet.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }
);

WalletSelector.displayName = "WalletSelector";
