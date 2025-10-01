import { ethers } from "ethers";

export const generateNonce = (): string => {
  return Math.floor(Math.random() * 1000000).toString();
};

export const generateSignatureMessage = (
  walletAddress: string,
  nonce: string
): string => {
  return `Welcome to Anti-Fraud Supply Chain!\n\nSign this message to authenticate:\n\nWallet: ${walletAddress}\nNonce: ${nonce}\n\nThis signature will not trigger any blockchain transaction or cost any gas fees.`;
};

export const verifySignature = (
  message: string,
  signature: string,
  expectedAddress: string
): boolean => {
  try {
    const recoveredAddress = ethers.verifyMessage(message, signature);
    return recoveredAddress.toLowerCase() === expectedAddress.toLowerCase();
  } catch (error) {
    console.error("Signature verification failed:", error);
    return false;
  }
};
