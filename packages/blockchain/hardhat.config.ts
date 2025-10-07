import type { HardhatUserConfig } from "hardhat/config";

import hardhatToolboxViemPlugin from "@nomicfoundation/hardhat-toolbox-viem";
import { configVariable } from "hardhat/config";
import hardhatViem from "@nomicfoundation/hardhat-viem";
import hardhatVerify from "@nomicfoundation/hardhat-verify";
import { config as loadEnv } from "dotenv";

// Load environment variables from a .env file if present. This makes it easy
// to supply your RPC endpoint and private key without committing secrets to
// source control.
loadEnv();

// See the README or `.env.example` for details on how to supply these
// variables.
const { POLYGON_RPC_URL, PRIVATE_KEY, POLYGON_MUMBAI_ETHERSCAN_API_KEY } =
  process.env;

const config: HardhatUserConfig = {
  plugins: [hardhatToolboxViemPlugin, hardhatViem, hardhatVerify],
  solidity: {
    profiles: {
      default: {
        version: "0.8.28",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
        },
      },
      production: {
        version: "0.8.28",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
        },
      },
    },
  },
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
    },
    hardhatOp: {
      type: "edr-simulated",
      chainType: "op",
    },
    localhost: {
      type: "http",
      chainType: "l1",
      url: "http://127.0.0.1:8545",
    },
    mumbai: {
      type: "http",
      chainType: "l1",
      url: POLYGON_RPC_URL || "",
      accounts: PRIVATE_KEY ? [PRIVATE_KEY] : [],
    },
  },
  verify: {
    etherscan: {
      apiKey: POLYGON_MUMBAI_ETHERSCAN_API_KEY || "",
    },
  },
};

export default config;
