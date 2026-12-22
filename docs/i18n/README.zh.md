<!-- METARANG-7LANG-HEADER-START -->
<div dir="ltr" lang="zh-CN" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / shared-sdk" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/shared-sdk" />
  <meta itemprop="programmingLanguage" content="TypeScript, ESM, Web3 Viem/Wagmi SDK" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="zh-CN" />
</div>

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**官方语言 (7/7):** [English](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ja.md)
> **架构定位 (`frontend-engineering` · `REPO-007`):** **Metarang 国际开源元宇宙**官方版本化 TypeScript 运行时 SDK（`@world-of-metarang/shared-sdk`），统一绑定强类型 Arbitrum One ABI、`CanonicalAuthBridge` 类型、浏览器 Web3 核心（`viem` + `@wagmi/core` v2 + `ERC-4337/EIP-7702` 就绪能力）、基于 `OAuth 2.1 + PKCE (S256)` 的**时间隧道统一身份认证 (Time-Tunnel SSO)** 以及同步的 7 语言官方地区注册表。
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `shared-sdk` (`@world-of-metarang/shared-sdk`)

面向 40 仓库规模 **Metarang 国际开源元宇宙**生态（`GNU AGPL-3.0`）的官方版本化共享运行时 SDK，作为完全无状态（`Stateless`）客户端运行时设计，支持在浏览器、`Next.js Edge Runtime`、`Node.js ESM` 与 `Cloudflare Workers (/mcp)` 中服务 `100M+` 并发公民。

---

## 1. 架构角色与四维治理分类（4D Taxonomy）

**`WORLD-OF-METARANG/shared-sdk`**（`REPO-007`）是连接上游宪章级契约源（`shared-contracts`、`blockchain-abi`、`i18n-engine`、`sso-core`）与下游 Web 门户及边缘智能体（`web-nextjs`、`app-reactjs`、`ai-mcp-server`）的唯一强类型运行时适配层。下表所有指标均基于基线提交 `361c05761616fe150fbbd6cc7e2d6eb4ede317b6`（`AUDIT-v2026.12.19-R3`）直接核验。

| 治理维度 | 实证核验值 | 权威出处 |
| :--- | :--- | :--- |
| **仓库标识与包名** | `REPO-007` · `@world-of-metarang/shared-sdk@1.0.0`（`type: "module"`） | `package.json` |
| **维度 1 — 科学分支** | `frontend-engineering`（DNA 本地分组：`shared-client-runtime-sdk`） | `audit-engine/catalog/index-40-repos.json` |
| **维度 2 — 执行平面** | `Web-Portal-SSR-SPA`（面向浏览器 / SSR / Edge 的无状态 ESM 运行时） | `audit-engine/catalog/index-40-repos.json` |
| **维度 3 — 关键性等级** | `Tier-1-Mission-Critical`（`tier-1-core-runtime`） | `metarang.dna.json` |
| **维度 4 — 审计版本与就绪度** | `AUDIT-v2026.12.19-R3` · 就绪评分 **`93%`** | `audit-engine` 取证库 |
| **代码库规模** | `12` 个 TypeScript 源文件（`3,292` 行 TS）、`1` 个同步脚本（`77` 行）、`1` 个测试套件（`105` 行，`5` 项测试） | AST 源码深度审计 |
| **对外公共 API 导出面** | 通过 **`5`** 个 ESM 子路径入口（`.`、`./contracts`、`./web3`、`./sso`、`./i18n`）导出 **`47`** 个强类型符号 | `code-graph/snapshots/repos/shared-sdk.symbols.json` |
| **开源许可与代码所有权** | `AGPL-3.0-only` · 全局 CODEOWNER `@hosseinqadiri` | `LICENSE`、`.github/CODEOWNERS` |
| **原子锁关联节点（`Atomic-Lock Peers`）** | `shared-contracts`、`sso-core`、`app-reactjs`、`web-nextjs`、`ai-mcp-server` | `metarang.dna.json` |

---

## 2. 跨仓库架构与执行拓扑

`shared-sdk` 强制执行单向契约流转：原始 ABI 与多语言定义先在 `shared-contracts` 中标准化，经由 `scripts/sync-contracts.mjs` 通过 SHA-256 密码学摘要校验后进入本 SDK，并由下游门户消费，全程确保密钥与私钥绝不离开公民的浏览器钱包。

```mermaid
flowchart LR
    subgraph Upstream["Tier-0 宪章级契约源"]
        ABI["blockchain-abi\n(11 Legacy ABIs)"]
        I18N["i18n-engine\n(7 Official Locales)"]
        SC["shared-contracts\n(11 ABIs · Protobuf · i18n Manifest)"]
        SSO["sso-core\n(accounts.irpsc.com · OAuth 2.1)"]
    end

    subgraph RuntimeSDK["Tier-1 运行时 SDK (REPO-007)"]
        SDK["@world-of-metarang/shared-sdk\n./contracts · ./web3 · ./sso · ./i18n"]
    end

    subgraph Consumers["下游消费方与链上网络"]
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

### 时间隧道统一身份认证（`OAuth 2.1`）与浏览器 Web3 执行时序

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as 公民浏览器 / 边缘客户端
    participant SDK as shared-sdk (./sso + ./web3 + ./contracts)
    participant Wallet as EIP-6963 浏览器钱包 (wagmi v2)
    participant SSO as sso-core (accounts.irpsc.com)
    participant Arb as Arbitrum One 多 RPC 故障转移网络

    Citizen->>SDK: generatePkceChallenge()
    SDK-->>Citizen: { codeVerifier (32B), codeChallenge (S256), state (16B) }
    Citizen->>SDK: buildAuthorizationUrl(pkce)
    Citizen->>SSO: Authorize (openid profile citizen:read)
    SSO-->>Citizen: Callback (?code=...&state=...)
    Citizen->>SDK: exchangeAuthorizationCode(code, codeVerifier)
    SDK->>SSO: POST /oauth/token (application/x-www-form-urlencoded)
    SSO-->>SDK: { access_token, refresh_token, citizen_id, sub }
    SDK-->>Citizen: TimeTunnelTokenSet (已验证公民编号 HM-xxxxxxx)
    Citizen->>SDK: createMetarangBrowserWagmiConfig({ ssr: true })
    SDK->>Wallet: EIP-6963 钱包自动发现 + localStorage/noopStorage 同步
    Citizen->>SDK: createMetarangPublicClient(42161) + PSCTokenAbi
    SDK->>Arb: 基于 fallback() RPC 批量聚合 eth_call Multicall
    Arb-->>Citizen: 强类型链上公民等级与 PSC 代币余额
```

---

## 3. 代码库解剖与导出符号总表

本包采用严格 TypeScript 编译配置（`ES2022`、`NodeNext`、`strict: true`、输出 `.d.ts` 与源码映射），提供 **4 大核心域**与 **5 个 ESM 子路径入口**，合计 **47 个导出符号**：

| 模块 / 子路径 | 源码文件（行数） | 导出符号 | 能力与设计说明 |
| :--- | :--- | :--- | :--- |
| **根聚合入口（`.`）** | `src/index.ts` (4) | 重导出全部 47 个符号 | 汇聚 `./contracts`、`./web3`、`./sso` 与 `./i18n` 的便捷入口；在生产打包中建议优先按子路径导入以获得最佳 Tree-Shaking 效果。 |
| **链上与认证契约（`./contracts`）** | `src/contracts/index.ts` (2)<br>`src/contracts/abis.ts` (2,817)<br>`src/contracts/canonicalAuth.ts` (27) | `ARBITRUM_ONE_CHAIN_ID`（`42161`）、`ARBITRUM_SEPOLIA_CHAIN_ID`（`421614`）、`PSCTokenAbi`、`CitizenLevelCoreAbi`、`LevelKeyNFTAbi`、`LevelRewardNFTAbi`、`BatchUserStorageAbi`、`UniswapV3LiquidityAbi`、`UserStorageAbi`、`WhitelistWithLevelsAdvancedAbi`、`MetarangContractAbis`、`MetarangContractName`、`CitizenIdentityRef`、`StandardStatus`、`VerifyAccessTokenRequest`、`VerifyAccessTokenResponse`、`isValidCitizenId`（`17` 个符号） | 采用 `as const` 声明的强类型 Arbitrum JSON ABI，支持 `viem` 编译期类型推断；同时映射 `CanonicalAuthBridge`（`auth_bridge.proto`）并提供公民编号正则校验（`/^HM-\d{4,10}$/i`）。 |
| **浏览器 Web3 核心（`./web3`）** | `src/web3/index.ts` (3)<br>`src/web3/transports.ts` (70)<br>`src/web3/wagmiConfig.ts` (50)<br>`src/web3/accountAbstraction.ts` (48) | `HyperscaleRpcOptions`、`DEFAULT_ARBITRUM_ONE_RPCS`、`DEFAULT_ARBITRUM_SEPOLIA_RPCS`、`createArbitrumFallbackTransport`、`createMetarangPublicClient`、`MetarangContractAddresses`、`MetarangWagmiConfigOptions`、`createMetarangBrowserWagmiConfig`、`SmartAccountConfig`、`ScopedSessionKeyGrant`、`ENTRYPOINT_V07_ADDRESS`、`createDefaultSmartAccountConfig`、`isSessionKeyActive`、`UserOperationCall`（`14` 个符号） | 基于 `viem` 的多 RPC `fallback()` 传输层与 Multicall 批量聚合并行（`10_000ms` 超时、`4_000ms` 轮询），SSR 安全的 `@wagmi/core` v2 配置与 EIP-6963 多注入钱包发现（`injected({ shimDisconnect: true })`），以及 `ERC-4337 v0.7`（`0x0000000071727De22E5E9d8BAf0edAc6f37da032`）/ `EIP-7702` 会话密钥与 Paymaster 就绪封装。 |
| **时间隧道 SSO（`./sso`）** | `src/sso/index.ts` (1)<br>`src/sso/timeTunnelClient.ts` (154) | `TIME_TUNNEL_DEFAULT_ISSUER`（`https://accounts.irpsc.com`）、`TimeTunnelOAuthConfig`、`PkceChallengePair`、`TimeTunnelTokenSet`、`generatePkceChallenge`、`TimeTunnelSsoClient`（方法：`buildAuthorizationUrl`、`exchangeAuthorizationCode`）（`6` 个符号） | 零外部依赖的通用 OAuth 2.1 + RFC 7636 PKCE（`S256`）客户端，完全基于标准 Web Crypto API（`crypto.getRandomValues` + `crypto.subtle.digest("SHA-256")`）与 RFC 4648 base64url 编码，在浏览器、Next.js Edge 与 Cloudflare Workers 中表现完全一致。 |
| **7 语言国际化（`./i18n`）** | `src/i18n/index.ts` (1)<br>`src/i18n/locales.ts` (115) | `LocaleCode`、`LocaleDescriptor`、`SUPPORTED_LOCALES`、`DEFAULT_LOCALE`（`"fa"`）、`I18N_BUNDLE_SHA256`、`ABI_BUNDLE_SHA256`、`LOCALE_REGISTRY`、`isSupportedLocale`、`isRtlLocale`、`getLocaleMetadata`（`10` 个符号） | 冻结（`Object.freeze`）的 7 种官方语言注册表（`fa`、`en`、`ar`、`ru`、`zh`、`tr`、`ja`），含 BCP-47 标签、RTL 标志（`fa`、`ar`）、SVG 国旗路径、每语种 `1,819` 条词条及从 `shared-contracts` 自动同步的 SHA-256 完整性摘要。 |
| **工具与测试** | `scripts/sync-contracts.mjs` (77)<br>`tests/sdk.test.mjs` (105) | CLI 代码生成器 + 5 项 `node:test` 测试 | 从 `../shared-contracts` 同步 `src/i18n/locales.ts`（在独立 CI 检出中自动校验已提交产物），并验证编译后的 `dist/` 导出。 |

---

## 4. 契约、ABI 与 SDK 绑定核验

与 `WORLD-OF-METARANG/shared-contracts`、`WORLD-OF-METARANG/blockchain-abi` 及 `WORLD-OF-METARANG/i18n-engine` 的跨仓库核验结果如下：

| 绑定域 | 上游权威源与摘要 | 当前 SDK 状态 | 一致性状态 |
| :--- | :--- | :--- | :---: |
| **7 语言注册表** | `shared-contracts/i18n/locales-manifest.json` 与 `i18n-engine/registry/locales.json`（每语种 `1,819` 键，`I18N_BUNDLE_SHA256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`） | 7/7 精确匹配（`fa`、`en`、`ar`、`ru`、`zh`、`tr`、`ja`），默认 `fa`，`fa`/`ar` 为 RTL | **100% 同步** |
| **Arbitrum One ABI** | `shared-contracts/abis/index.json`（源自 `blockchain-abi` 的 `11` 份标准化 ABI，`ABI_BUNDLE_SHA256 = cf221a919611fdd4d2733cbad59b95d46368a9d4b2a783ab40ef207900be8e66`） | `ABI_BUNDLE_SHA256` 已同步；`abis.ts` 当前导出 `8` 份 ABI，其余 `3` 份（`CitizenLevelsPele`、`LevelAssets1155`、`LevelRewardNFTLegacy`）已在 `MR-SDK-02-ABI-CODEGEN` 跟踪 | **已导出 8/11** |
| **标准认证 Protobuf** | `shared-contracts/proto/canonical/v1/auth_bridge.proto` 与 `common.proto`（共 `7` 条消息） | 已映射 `4` 个核心接口（`CitizenIdentityRef`、`StandardStatus`、`VerifyAccessTokenRequest`、`VerifyAccessTokenResponse`）；`IntrospectCitizenSession*` 与 `PaginationRequest` 已在 `MR-SDK-03-SSO-HARDENING` 跟踪 | **已映射 4/7** |
| **Web3 运行时栈** | `@wagmi/core@^2.16.0`、`viem@^2.22.0`（未使用的 `wagmi@^2.14.0` 计划在 `MR-SDK-04-HYPERSCALE-BUNDLE` 移除） | 支持 Arbitrum One（`42161`）与 Arbitrum Sepolia（`421614`）多 RPC 故障转移及 ERC-4337 v0.7 EntryPoint | **运行中** |

### 快速使用示例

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

## 5. 精确安装、同步、构建与测试命令

所有验证命令均直接定义在 `package.json` 中，适用于 Node.js `>= 20`（已在 Node.js `22` 与 TypeScript `^5.7.2` 验证通过）：

```bash
# 1. 确定性清洁安装依赖
npm ci

# 2. 严格 TypeScript 类型检查与静态检查门禁
npm run typecheck
npm run lint

# 3. 从 ../shared-contracts 同步或校验 SHA-256 摘要与 7 语言清单
npm run sync:contracts

# 4. 将 TypeScript 编译为 ESM + .d.ts 类型声明 + Source Map 输出至 ./dist
npm run build

# 5. 运行 Node.js 自动化测试套件（会自动执行 pretest -> npm run build）
npm test
```

---

## 6. 环境与运行时配置

`@world-of-metarang/shared-sdk` **100% 无状态且不依赖任何敏感环境变量**（`environment_variable_keys: []`）。所有运行时参数均通过强类型配置对象显式传入，确保同一产物在浏览器、SSR 服务端和边缘 Worker 中安全执行：

| 运行时配置面 | 默认值与行为保障 |
| :--- | :--- |
| **`DEFAULT_ARBITRUM_ONE_RPCS`** | `https://arb1.arbitrum.io/rpc`、`https://arbitrum-one-rpc.publicnode.com`、`https://1rpc.io/arb`（百万级并发部署建议通过 `HyperscaleRpcOptions.arbitrumOneRpcs` 覆盖为边缘缓存企业 RPC） |
| **`DEFAULT_ARBITRUM_SEPOLIA_RPCS`** | `https://sepolia-rollup.arbitrum.io/rpc`、`https://arbitrum-sepolia-rpc.publicnode.com` |
| **`TIME_TUNNEL_DEFAULT_ISSUER`** | `https://accounts.irpsc.com`（默认作用域：`["openid", "profile", "citizen:read"]`） |
| **`ENTRYPOINT_V07_ADDRESS`** | `0x0000000071727De22E5E9d8BAf0edAc6f37da032`（`bundlerRpcUrl` 强制要求 HTTPS） |
| **SSR 存储水合** | 浏览器环境自动选用 `window.localStorage`，SSR 与 Edge 环境自动降级为 `noopStorage` |
| **安全依赖覆盖（`overrides`）** | `package.json` 锁定安全版本：`ws@^8.23.0`、`decode-uri-component@^0.5.1`、`uuid@^13.0.1`、`zod@^4.6.6` |
| **自动化发布流水线** | `.releaserc.json` 在 `main` 分支通过 `@semantic-release/commit-analyzer`、`@semantic-release/release-notes-generator` 与 `@semantic-release/github` 自动发布 SemVer 版本 |

---

## 7. `ci-actions@v2` 四重零妥协质量门禁

所有指向 `main` 或 `staging` 的 Pull Request 均由 `.github/workflows/metarang-core.yml` 调用 `WORLD-OF-METARANG/ci-actions@v2` 执行 **4 重强制零妥协门禁**：

1. **`governance`（`reusable-pr-governance.yml@v2`）：** 强制验证 `Conventional Commits`、`git commit -s` DCO 签署、有效 `Citizen-ID`（`HM-xxxxxxx`）、关联的 `WORLD-OF-METARANG/task-hub` `Task-UID` 以及 DCO / `AGPL-3.0` 许可确认。
2. **`auto-ci`（`reusable-auto-ci.yml@v2`）与 `domain-pr-gates`：** 执行 `npm ci`、`tsc --noEmit`、`npm run build` 及 `node --test tests/sdk.test.mjs`。
3. **`security-gate`（`reusable-security-gate.yml@v2`）：** 执行 `Gitleaks` 密钥扫描、`Semgrep SAST`、`Trivy` 依赖漏洞检测、40 位 Action Commit SHA 锁定，并严禁任何行内豁免注释（`nosemgrep`、`# nosec`、`gitleaks:allow`）。
4. **`ai-spec-gate`（`reusable-ai-spec-gate.yml@v2`）：** 通过 `gemini-spec-hard-gate` 校验代码变更与关联 `task-hub` 规格的一致性。

> **现行取证审计提示（`MR-SDK-01-CI-GATE-FIX`）：** 阶段 0 取证审计发现 `.github/workflows/metarang-core.yml` 存在两项 P0 工作流加固项（第 55 行单花括号 `${ secrets.GEMINI_API_KEY }` 及第 37 行 `ai-spec-gate.needs` 缺少 `security-gate` 以实现顺序 AI 队列），已记录于 `audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md`。

---

## 8. `task-hub` 议题优先流程与 XP 贡献归因

严禁直接向 `main` 提交代码。所有工程、安全与文档贡献均遵循 Issue-First 协议，以便在 **XP 贡献积分账本与国际工程履历**中记录经验证的贡献：

1. **认领已批准任务：** 从 [`WORLD-OF-METARANG/task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) 中包含有效 `METARANG-HUB-META` 块的活跃 `Task-UID` 启动（如史诗 `EP-02-SDK`、`MR-README-01-WAVE1` / `task-hub#98` 或 `MR-README-00-INTEL-MESH` / `task-hub#100`）。
2. **核查跨仓库爆炸半径：** 在修改任何导出符号前，查阅 `AGENTS.md`、`GEMINI.md` 及 `WORLD-OF-METARANG/code-graph`（`snapshots/repos/shared-sdk.symbols.json`），评估对 `shared-contracts`、`sso-core`、`web-nextjs`、`app-reactjs` 与 `ai-mcp-server` 的影响。
3. **DCO 签署与双语交付：** 每次提交均使用 `git commit -s`，在 `docs/tasks/<TASK-UID>/README.md` 编写英/波斯语双语交付说明，保持 7 语言 `README.md` 完整一致，并在 PR 正文中标注 `Task-UID`、`Citizen-ID` 及 `Closes WORLD-OF-METARANG/shared-sdk#<issue>`。
4. **治理档案库直达链接：**
   - 深度取证档案：[`audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md)
   - AST 符号快照：[`code-graph/snapshots/repos/shared-sdk.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/shared-sdk.symbols.json)
   - 执行架构宪章：[`executive-specs/architecture/dossiers/frontend-engineering/shared-sdk-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/frontend-engineering/shared-sdk-charter.md)
   - GEO AI 搜索档案：[`metarang-media/geo-dossiers/shared-sdk.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/shared-sdk.md)

---

<!-- METARANG-GOV-GRAPH:START -->
## 实时治理、跨仓库拓扑与主表（Master Sheet）图谱

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **规范角色与架构层:** `shared-sdk` · `core` / `shared-client-runtime-sdk` (`ci_profile: ts-go-web3-viem`) — Strict ESM TypeScript & viem/wagmi client SDK for SSO, Web3, contracts & i18n | کیت توسعه TypeScript و viem/wagmi برای SSO، وب۳، قراردادها و زبان متارنگ
- **GOV-STAGE-11 交付路径:** 标准受控 `PR -> main` 流程 (`dokploy_stage_enabled: false`)
- **治理控制平面仓库:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [动态治理宪章 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上游提供方:** [`shared-contracts`](https://github.com/WORLD-OF-METARANG/shared-contracts) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core)
- **下游消费方（`LOCKSTEP` 协同节点）:** [`app-reactjs`](https://github.com/WORLD-OF-METARANG/app-reactjs) · [`shop-3d-web`](https://github.com/WORLD-OF-METARANG/shop-3d-web) · [`sso-web`](https://github.com/WORLD-OF-METARANG/sso-web) · [`web-nextjs`](https://github.com/WORLD-OF-METARANG/web-nextjs)
- **已编目核心算法（`GOV-ALGO-10`）:** [`ALG-MFL-09`](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/scripts/sync-contracts.mjs#L1-L77) (main) · [中央注册表](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **10 标签页主 Google Sheet 实时公开链接（Commenter 权限）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
