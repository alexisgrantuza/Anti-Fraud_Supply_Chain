import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import {
  Shield,
  Lock,
  CheckCircle,
  Wallet,
  AlertCircle,
  Info,
  ArrowRight,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Feature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

interface Stat {
  value: string;
  label: string;
  color: string;
}

type WalletType = "metamask" | "walletconnect" | "coinbase" | null;

interface WalletOption {
  id: WalletType;
  name: string;
  logo: string;
  enabled: boolean;
}

export const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { login, isLoading } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [showInfo, setShowInfo] = useState<boolean>(false);
  const [selectedWallet, setSelectedWallet] = useState<WalletType>(null);

  const walletOptions: WalletOption[] = [
    {
      id: "metamask",
      name: "MetaMask",
      logo: "https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg",
      enabled: true,
    },
    {
      id: "walletconnect",
      name: "WalletConnect",
      logo: "https://upload.wikimedia.org/wikipedia/commons/1/13/Walletconnect-logo.png",
      enabled: true,
    },
    {
      id: "coinbase",
      name: "Coinbase",
      logo: "https://avatars.githubusercontent.com/u/18060234?s=200&v=4",
      enabled: true,
    },
  ];

  const handleLogin = async (): Promise<void> => {
    if (!selectedWallet) {
      setError("Please select a wallet to continue");
      return;
    }

    try {
      setError(null);
      await login(selectedWallet);
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      const errorMessage =
        err instanceof Error ? err.message : "Unknown error occurred";

      if (errorMessage.includes("MetaMask")) {
        setError(
          "Metamsak wallet is not installed. Please install it to continue."
        );
      } else if (errorMessage.includes("Coinbase")) {
        setError(
          "Coinbase Wallet extension not detected. Please install/enable Coinbase Wallet or choose another option."
        );
      } else if (errorMessage.includes("WalletConnect")) {
        setError(
          "WalletConnect is not configured yet. Please contact support or use MetaMask or Coinbase for now."
        );
      } else if (errorMessage.includes("rejected")) {
        setError("Connection request was rejected. Please try again.");
      } else {
        setError(errorMessage || "Failed to login. Please try again.");
      }
    }
  };

  const handleWalletSelect = (walletId: WalletType) => {
    setSelectedWallet(walletId);
    setError(null);
  };

  const features: Feature[] = [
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

  const stats: Stat[] = [
    { value: "100%", label: "Transparent", color: "text-orange-400" },
    { value: "24/7", label: "Verification", color: "text-amber-400" },
    { value: "0", label: "Fraud Tolerance", color: "text-red-400" },
  ];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(249, 115, 22, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(249, 115, 22, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Animated Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-red-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000" />

      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Branding & Info */}
          <div className="text-white space-y-8 lg:pr-12">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-orange-900/20 backdrop-blur-sm px-4 py-2 rounded-full border border-orange-700/30">
                <Shield className="w-5 h-5 text-orange-400" />
                <span className="text-sm font-medium text-orange-300">
                  Government Certified
                </span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                Anti-Fraud
                <br />
                <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">
                  Supply Chain
                </span>
              </h1>

              <p className="text-xl text-gray-400">
                Blockchain-powered transparency for public works construction
                materials
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start space-x-4 bg-neutral-900/40 backdrop-blur-sm p-4 rounded-xl border border-neutral-800/50 hover:border-orange-700/30 hover:bg-neutral-900/60 transition-all"
                  >
                    <div className="bg-orange-900/30 p-3 rounded-lg border border-orange-700/20">
                      <Icon className="w-6 h-6 text-orange-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-white">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-gray-400">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`text-3xl font-bold ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Login Card */}
          <div className="relative">
            <div className="bg-neutral-900/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-neutral-800/50">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-600 rounded-2xl mb-4">
                  <Wallet className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  Welcome Back
                </h2>
                <p className="text-gray-400">
                  Connect your wallet to access the platform
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <Alert
                  variant="destructive"
                  className="mb-6 bg-red-950/50 border-red-800/50"
                >
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-red-200">
                    {error}
                    {error.includes("not installed") &&
                      selectedWallet === "metamask" && (
                        <>
                          <br />
                          <a
                            href="https://metamask.io/download/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-red-300 underline mt-1 inline-block hover:text-red-100"
                          >
                            Install MetaMask →
                          </a>
                        </>
                      )}
                  </AlertDescription>
                </Alert>
              )}

              {/* Info Box */}
              <Alert className="mb-6 bg-orange-950/30 border-orange-800/30">
                <Info className="h-4 w-4 text-orange-400" />
                <AlertDescription className="text-gray-300">
                  <p className="font-medium mb-1 text-orange-300">
                    Web3 Wallet Required
                  </p>
                  <p className="text-sm text-gray-400">
                    Select a wallet below and sign a message to verify your
                    identity. This is free and won't trigger any blockchain
                    transactions.
                  </p>
                </AlertDescription>
              </Alert>

              {/* Wallet Selection */}
              <div className="mb-6 space-y-3">
                <label className="text-sm font-medium text-gray-300 block">
                  Select Wallet
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {walletOptions.map((wallet) => (
                    <button
                      key={wallet.id}
                      onClick={() => handleWalletSelect(wallet.id)}
                      disabled={!wallet.enabled}
                      className={`
                        relative flex flex-col items-center justify-center p-4 border rounded-lg transition-all
                        ${
                          selectedWallet === wallet.id
                            ? "border-orange-600 bg-orange-950/30 shadow-lg shadow-orange-500/20"
                            : "border-neutral-700 hover:border-orange-600/50 hover:bg-orange-950/10"
                        }
                        ${!wallet.enabled && "opacity-50 cursor-not-allowed"}
                      `}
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
                            text.className =
                              "text-xs font-medium text-gray-400";
                            text.textContent = wallet.name;
                            parent.appendChild(text);
                          }
                        }}
                      />
                      <span className="text-xs font-medium text-gray-300">
                        {wallet.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Connect Button */}
              <Button
                onClick={handleLogin}
                disabled={isLoading || !selectedWallet}
                className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-semibold py-6 px-6 rounded-xl transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-orange-500/20"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin h-5 w-5 mr-3"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Connecting to Wallet...
                  </span>
                ) : (
                  <span className="flex items-center justify-center">
                    <Wallet className="w-5 h-5 mr-2" />
                    Connect{" "}
                    {selectedWallet
                      ? walletOptions.find((w) => w.id === selectedWallet)?.name
                      : "Wallet"}
                  </span>
                )}
              </Button>

              {/* Footer Links */}
              <div className="mt-8 pt-6 border-t border-neutral-800 text-center space-y-2">
                <p className="text-sm text-gray-400">
                  Don't have a wallet?{" "}
                  <a
                    href="https://metamask.io/download/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-400 hover:text-orange-300 font-medium"
                  >
                    Get MetaMask
                  </a>
                </p>
                <p className="text-xs text-gray-500">
                  By connecting, you agree to our{" "}
                  <button
                    onClick={() => setShowInfo(true)}
                    className="text-orange-400 hover:underline"
                  >
                    Terms of Service
                  </button>
                </p>
              </div>
            </div>

            {/* Public Access Link */}
            <div className="mt-6 text-center">
              <a
                href="/verify"
                className="inline-flex items-center text-gray-400 hover:text-orange-300 transition-colors group"
              >
                <span className="text-sm">
                  Continue as guest to verify batches
                </span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Info Modal */}
      <Dialog open={showInfo} onOpenChange={setShowInfo}>
        <DialogContent className="bg-neutral-900 border-neutral-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              How It Works
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Follow these simple steps to connect your wallet
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 text-sm text-gray-300">
            {[
              "Select your preferred wallet from the options above",
              'Click "Connect Wallet" to open your selected wallet',
              "Approve the connection in your wallet",
              "Sign the authentication message (no gas fees)",
              "Access your dashboard and start managing batches",
            ].map((step, index) => (
              <div key={index} className="flex space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-orange-900/30 text-orange-400 border border-orange-700/30 rounded-full flex items-center justify-center font-bold text-xs">
                  {index + 1}
                </div>
                <p className="pt-0.5">{step}</p>
              </div>
            ))}
          </div>
          <Button
            onClick={() => setShowInfo(false)}
            className="mt-6 w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700"
          >
            Got it!
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default LoginForm;
