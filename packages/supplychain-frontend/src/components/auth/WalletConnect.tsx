import React, { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { web3Service } from "../../services/web3";

export const WalletConnect: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [balance, setBalance] = useState<string>("0");
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    if (isAuthenticated && web3Service.isConnected()) {
      web3Service.getBalance().then(setBalance).catch(console.error);
    }
  }, [isAuthenticated]);

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const copyAddress = () => {
    if (user?.walletAddress) {
      navigator.clipboard.writeText(user.walletAddress);
      alert("Address copied to clipboard!");
    }
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="flex items-center space-x-3 bg-white border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors"
      >
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
          {user.name ? user.name[0].toUpperCase() : "U"}
        </div>
        <div className="text-left">
          <p className="text-sm font-medium text-gray-900">
            {formatAddress(user.walletAddress)}
          </p>
          <p className="text-xs text-gray-500">{balance} MATIC</p>
        </div>
      </button>

      {showMenu && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowMenu(false)}
          />
          <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-20">
            <div className="px-4 py-3 border-b border-gray-200">
              <p className="text-sm font-medium text-gray-900">
                {user.name || "User"}
              </p>
              <p className="text-xs text-gray-500 mt-1">Role: {user.role}</p>
            </div>

            <button
              onClick={copyAddress}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
            >
              <span>📋</span>
              <span>Copy Address</span>
            </button>

            <a
              href="/profile"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Profile Settings
            </a>

            <div className="border-t border-gray-200 mt-2 pt-2">
              <button
                onClick={logout}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
