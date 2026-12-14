import type { Address, Hex } from "viem";

/**
 * ERC-4337 & EIP-7702 Account Abstraction Readiness Descriptor for MetaRang Smart Accounts.
 * Allows seamless future upgrade to sponsored gas (Paymaster) & scoped 3D session keys
 * without breaking wagmi/viem consumer hooks in app-reactjs or web-nextjs.
 */
export interface SmartAccountConfig {
  entryPointAddress: Address;
  bundlerRpcUrl: string;
  paymasterRpcUrl?: string;
  enableEip7702Delegation?: boolean;
}

export interface ScopedSessionKeyGrant {
  sessionPublicKey: Address;
  allowedContracts: Address[];
  expiresAtUnix: number;
  maxGasSpendWei: bigint;
  citizenId: string;
}

export const ENTRYPOINT_V07_ADDRESS: Address = "0x0000000071727De22E5E9d8BAf0edAc6f37da032";

export function createDefaultSmartAccountConfig(
  bundlerRpcUrl: string,
  paymasterRpcUrl?: string
): SmartAccountConfig {
  if (!bundlerRpcUrl.startsWith("https://")) {
    throw new Error("SmartAccount bundlerRpcUrl must use HTTPS");
  }
  return {
    entryPointAddress: ENTRYPOINT_V07_ADDRESS,
    bundlerRpcUrl,
    paymasterRpcUrl,
    enableEip7702Delegation: true
  };
}

export function isSessionKeyActive(grant: ScopedSessionKeyGrant, nowUnix = Math.floor(Date.now() / 1000)): boolean {
  return grant.expiresAtUnix > nowUnix && grant.allowedContracts.length > 0 && grant.maxGasSpendWei >= 0n;
}

export interface UserOperationCall {
  to: Address;
  data: Hex;
  value?: bigint;
}
