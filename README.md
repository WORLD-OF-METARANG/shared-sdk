# WORLD-OF-METARANG / `shared-sdk` (`@world-of-metarang/shared-sdk`)

Official versioned shared runtime SDK for the 39-repository **WORLD-OF-METARANG** ecosystem (`GNU AGPL-3.0`), engineered for `100M+` concurrent users.

## Modules
1. **`@world-of-metarang/shared-sdk/contracts`:** Strongly-typed `as const` Arbitrum ABIs (`PSCToken`, `CitizenLevelCore`, `LevelKeyNFT`, `BatchUserStorage`, `UniswapV3Liquidity`, etc.) and `CanonicalAuthBridge` types synchronized from `WORLD-OF-METARANG/shared-contracts`.
2. **`@world-of-metarang/shared-sdk/web3`:** Browser-native Wallet Core built on **`viem` + `wagmi` v2** targeting Arbitrum (`42161`) with **Multi-RPC Fallback** (`fallback()`), multicall batching, SSR hydration for `web-nextjs` / `app-reactjs`, and **Account Abstraction (`ERC-4337` / `EIP-7702`)** session-key & paymaster readiness.
3. **`@world-of-metarang/shared-sdk/sso`:** Universal **OAuth 2.1 + PKCE (`S256`)** client for MetaRang Time-Tunnel (`https://accounts.irpsc.com`) powered by Web Crypto API (runs in Browsers, Next.js Edge, and Cloudflare Workers MCP).
