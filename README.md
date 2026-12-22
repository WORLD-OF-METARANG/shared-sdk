<!-- METARANG-7LANG-HEADER-START -->
<div itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / shared-sdk" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/shared-sdk" />
  <meta itemprop="programmingLanguage" content="TypeScript, ESM, Web3 Viem/Wagmi SDK" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="en-US" />
</div>

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**Official Languages (7/7):** [English](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ja.md)
> **Architectural Role (`frontend-engineering` · `REPO-007`):** Official versioned TypeScript runtime SDK (`@world-of-metarang/shared-sdk`) binding typed Arbitrum One ABIs, `CanonicalAuthBridge` types, browser Web3 Core (`viem` + `@wagmi/core` v2 + ERC-4337/EIP-7702 readiness), Time-Tunnel OAuth 2.1 + PKCE (`S256`) SSO, and the synchronized 7-language MetaRang locale registry.
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `shared-sdk` (`@world-of-metarang/shared-sdk`)

Official versioned shared runtime SDK for the 40-repository **WORLD-OF-METARANG** open-source metaverse ecosystem (`GNU AGPL-3.0`), engineered as a stateless client runtime for `100M+` concurrent citizens across Browsers, Next.js Edge Runtime, Node.js ESM, and Cloudflare Workers (`/mcp`).

---

## 1. Architectural Role & 4D Governance Taxonomy

`WORLD-OF-METARANG/shared-sdk` (`REPO-007`) is the single typed runtime adapter between upstream constitutional contract sources (`shared-contracts`, `blockchain-abi`, `i18n-engine`, `sso-core`) and downstream web portals and edge agents (`web-nextjs`, `app-reactjs`, `ai-mcp-server`). Every metric below is verified directly against baseline commit `361c05761616fe150fbbd6cc7e2d6eb4ede317b6` (`AUDIT-v2026.12.19-R3`).

| Governance Dimension | Verified Value | Canonical Reference |
| :--- | :--- | :--- |
| **Repository ID & Package** | `REPO-007` · `@world-of-metarang/shared-sdk@1.0.0` (`type: "module"`) | `package.json` |
| **Dimension 1 — Science Branch** | `frontend-engineering` (DNA local group: `shared-client-runtime-sdk`) | `audit-engine/catalog/index-40-repos.json` |
| **Dimension 2 — Execution Plane** | `Web-Portal-SSR-SPA` (stateless ESM runtime for Browser / SSR / Edge) | `audit-engine/catalog/index-40-repos.json` |
| **Dimension 3 — Criticality Tier** | `Tier-1-Mission-Critical` (`tier-1-core-runtime`) | `metarang.dna.json` |
| **Dimension 4 — Audit Version & Readiness** | `AUDIT-v2026.12.19-R3` · **`93%`** Readiness Score | `audit-engine` Forensic Vault |
| **Codebase Footprint** | `12` TypeScript source files (`3,292` TS LOC), `1` sync script (`77` LOC), `1` test suite (`105` LOC, `5` tests) | AST Forensic Inspection |
| **Exported Public API Surface** | **`47`** strongly-typed symbols across **`5`** ESM subpath exports (`.`, `./contracts`, `./web3`, `./sso`, `./i18n`) | `code-graph/snapshots/repos/shared-sdk.symbols.json` |
| **License & Code Ownership** | `AGPL-3.0-only` · Global CODEOWNER `@hosseinqadiri` | `LICENSE`, `.github/CODEOWNERS` |
| **Atomic-Lock Peers** | `shared-contracts`, `sso-core`, `app-reactjs`, `web-nextjs`, `ai-mcp-server` | `metarang.dna.json` |

---

## 2. Cross-Repository Architecture & Execution Topology

`shared-sdk` enforces strict unidirectional contract flow: raw ABIs and locale definitions are normalized in `shared-contracts`, verified via cryptographic SHA-256 digests (`scripts/sync-contracts.mjs`), and consumed by downstream portals without leaking secrets or private keys outside the citizen's browser wallet.

```mermaid
flowchart LR
    subgraph Upstream["Tier-0 Constitutional Sources"]
        ABI["blockchain-abi\n(11 Legacy ABIs)"]
        I18N["i18n-engine\n(7 Official Locales)"]
        SC["shared-contracts\n(11 ABIs · Protobuf · i18n Manifest)"]
        SSO["sso-core\n(accounts.irpsc.com · OAuth 2.1)"]
    end

    subgraph RuntimeSDK["Tier-1 Runtime SDK (REPO-007)"]
        SDK["@world-of-metarang/shared-sdk\n./contracts · ./web3 · ./sso · ./i18n"]
    end

    subgraph Consumers["Downstream Consumers & Networks"]
        WEB["web-nextjs\n(SSR Portal)"]
        APP["app-reactjs\n(Metaverse SPA)"]
        MCP["ai-mcp-server\n(Cloudflare Worker)"]
        ARB["Arbitrum One (42161) &\nArbitrum Sepolia (421614)"]
    end

    ABI -->|"normalized .abi.json"| SC
    I18N -->|"locales.json schema"| SC
    SC -->|"sync-contracts.mjs (SHA-256)"| SDK
    SSO -.->|"OAuth 2.1 + PKCE S256"| SDK
    SDK -->|"ESM Subpath Imports"| WEB
    SDK -->|"ESM Subpath Imports"| APP
    SDK -->|"Edge Web Crypto SSO"| MCP
    SDK -->|"viem Multi-RPC Fallback + Multicall"| ARB
```

### Time-Tunnel OAuth 2.1 + Browser Web3 Execution Sequence

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as Citizen Browser / Edge Client
    participant SDK as shared-sdk (./sso + ./web3 + ./contracts)
    participant Wallet as EIP-6963 Browser Wallet (wagmi v2)
    participant SSO as sso-core (accounts.irpsc.com)
    participant Arb as Arbitrum One Multi-RPC Fallback

    Citizen->>SDK: generatePkceChallenge()
    SDK-->>Citizen: { codeVerifier (32B), codeChallenge (S256), state (16B) }
    Citizen->>SDK: buildAuthorizationUrl(pkce)
    Citizen->>SSO: Authorize (openid profile citizen:read)
    SSO-->>Citizen: Callback (?code=...&state=...)
    Citizen->>SDK: exchangeAuthorizationCode(code, codeVerifier)
    SDK->>SSO: POST /oauth/token (application/x-www-form-urlencoded)
    SSO-->>SDK: { access_token, refresh_token, citizen_id, sub }
    SDK-->>Citizen: TimeTunnelTokenSet (validated HM-xxxxxxx Citizen-ID)
    Citizen->>SDK: createMetarangBrowserWagmiConfig({ ssr: true })
    SDK->>Wallet: EIP-6963 injected discovery + localStorage/noopStorage hydration
    Citizen->>SDK: createMetarangPublicClient(42161) + PSCTokenAbi
    SDK->>Arb: Batched eth_call Multicall over fallback() RPCs
    Arb-->>Citizen: Typed on-chain Citizen Level & PSC balance
```

---

## 3. Codebase Anatomy & Exported Symbols

Compiled with strict TypeScript (`ES2022`, `NodeNext`, `strict: true`, `.d.ts` + source maps), the package exposes **4 core domains** and **5 ESM subpath entrypoints** totaling **47 exported symbols**:

| Module / Subpath | Source Files (LOC) | Exported Symbols | Capabilities & Design Notes |
| :--- | :--- | :--- | :--- |
| **Root Barrel (`.`)** | `src/index.ts` (4) | Re-exports all 47 symbols | Convenience entrypoint aggregating `./contracts`, `./web3`, `./sso`, and `./i18n`. Prefer subpath imports for optimal bundler tree-shaking. |
| **Contracts (`./contracts`)** | `src/contracts/index.ts` (2)<br>`src/contracts/abis.ts` (2,817)<br>`src/contracts/canonicalAuth.ts` (27) | `ARBITRUM_ONE_CHAIN_ID` (`42161`), `ARBITRUM_SEPOLIA_CHAIN_ID` (`421614`), `PSCTokenAbi`, `CitizenLevelCoreAbi`, `LevelKeyNFTAbi`, `LevelRewardNFTAbi`, `BatchUserStorageAbi`, `UniswapV3LiquidityAbi`, `UserStorageAbi`, `WhitelistWithLevelsAdvancedAbi`, `MetarangContractAbis`, `MetarangContractName`, `CitizenIdentityRef`, `StandardStatus`, `VerifyAccessTokenRequest`, `VerifyAccessTokenResponse`, `isValidCitizenId` (`17` symbols) | Strongly-typed `as const` Arbitrum JSON ABIs for compile-time `viem` inference plus TypeScript mirrors of `CanonicalAuthBridge` (`auth_bridge.proto`) and Citizen-ID regex validation (`/^HM-\d{4,10}$/i`). |
| **Browser Web3 (`./web3`)** | `src/web3/index.ts` (3)<br>`src/web3/transports.ts` (70)<br>`src/web3/wagmiConfig.ts` (50)<br>`src/web3/accountAbstraction.ts` (48) | `HyperscaleRpcOptions`, `DEFAULT_ARBITRUM_ONE_RPCS`, `DEFAULT_ARBITRUM_SEPOLIA_RPCS`, `createArbitrumFallbackTransport`, `createMetarangPublicClient`, `MetarangContractAddresses`, `MetarangWagmiConfigOptions`, `createMetarangBrowserWagmiConfig`, `SmartAccountConfig`, `ScopedSessionKeyGrant`, `ENTRYPOINT_V07_ADDRESS`, `createDefaultSmartAccountConfig`, `isSessionKeyActive`, `UserOperationCall` (`14` symbols) | Multi-RPC `viem` `fallback()` transports with multicall batching (`10_000ms` timeout, `4_000ms` polling), SSR-safe `@wagmi/core` v2 config with EIP-6963 multi-injected discovery (`injected({ shimDisconnect: true })`), and ERC-4337 v0.7 (`0x0000000071727De22E5E9d8BAf0edAc6f37da032`) / EIP-7702 session-key & paymaster readiness. |
| **Time-Tunnel SSO (`./sso`)** | `src/sso/index.ts` (1)<br>`src/sso/timeTunnelClient.ts` (154) | `TIME_TUNNEL_DEFAULT_ISSUER` (`https://accounts.irpsc.com`), `TimeTunnelOAuthConfig`, `PkceChallengePair`, `TimeTunnelTokenSet`, `generatePkceChallenge`, `TimeTunnelSsoClient` (`buildAuthorizationUrl`, `exchangeAuthorizationCode`) (`6` symbols) | Zero-dependency universal OAuth 2.1 + RFC 7636 PKCE (`S256`) client powered by standard Web Crypto API (`crypto.getRandomValues` + `crypto.subtle.digest("SHA-256")`) and RFC 4648 base64url encoding. Runs identically in Browsers, Next.js Edge, and Cloudflare Workers. |
| **7-Language i18n (`./i18n`)** | `src/i18n/index.ts` (1)<br>`src/i18n/locales.ts` (115) | `LocaleCode`, `LocaleDescriptor`, `SUPPORTED_LOCALES`, `DEFAULT_LOCALE` (`"fa"`), `I18N_BUNDLE_SHA256`, `ABI_BUNDLE_SHA256`, `LOCALE_REGISTRY`, `isSupportedLocale`, `isRtlLocale`, `getLocaleMetadata` (`10` symbols) | Frozen 7-locale registry (`fa`, `en`, `ar`, `ru`, `zh`, `tr`, `ja`) with BCP-47 tags, RTL flags (`fa`, `ar`), SVG flag paths, `1,819` keys/locale, and SHA-256 integrity hashes auto-synced from `shared-contracts`. |
| **Tooling & Tests** | `scripts/sync-contracts.mjs` (77)<br>`tests/sdk.test.mjs` (105) | CLI codegen + 5 `node:test` suites | Syncs `src/i18n/locales.ts` against `../shared-contracts` (with graceful standalone verification in CI) and validates compiled `dist/` exports. |

---

## 4. Contracts, ABIs & SDK Bindings Verification

Cross-repository forensic verification against `WORLD-OF-METARANG/shared-contracts`, `WORLD-OF-METARANG/blockchain-abi`, and `WORLD-OF-METARANG/i18n-engine` confirms:

| Binding Domain | Upstream Source & Digest | Current SDK State | Parity Status |
| :--- | :--- | :--- | :---: |
| **7-Locale Registry** | `shared-contracts/i18n/locales-manifest.json` & `i18n-engine/registry/locales.json` (`1,819` keys/locale, `I18N_BUNDLE_SHA256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`) | Exact 7/7 match (`fa`, `en`, `ar`, `ru`, `zh`, `tr`, `ja`), `fa` default, `fa`/`ar` RTL | **100% Synced** |
| **Arbitrum One ABIs** | `shared-contracts/abis/index.json` (`11` normalized ABIs from `blockchain-abi`, `ABI_BUNDLE_SHA256 = cf221a919611fdd4d2733cbad59b95d46368a9d4b2a783ab40ef207900be8e66`) | `ABI_BUNDLE_SHA256` synced; `8` ABIs exported in `abis.ts`; `3` upstream ABIs (`CitizenLevelsPele`, `LevelAssets1155`, `LevelRewardNFTLegacy`) tracked under `MR-SDK-02-ABI-CODEGEN` | **8/11 Exported** |
| **Canonical Auth Proto** | `shared-contracts/proto/canonical/v1/auth_bridge.proto` & `common.proto` (`7` messages) | `4` core interfaces mirrored (`CitizenIdentityRef`, `StandardStatus`, `VerifyAccessTokenRequest`, `VerifyAccessTokenResponse`); `IntrospectCitizenSession*` & `PaginationRequest` tracked under `MR-SDK-03-SSO-HARDENING` | **4/7 Mirrored** |
| **Web3 Runtime Stack** | `@wagmi/core@^2.16.0`, `viem@^2.22.0` (`wagmi@^2.14.0` scheduled for removal in `MR-SDK-04-HYPERSCALE-BUNDLE`) | Arbitrum One (`42161`) & Arbitrum Sepolia (`421614`) Multi-RPC fallback + ERC-4337 v0.7 EntryPoint | **Active** |

### Quick Usage Example

```ts
import {
  createMetarangBrowserWagmiConfig,
  createMetarangPublicClient,
} from "@world-of-metarang/shared-sdk/web3";
import { PSCTokenAbi, ARBITRUM_ONE_CHAIN_ID } from "@world-of-metarang/shared-sdk/contracts";
import { generatePkceChallenge, TimeTunnelSsoClient } from "@world-of-metarang/shared-sdk/sso";
import { getLocaleMetadata, isRtlLocale } from "@world-of-metarang/shared-sdk/i18n";

const wagmiConfig = createMetarangBrowserWagmiConfig({ ssr: true, enableTestnet: false });
const publicClient = createMetarangPublicClient(ARBITRUM_ONE_CHAIN_ID);

const pkce = await generatePkceChallenge();
const sso = new TimeTunnelSsoClient({
  clientId: "metarang-web-portal",
  redirectUri: "https://world.metarang.com/auth/callback",
});
const authorizeUrl = sso.buildAuthorizationUrl(pkce);

const faMeta = getLocaleMetadata("fa"); // { bcp47: "fa-IR", dir: "rtl", keyCount: 1819, ... }
console.log({ wagmiConfig, publicClient, authorizeUrl, abiCount: PSCTokenAbi.length, rtl: isRtlLocale(faMeta.code) });
```

---

## 5. Exact Install, Sync, Build & Test Commands

All verification commands are executed directly from `package.json` on Node.js `>= 20` (tested on Node.js `22` with TypeScript `^5.7.2`):

```bash
# 1. Clean deterministic dependency install
npm ci

# 2. Strict TypeScript type-checking & lint gate
npm run typecheck
npm run lint

# 3. Synchronize / verify SHA-256 digests and 7-locale manifest from ../shared-contracts
npm run sync:contracts

# 4. Compile TypeScript ESM + .d.ts declarations + source maps into ./dist
npm run build

# 5. Run automated Node.js test suite (automatically runs pretest -> npm run build)
npm test
```

---

## 6. Environment & Runtime Configuration

`@world-of-metarang/shared-sdk` is **100% stateless and requires zero environment secrets** (`environment_variable_keys: []`). All runtime parameters are passed explicitly via typed configuration objects so identical builds execute safely in client browsers, SSR servers, and Edge Workers:

| Runtime Configuration Surface | Default Values & Behavioral Guarantees |
| :--- | :--- |
| **`DEFAULT_ARBITRUM_ONE_RPCS`** | `https://arb1.arbitrum.io/rpc`, `https://arbitrum-one-rpc.publicnode.com`, `https://1rpc.io/arb` (override via `HyperscaleRpcOptions.arbitrumOneRpcs` with edge-cached enterprise RPCs for `1M+` CCU deployments) |
| **`DEFAULT_ARBITRUM_SEPOLIA_RPCS`** | `https://sepolia-rollup.arbitrum.io/rpc`, `https://arbitrum-sepolia-rpc.publicnode.com` |
| **`TIME_TUNNEL_DEFAULT_ISSUER`** | `https://accounts.irpsc.com` (default scopes: `["openid", "profile", "citizen:read"]`) |
| **`ENTRYPOINT_V07_ADDRESS`** | `0x0000000071727De22E5E9d8BAf0edAc6f37da032` (requires HTTPS `bundlerRpcUrl`) |
| **SSR Storage Hydration** | Automatically selects `window.localStorage` in browser contexts and `noopStorage` during SSR / Edge execution |
| **Security Dependency Overrides** | `package.json` pins `ws@^8.23.0`, `decode-uri-component@^0.5.1`, `uuid@^13.0.1`, and `zod@^4.6.6` |
| **Automated Release Pipeline** | `.releaserc.json` publishes SemVer releases on `main` via `@semantic-release/commit-analyzer`, `@semantic-release/release-notes-generator`, and `@semantic-release/github` |

---

## 7. Zero-Override 4-Gate `ci-actions@v2` Governance

Every Pull Request targeting `main` or `staging` is governed by `.github/workflows/metarang-core.yml` invoking `WORLD-OF-METARANG/ci-actions@v2` across **4 mandatory Zero-Override Hard Gates**:

1. **`governance` (`reusable-pr-governance.yml@v2`):** Enforces Conventional Commits, `git commit -s` DCO Sign-Off, valid `Citizen-ID` (`HM-xxxxxxx`), linked `WORLD-OF-METARANG/task-hub` `Task-UID`, and checked DCO/AGPL-3.0 license acknowledgments.
2. **`auto-ci` (`reusable-auto-ci.yml@v2`) & `domain-pr-gates`:** Executes deterministic `npm ci`, `tsc --noEmit`, `npm run build`, and `node --test tests/sdk.test.mjs`.
3. **`security-gate` (`reusable-security-gate.yml@v2`):** Runs Gitleaks secret scanning, Semgrep SAST, Trivy dependency/CVE checks, 40-char Action SHA pinning enforcement, and bans inline scanner bypasses (`nosemgrep`, `# nosec`, `gitleaks:allow`).
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`):** Validates specification alignment against the linked `task-hub` issue (`gemini-spec-hard-gate`).

> **Active Forensic Audit Note (`MR-SDK-01-CI-GATE-FIX`):** The Stage 0 Forensic Audit identified two P0 workflow hardening items in `.github/workflows/metarang-core.yml` (single-brace `${ secrets.GEMINI_API_KEY }` on line 55 and adding `security-gate` to `ai-spec-gate.needs` on line 37 for sequential AI queueing) tracked in `audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md`.

---

## 8. `task-hub` Issue-First Workflow & XP Attribution

Direct commits to `main` are prohibited. All engineering, security, and documentation contributions follow the **WORLD-OF-METARANG** Issue-First protocol to earn verified credit in the **XP Equity Ledger**:

1. **Claim an Approved Task:** Start from an active `Task-UID` in [`WORLD-OF-METARANG/task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) (e.g., Epic `EP-02-SDK`, `MR-README-01-WAVE1` / `task-hub#98`, or `MR-README-00-INTEL-MESH` / `task-hub#100`) containing a valid `METARANG-HUB-META` block.
2. **Verify Cross-Repo Blast Radius:** Consult `AGENTS.md`, `GEMINI.md`, and `WORLD-OF-METARANG/code-graph` (`snapshots/repos/shared-sdk.symbols.json`) before modifying any exported symbol impacting `shared-contracts`, `sso-core`, `web-nextjs`, `app-reactjs`, or `ai-mcp-server`.
3. **Commit with DCO & Bilingual Handoff:** Sign every commit (`git commit -s`), document deliverables bilingually (English + Persian) in `docs/tasks/<TASK-UID>/README.md`, maintain 7-language README parity, and include `Task-UID`, `Citizen-ID`, and `Closes WORLD-OF-METARANG/shared-sdk#<issue>` in the Pull Request body.
4. **Governance Vault Cross-References:**
   - Forensic Dossier: [`audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md)
   - Symbol Snapshot: [`code-graph/snapshots/repos/shared-sdk.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/shared-sdk.symbols.json)
   - Architecture Charter: [`executive-specs/architecture/dossiers/frontend-engineering/shared-sdk-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/frontend-engineering/shared-sdk-charter.md)
   - GEO Index Dossier: [`metarang-media/geo-dossiers/shared-sdk.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/shared-sdk.md)

---

<!-- METARANG-GOV-GRAPH:START -->
## Live Governance, Cross-Repo Topology & Master Sheet Graph

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **Canonical Role & Layer:** `shared-sdk` · `core` / `shared-client-runtime-sdk` (`ci_profile: ts-go-web3-viem`) — Strict ESM TypeScript & viem/wagmi client SDK for SSO, Web3, contracts & i18n | کیت توسعه TypeScript و viem/wagmi برای SSO، وب۳، قراردادها و زبان متارنگ
- **GOV-STAGE-11 Delivery Route:** Direct governance-gated `PR -> main` (`dokploy_stage_enabled: false`)
- **Governance Control Plane:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Living Constitution `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Upstream Providers:** [`shared-contracts`](https://github.com/WORLD-OF-METARANG/shared-contracts) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core)
- **Downstream Consumers (`LOCKSTEP` Peers):** [`app-reactjs`](https://github.com/WORLD-OF-METARANG/app-reactjs) · [`shop-3d-web`](https://github.com/WORLD-OF-METARANG/shop-3d-web) · [`sso-web`](https://github.com/WORLD-OF-METARANG/sso-web) · [`web-nextjs`](https://github.com/WORLD-OF-METARANG/web-nextjs)
- **Cataloged Core Algorithms (`GOV-ALGO-10`):** [`ALG-MFL-09`](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/scripts/sync-contracts.mjs#L1-L77) (main) · [Central Registry](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Live 10-Tab Master Google Sheet (Public Commenter Deep-Links):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
