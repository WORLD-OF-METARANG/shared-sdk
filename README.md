<!-- METARANG-7LANG-HEADER-START -->
<div itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / shared-sdk" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/shared-sdk" />
  <meta itemprop="programmingLanguage" content="TypeScript, Go, Web3 Viem SDK" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="en-US" />
</div>

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**Official Languages (7/7):** [English](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ja.md)
> **Architectural Role (`Task, Algorithms & Code Graph`):** Typed multi-language client SDK binding REST/gRPC contracts, Arbitrum One ABIs, and localization helpers.
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `shared-sdk` (`@world-of-metarang/shared-sdk`)

Official versioned shared runtime SDK for the 39-repository **WORLD-OF-METARANG** ecosystem (`GNU AGPL-3.0`), engineered for `100M+` concurrent users.

## Modules
1. **`@world-of-metarang/shared-sdk/contracts`:** Strongly-typed `as const` Arbitrum ABIs (`PSCToken`, `CitizenLevelCore`, `LevelKeyNFT`, `BatchUserStorage`, `UniswapV3Liquidity`, etc.) and `CanonicalAuthBridge` types synchronized from `WORLD-OF-METARANG/shared-contracts`.
2. **`@world-of-metarang/shared-sdk/web3`:** Browser-native Wallet Core built on **`viem` + `wagmi` v2** targeting Arbitrum (`42161`) with **Multi-RPC Fallback** (`fallback()`), multicall batching, SSR hydration for `web-nextjs` / `app-reactjs`, and **Account Abstraction (`ERC-4337` / `EIP-7702`)** session-key & paymaster readiness.
3. **`@world-of-metarang/shared-sdk/sso`:** Universal **OAuth 2.1 + PKCE (`S256`)** client for MetaRang Time-Tunnel (`https://accounts.irpsc.com`) powered by Web Crypto API (runs in Browsers, Next.js Edge, and Cloudflare Workers MCP).
