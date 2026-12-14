import { createPublicClient, fallback, http, type Address, type PublicClient, type Transport } from "viem";
import { arbitrum, arbitrumSepolia } from "viem/chains";

export interface HyperscaleRpcOptions {
  /** Ordered primary & edge-cached Arbitrum One RPC endpoints for 100M+ user scale */
  arbitrumOneRpcs?: string[];
  arbitrumSepoliaRpcs?: string[];
  retryCount?: number;
  pollingIntervalMs?: number;
  batchMulticall?: boolean;
}

export const DEFAULT_ARBITRUM_ONE_RPCS = [
  "https://arb1.arbitrum.io/rpc",
  "https://arbitrum-one-rpc.publicnode.com",
  "https://1rpc.io/arb"
] as const;

export const DEFAULT_ARBITRUM_SEPOLIA_RPCS = [
  "https://sepolia-rollup.arbitrum.io/rpc",
  "https://arbitrum-sepolia-rpc.publicnode.com"
] as const;

/**
 * Builds a resilient Multi-RPC Fallback transport using viem so browser clients
 * automatically fail over across edge/public RPC nodes without single-endpoint throttling.
 */
export function createArbitrumFallbackTransport(
  chainId: 42161 | 421614 = 42161,
  options: HyperscaleRpcOptions = {}
): Transport {
  const urls =
    chainId === 42161
      ? (options.arbitrumOneRpcs?.length ? options.arbitrumOneRpcs : [...DEFAULT_ARBITRUM_ONE_RPCS])
      : (options.arbitrumSepoliaRpcs?.length ? options.arbitrumSepoliaRpcs : [...DEFAULT_ARBITRUM_SEPOLIA_RPCS]);

  const retryCount = options.retryCount ?? 2;
  return fallback(
    urls.map((url) =>
      http(url, {
        batch: options.batchMulticall ?? true,
        retryCount,
        timeout: 10_000
      })
    ),
    { rank: false, retryCount }
  );
}

export function createMetarangPublicClient(
  chainId: 42161 | 421614 = 42161,
  options: HyperscaleRpcOptions = {}
): PublicClient {
  const chain = chainId === 42161 ? arbitrum : arbitrumSepolia;
  return createPublicClient({
    chain,
    transport: createArbitrumFallbackTransport(chainId, options),
    batch: {
      multicall: options.batchMulticall ?? true
    },
    pollingInterval: options.pollingIntervalMs ?? 4_000
  });
}

export interface MetarangContractAddresses {
  PSCToken?: Address;
  CitizenLevelCore?: Address;
  LevelKeyNFT?: Address;
  BatchUserStorage?: Address;
}
