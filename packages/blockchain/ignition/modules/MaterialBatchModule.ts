import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

// Deploys MaterialBatchRegistry with the deployer as initial admin
const MaterialBatchModule = buildModule("MaterialBatchModule", (m) => {
  const deployer = m.getAccount(0);

  const registry = m.contract("MaterialBatchRegistry", [deployer]);

  return { registry };
});

export default MaterialBatchModule;
