import { createConfig, createStorage, noopStorage, injected, type Config } from "@wagmi/core";
import { arbitrum, arbitrumSepolia } from "viem/chains";
import { createArbitrumFallbackTransport, type HyperscaleRpcOptions } from "./transports.js";

export interface MetarangWagmiConfigOptions extends HyperscaleRpcOptions {
  /** Enable SSR-safe hydration for web-nextjs & edge rendering */
  ssr?: boolean;
  /** Include Arbitrum Sepolia alongside Arbitrum One */
  enableTestnet?: boolean;
  /** Discover EIP-6963 multi-injected browser wallets automatically */
  multiInjectedProviderDiscovery?: boolean;
}

/**
 * Canonical Browser Web3 Wallet Configuration built on wagmi v2 + viem Multi-RPC Fallback.
 * Keeps private keys & transaction signing 100% inside the citizen's browser wallet.
 */
export function createMetarangBrowserWagmiConfig(
  options: MetarangWagmiConfigOptions = {}
): Config {
  const ssr = options.ssr ?? true;
  const storage = createStorage({
    storage: typeof window !== "undefined" && window.localStorage ? window.localStorage : noopStorage
  });

  if (options.enableTestnet) {
    return createConfig({
      chains: [arbitrum, arbitrumSepolia],
      connectors: [injected({ shimDisconnect: true })],
      multiInjectedProviderDiscovery: options.multiInjectedProviderDiscovery ?? true,
      ssr,
      storage,
      transports: {
        [arbitrum.id]: createArbitrumFallbackTransport(42161, options),
        [arbitrumSepolia.id]: createArbitrumFallbackTransport(421614, options)
      }
    });
  }

  return createConfig({
    chains: [arbitrum],
    connectors: [injected({ shimDisconnect: true })],
    multiInjectedProviderDiscovery: options.multiInjectedProviderDiscovery ?? true,
    ssr,
    storage,
    transports: {
      [arbitrum.id]: createArbitrumFallbackTransport(42161, options)
    }
  });
}
