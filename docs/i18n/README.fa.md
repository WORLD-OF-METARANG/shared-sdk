<!-- METARANG-7LANG-HEADER-START -->
<div dir="rtl" lang="fa-IR" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / shared-sdk" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/shared-sdk" />
  <meta itemprop="programmingLanguage" content="TypeScript, ESM, Web3 Viem/Wagmi SDK" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="fa-IR" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**زبان‌های رسمی (۷/۷):** [English](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ja.md)
> **نقش معماری (`frontend-engineering` · `REPO-007`):** کیت توسعه زمان‌اجرای تایپ‌اسکریپت نسخه‌دار و رسمی (`@world-of-metarang/shared-sdk`) برای اتصال ABIهای تایپ‌شده آربیتروم وان، تایپ‌های `CanonicalAuthBridge`، هسته Web3 مرورگر (`viem` + `@wagmi/core` v2 + آمادگی `ERC-4337/EIP-7702`)، سامانه **احراز هویت یکپارچه تونل زمان (SSO)** مبتنی بر `OAuth 2.1 + PKCE (S256)` و رجیستری همگام‌سازی‌شده ۷ زبان رسمی **متاورس رنگ (متارنگ)**.
<!-- METARANG-7LANG-HEADER-END -->

# `WORLD-OF-METARANG / shared-sdk` (`@world-of-metarang/shared-sdk`)

کیت توسعه زمان‌اجرای مشترک و نسخه‌دار برای منظومه متن‌باز ۴۰ مخزنی **متاورس رنگ (متارنگ)** (`GNU AGPL-3.0`)، مهندسی‌شده به‌عنوان زمان‌اجرای کاملاً بی‌حالت (`Stateless`) برای مقیاس `100M+` شهروند همزمان در مرورگرها، `Next.js Edge Runtime`، `Node.js ESM` و `Cloudflare Workers (/mcp)`.

---

## ۱. نقش معماری و طبقه‌بندی حاکمیتی چهاربعدی (4D Taxonomy)

مخزن **`WORLD-OF-METARANG/shared-sdk`** (`REPO-007`) یگانه آداپتور زمان‌اجرای تایپ‌شده میان منابع قراردادهای قانون‌اساسی بالادستی (`shared-contracts`، `blockchain-abi`، `i18n-engine`، `sso-core`) و پورتال‌های وب و ایجنت‌های لبه پایین‌دستی (`web-nextjs`، `app-reactjs`، `ai-mcp-server`) است. تمامی مقادیر زیر مستقیماً از کامیت پایه `361c05761616fe150fbbd6cc7e2d6eb4ede317b6` (`AUDIT-v2026.12.19-R3`) راستی‌آزمایی شده‌اند.

| بُعد حاکمیتی | مقدار تأییدشده | مرجع استاندارد |
| :--- | :--- | :--- |
| **شناسه مخزن و پکیج** | `REPO-007` · `@world-of-metarang/shared-sdk@1.0.0` (`type: "module"`) | `package.json` |
| **بُعد ۱ — شاخه علمی** | `frontend-engineering` (گروه محلی DNA: `shared-client-runtime-sdk`) | `audit-engine/catalog/index-40-repos.json` |
| **بُعد ۲ — صفحه اجرا (Plane)** | `Web-Portal-SSR-SPA` (زمان‌اجرای بی‌حالت ESM برای مرورگر / SSR / لبه) | `audit-engine/catalog/index-40-repos.json` |
| **بُعد ۳ — سطح بحرانیت (Tier)** | `Tier-1-Mission-Critical` (`tier-1-core-runtime`) | `metarang.dna.json` |
| **بُعد ۴ — نسخه بازرسی و آمادگی** | `AUDIT-v2026.12.19-R3` · امتیاز آمادگی **`93%`** | خزانه کالبدشکافی `audit-engine` |
| **ابعاد کدبیس** | `12` فایل منبع TypeScript (`3,292` خط TS)، `1` اسکریپت همگام‌سازی (`77` خط)، `1` فایل تست (`105` خط، `5` آزمون) | بازرسی AST کد منبع |
| **سطح API عمومی صادرشده** | **`47`** نماد تایپ‌شده قوی در **`5`** نقطه ورود زیرمسیر ESM (`.`، `./contracts`، `./web3`، `./sso`، `./i18n`) | `code-graph/snapshots/repos/shared-sdk.symbols.json` |
| **لایسنس و مالکیت کد** | `AGPL-3.0-only` · مالک سراسری `@hosseinqadiri` | `LICENSE` و `.github/CODEOWNERS` |
| **همتایان قفل اتمی (`Atomic-Lock Peers`)** | `shared-contracts`، `sso-core`، `app-reactjs`، `web-nextjs`، `ai-mcp-server` | `metarang.dna.json` |

---

## ۲. معماری بین‌مخزنی و توپولوژی اجرا

مخزن `shared-sdk` جریان یک‌طرفه و سخت‌گیرانه قراردادها را تضمین می‌کند: ABIهای خام و تعاریف زبان‌ها در `shared-contracts` نرمال‌سازی می‌شوند، با هش‌های رمزنگاری SHA-256 (`scripts/sync-contracts.mjs`) اعتبارسنجی می‌گردند و بدون افشای کلیدهای خصوصی یا اسرار خارج از کیف‌پول مرورگر شهروند در پورتال‌های پایین‌دستی مصرف می‌شوند.

```mermaid
flowchart LR
    subgraph Upstream["منابع قراردادهای سطح صفر (Tier-0)"]
        ABI["blockchain-abi\n(11 Legacy ABIs)"]
        I18N["i18n-engine\n(7 Official Locales)"]
        SC["shared-contracts\n(11 ABIs · Protobuf · i18n Manifest)"]
        SSO["sso-core\n(accounts.irpsc.com · OAuth 2.1)"]
    end

    subgraph RuntimeSDK["کیت زمان‌اجرای سطح یک (REPO-007)"]
        SDK["@world-of-metarang/shared-sdk\n./contracts · ./web3 · ./sso · ./i18n"]
    end

    subgraph Consumers["مصرف‌کنندگان پایین‌دستی و شبکه‌ها"]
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

### توالی اجرای احراز هویت تونل زمان (`OAuth 2.1`) و Web3 مرورگر

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as مرورگر شهروند / کلاینت لبه
    participant SDK as shared-sdk (./sso + ./web3 + ./contracts)
    participant Wallet as کیف‌پول مرورگر EIP-6963 (wagmi v2)
    participant SSO as sso-core (accounts.irpsc.com)
    participant Arb as شبکه Arbitrum One با Multi-RPC Fallback

    Citizen->>SDK: generatePkceChallenge()
    SDK-->>Citizen: { codeVerifier (32B), codeChallenge (S256), state (16B) }
    Citizen->>SDK: buildAuthorizationUrl(pkce)
    Citizen->>SSO: Authorize (openid profile citizen:read)
    SSO-->>Citizen: Callback (?code=...&state=...)
    Citizen->>SDK: exchangeAuthorizationCode(code, codeVerifier)
    SDK->>SSO: POST /oauth/token (application/x-www-form-urlencoded)
    SSO-->>SDK: { access_token, refresh_token, citizen_id, sub }
    SDK-->>Citizen: TimeTunnelTokenSet (شناسه شهروندی معتبر HM-xxxxxxx)
    Citizen->>SDK: createMetarangBrowserWagmiConfig({ ssr: true })
    SDK->>Wallet: کشف کیف‌پول‌های EIP-6963 و هیدراتاسیون localStorage/noopStorage
    Citizen->>SDK: createMetarangPublicClient(42161) + PSCTokenAbi
    SDK->>Arb: تجمیع درخواست‌های eth_call Multicall روی RPCهای جایگزین
    Arb-->>Citizen: وضعیت تایپ‌شده سطح شهروندی و موجودی توکن PSC
```

---

## ۳. کالبدشکافی کدبیس و نمادهای صادرشده

این پکیج با تنظیمات سخت‌گیرانه TypeScript (`ES2022`، `NodeNext`، `strict: true`، فایل‌های `.d.ts` و `sourceMap`) کامپایل شده و **۴ دامنه اصلی** و **۵ نقطه ورود زیرمسیر ESM** با مجموع **۴۷ نماد صادرشده** ارائه می‌دهد:

| ماژول / زیرمسیر | فایل‌های منبع (خطوط کد) | نمادهای صادرشده | قابلیت‌ها و نکات طراحی |
| :--- | :--- | :--- | :--- |
| **بشکه ریشه (`.`)** | `src/index.ts` (`4`) | بازصادرسازی تمام ۴۷ نماد | نقطه ورود تجمیعی برای `./contracts`، `./web3`، `./sso` و `./i18n`. برای بهینه‌ترین Tree-Shaking در باندلرها استفاده از زیرمسیرهای اختصاصی توصیه می‌شود. |
| **قراردادها (`./contracts`)** | `src/contracts/index.ts` (`2`)<br>`src/contracts/abis.ts` (`2,817`)<br>`src/contracts/canonicalAuth.ts` (`27`) | `ARBITRUM_ONE_CHAIN_ID` (`42161`)، `ARBITRUM_SEPOLIA_CHAIN_ID` (`421614`)، `PSCTokenAbi`، `CitizenLevelCoreAbi`، `LevelKeyNFTAbi`، `LevelRewardNFTAbi`، `BatchUserStorageAbi`، `UniswapV3LiquidityAbi`، `UserStorageAbi`، `WhitelistWithLevelsAdvancedAbi`، `MetarangContractAbis`، `MetarangContractName`، `CitizenIdentityRef`، `StandardStatus`، `VerifyAccessTokenRequest`، `VerifyAccessTokenResponse`، `isValidCitizenId` (**۱۷** نماد) | ABIهای JSON آربیتروم با `as const` برای استنتاج تایپ زمان کامپایل در `viem` به همراه آینه تایپ‌اسکریپتی `CanonicalAuthBridge` (`auth_bridge.proto`) و اعتبارسنجی شناسه شهروندی (`/^HM-\d{4,10}$/i`). |
| **هسته Web3 مرورگر (`./web3`)** | `src/web3/index.ts` (`3`)<br>`src/web3/transports.ts` (`70`)<br>`src/web3/wagmiConfig.ts` (`50`)<br>`src/web3/accountAbstraction.ts` (`48`) | `HyperscaleRpcOptions`، `DEFAULT_ARBITRUM_ONE_RPCS`، `DEFAULT_ARBITRUM_SEPOLIA_RPCS`، `createArbitrumFallbackTransport`، `createMetarangPublicClient`، `MetarangContractAddresses`، `MetarangWagmiConfigOptions`، `createMetarangBrowserWagmiConfig`، `SmartAccountConfig`، `ScopedSessionKeyGrant`، `ENTRYPOINT_V07_ADDRESS`، `createDefaultSmartAccountConfig`، `isSessionKeyActive`، `UserOperationCall` (**۱۴** نماد) | انتقال‌دهنده‌های `fallback()` چند‌RPC در `viem` با تجمیع Multicall (مهلت `10_000ms` و نظرسنجی `4_000ms`)، پیکربندی SSR-امن `@wagmi/core` نسخه ۲ با کشف چندگانه کیف‌پول `EIP-6963` (`injected({ shimDisconnect: true })`) و آمادگی کامل `ERC-4337 v0.7` (`0x0000000071727De22E5E9d8BAf0edAc6f37da032`) و `EIP-7702` برای کلید نشست و Paymaster. |
| **احراز هویت تونل زمان (`./sso`)** | `src/sso/index.ts` (`1`)<br>`src/sso/timeTunnelClient.ts` (`154`) | `TIME_TUNNEL_DEFAULT_ISSUER` (`https://accounts.irpsc.com`)، `TimeTunnelOAuthConfig`، `PkceChallengePair`، `TimeTunnelTokenSet`، `generatePkceChallenge`، `TimeTunnelSsoClient` (متدهای `buildAuthorizationUrl` و `exchangeAuthorizationCode`) (**۶** نماد) | کلاینت جامع OAuth 2.1 + RFC 7636 PKCE (`S256`) بدون وابستگی خارجی مبتنی بر `Web Crypto API` (`crypto.getRandomValues` و `crypto.subtle.digest("SHA-256")`) و کدگذار RFC 4648 base64url؛ اجرای یکسان در مرورگر، Next.js Edge و Cloudflare Workers. |
| **چندزبانگی ۷ زبانه (`./i18n`)** | `src/i18n/index.ts` (`1`)<br>`src/i18n/locales.ts` (`115`) | `LocaleCode`، `LocaleDescriptor`، `SUPPORTED_LOCALES`، `DEFAULT_LOCALE` (`"fa"`)، `I18N_BUNDLE_SHA256`، `ABI_BUNDLE_SHA256`، `LOCALE_REGISTRY`، `isSupportedLocale`، `isRtlLocale`، `getLocaleMetadata` (**۱۰** نماد) | رجیستری منجمد ۷ زبان رسمی (`fa`، `en`، `ar`، `ru`، `zh`، `tr`، `ja`) همراه با کد BCP-47، پرچم RTL (`fa`، `ar`)، مسیر پرچم SVG، تعداد `1,819` کلید در هر زبان و هش‌های یکپارچگی SHA-256 همگام‌شده از `shared-contracts`. |
| **ابزارها و تست‌ها** | `scripts/sync-contracts.mjs` (`77`)<br>`tests/sdk.test.mjs` (`105`) | تولیدکننده کد CLI و ۵ آزمون `node:test` | همگام‌سازی `src/i18n/locales.ts` با `../shared-contracts` (با راستی‌آزمایی مستقل در CI) و تست کامل خروجی کامپایل‌شده `dist/`. |

---

## ۴. راستی‌آزمایی قراردادها، ABIها و اتصال‌های SDK

انطباق مستقیم بین‌مخزنی با `WORLD-OF-METARANG/shared-contracts`، `WORLD-OF-METARANG/blockchain-abi` و `WORLD-OF-METARANG/i18n-engine` وضعیت زیر را تأیید می‌کند:

| حوزه اتصال | منبع بالادستی و هش یکپارچگی | وضعیت فعلی SDK | وضعیت هم‌ترازی |
| :--- | :--- | :--- | :---: |
| **رجیستری ۷ زبان رسمی** | `shared-contracts/i18n/locales-manifest.json` و `i18n-engine/registry/locales.json` (`1,819` کلید در هر زبان، `I18N_BUNDLE_SHA256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`) | تطابق دقیق ۷ از ۷ (`fa`، `en`، `ar`، `ru`، `zh`، `tr`، `ja`)، پیش‌فرض `fa` و RTL برای `fa`/`ar` | **۱۰۰٪ همگام** |
| **ABIهای آربیتروم وان** | `shared-contracts/abis/index.json` (`11` ABI نرمال‌سازی‌شده از `blockchain-abi`، `ABI_BUNDLE_SHA256 = cf221a919611fdd4d2733cbad59b95d46368a9d4b2a783ab40ef207900be8e66`) | هش `ABI_BUNDLE_SHA256` همگام است؛ `8` ABI در `abis.ts` صادر شده‌اند و ۳ قرارداد باقی‌مانده (`CitizenLevelsPele`، `LevelAssets1155`، `LevelRewardNFTLegacy`) در تسک `MR-SDK-02-ABI-CODEGEN` پیگیری می‌شوند | **۸ از ۱۱ صادرشده** |
| **پروتوباف احراز هویت** | `shared-contracts/proto/canonical/v1/auth_bridge.proto` و `common.proto` (`7` پیام) | `4` اینترفیس اصلی آینه‌سازی شده‌اند (`CitizenIdentityRef`، `StandardStatus`، `VerifyAccessTokenRequest`، `VerifyAccessTokenResponse`)؛ `IntrospectCitizenSession*` و `PaginationRequest` در `MR-SDK-03-SSO-HARDENING` پیگیری می‌شوند | **۴ از ۷ آینه‌سازی‌شده** |
| **پشته زمان‌اجرای Web3** | `@wagmi/core@^2.16.0` و `viem@^2.22.0` (وابستگی بلااستفاده `wagmi@^2.14.0` در `MR-SDK-04-HYPERSCALE-BUNDLE` حذف می‌شود) | آربیتروم وان (`42161`) و سپولیا (`421614`) با Multi-RPC Fallback و EntryPoint نسخه `v0.7` استاندارد `ERC-4337` | **فعال** |

### نمونه کد استفاده سریع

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

## ۵. دستورات دقیق نصب، همگام‌سازی، بیلد و تست

تمام دستورات اعتبارسنجی مستقیماً از `package.json` روی `Node.js >= 20` (آزموده‌شده روی `Node.js 22` و `TypeScript ^5.7.2`) اجرا می‌شوند:

```bash
# ۱. نصب قطعی و قابل تکرار وابستگی‌ها
npm ci

# ۲. بررسی دقیق تایپ‌های TypeScript و دروازه Lint
npm run typecheck
npm run lint

# ۳. همگام‌سازی یا راستی‌آزمایی هش‌های SHA-256 و مانیفست ۷ زبان از ../shared-contracts
npm run sync:contracts

# ۴. کامپایل ماژول‌های ESM، فایل‌های .d.ts و Source Map در مسیر ./dist
npm run build

# ۵. اجرای مجموعه تست خودکار Node.js (به شکل خودکار pretest -> npm run build را اجرا می‌کند)
npm test
```

---

## ۶. پیکربندی محیط و زمان اجرا

پکیج `@world-of-metarang/shared-sdk` **۱۰۰٪ بی‌حالت (`Stateless`) است و به هیچ متغیر محیطی محرمانه‌ای نیاز ندارد** (`environment_variable_keys: []`). تمامی پارامترهای زمان اجرا به‌صورت صریح از طریق اشیای پیکربندی تایپ‌شده منتقل می‌شوند تا خروجی یکسان در مرورگر، سرور SSR و ورکرهای لبه امن باشد:

| سطح پیکربندی زمان اجرا | مقادیر پیش‌فرض و تضمین‌های رفتاری |
| :--- | :--- |
| **`DEFAULT_ARBITRUM_ONE_RPCS`** | `https://arb1.arbitrum.io/rpc`، `https://arbitrum-one-rpc.publicnode.com`، `https://1rpc.io/arb` (در مقیاس +۱ میلیون شهروند از طریق `HyperscaleRpcOptions.arbitrumOneRpcs` با دروازه‌های RPC لبه جایگزین شود) |
| **`DEFAULT_ARBITRUM_SEPOLIA_RPCS`** | `https://sepolia-rollup.arbitrum.io/rpc`، `https://arbitrum-sepolia-rpc.publicnode.com` |
| **`TIME_TUNNEL_DEFAULT_ISSUER`** | `https://accounts.irpsc.com` (اسکوپ‌های پیش‌فرض: `["openid", "profile", "citizen:read"]`) |
| **`ENTRYPOINT_V07_ADDRESS`** | `0x0000000071727De22E5E9d8BAf0edAc6f37da032` (نیازمند `bundlerRpcUrl` با پروتکل HTTPS) |
| **هیدراتاسیون ذخیره‌سازی SSR** | انتخاب خودکار `window.localStorage` در مرورگر و `noopStorage` در اجرای SSR و لبه |
| **پچ‌های امنیتی وابستگی‌ها (`overrides`)** | قفل‌سازی نسخه‌های امن `ws@^8.23.0`، `decode-uri-component@^0.5.1`، `uuid@^13.0.1` و `zod@^4.6.6` در `package.json` |
| **خط لوله انتشار خودکار** | فایل `.releaserc.json` انتشارهای SemVer را روی `main` از طریق `@semantic-release/commit-analyzer`، `@semantic-release/release-notes-generator` و `@semantic-release/github` مدیریت می‌کند |

---

## ۷. حاکمیت دروازه‌های چهارگانه بدون استثنای `ci-actions@v2`

هر درخواست کشش (`Pull Request`) به شاخه `main` یا `staging` توسط فایل `.github/workflows/metarang-core.yml` با فراخوانی `WORLD-OF-METARANG/ci-actions@v2` از **۴ دروازه سخت و بدون استثنا** عبور می‌کند:

1. **`governance` (`reusable-pr-governance.yml@v2`):** الزام به پیام کامیت استاندارد (`Conventional Commits`)، امضای حقوقی `git commit -s` (DCO)، شناسه شهروندی معتبر (`HM-xxxxxxx`)، اتصال به `Task-UID` در `WORLD-OF-METARANG/task-hub` و تأیید تعهدنامه DCO و مجوز `AGPL-3.0`.
2. **`auto-ci` (`reusable-auto-ci.yml@v2`) و `domain-pr-gates`:** اجرای قطعی `npm ci`، `tsc --noEmit`، `npm run build` و `node --test tests/sdk.test.mjs`.
3. **`security-gate` (`reusable-security-gate.yml@v2`):** اسکن اسرار با `Gitleaks`، تحلیل ایستا با `Semgrep SAST`، بررسی آسیب‌پذیری با `Trivy`، الزام پین ۴۰ کاراکتری SHA اکشن‌ها و ممنوعیت کامل استثناهای درون‌کدی (`nosemgrep`، `# nosec`، `gitleaks:allow`).
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`):** انطباق خودکار کد با مشخصات تسک مرجع در `task-hub` از طریق `gemini-spec-hard-gate`.

> **یادداشت بازرسی کالبدشکافی فعال (`MR-SDK-01-CI-GATE-FIX`):** در بازرسی مرحله صفر دو مورد اولویت P0 در `.github/workflows/metarang-core.yml` شناسایی شد (تک‌آکولاد `${ secrets.GEMINI_API_KEY }` در خط ۵۵ و افزودن `security-gate` به `needs` شغل `ai-spec-gate` در خط ۳۷ جهت صف‌بندی متوالی هوش مصنوعی) که در `audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md` ثبت شده است.

---

## ۸. جریان کار Issue-First در `task-hub` و ثبت امتیاز XP

کامیت مستقیم روی شاخه `main` ممنوع است. تمامی مشارکت‌های فنی، امنیتی و مستندسازی برای ثبت در **دفترکل منصفانه امتیاز XP و رزومه بین‌المللی** از پروتکل Issue-First پیروی می‌کنند:

1. **دریافت تسک مصوب:** کار را از یک `Task-UID` فعال در [`WORLD-OF-METARANG/task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) (نظیر اپیک `EP-02-SDK`، `MR-README-01-WAVE1` / `task-hub#98` یا `MR-README-00-INTEL-MESH` / `task-hub#100`) دارای بلوک `METARANG-HUB-META` آغاز کنید.
2. **بررسی شعاع انفجار بین‌مخزنی:** پیش از تغییر هر نماد صادرشده، فایل‌های `AGENTS.md`، `GEMINI.md` و اسنپ‌شات `WORLD-OF-METARANG/code-graph` (`snapshots/repos/shared-sdk.symbols.json`) را برای بررسی اثر روی `shared-contracts`، `sso-core`، `web-nextjs`، `app-reactjs` و `ai-mcp-server` بررسی نمایید.
3. **کامیت با امضای DCO و تحویل دوزبانه:** تمام کامیت‌ها را با `git commit -s` امضا کنید، مستند تحویل دوزبانه (انگلیسی + فارسی) را در `docs/tasks/<TASK-UID>/README.md` به‌روزرسانی کنید، هم‌ترازی ۷ زبانه `README.md` را حفظ کنید و مقادیر `Task-UID`، `Citizen-ID` و `Closes WORLD-OF-METARANG/shared-sdk#<issue>` را در متن PR درج نمایید.
4. **پیوند به خزانه‌های حاکمیتی:**
   - پرونده کالبدشکافی فنی: [`audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md)
   - اسنپ‌شات نمادهای AST: [`code-graph/snapshots/repos/shared-sdk.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/shared-sdk.symbols.json)
   - منشور معماری اجرایی: [`executive-specs/architecture/dossiers/frontend-engineering/shared-sdk-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/frontend-engineering/shared-sdk-charter.md)
   - پرونده شاخص GEO: [`metarang-media/geo-dossiers/shared-sdk.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/shared-sdk.md)

---

<!-- METARANG-GOV-GRAPH:START -->
## گراف زندهٔ حاکمیت، توپولوژی میان‌مخزنی و گوگل‌شیت مرکزی

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **نقش رسمی و لایهٔ معماری:** `shared-sdk` · `core` / `shared-client-runtime-sdk` (`ci_profile: ts-go-web3-viem`) — Strict ESM TypeScript & viem/wagmi client SDK for SSO, Web3, contracts & i18n | کیت توسعه TypeScript و viem/wagmi برای SSO، وب۳، قراردادها و زبان متارنگ
- **مسیر تحویل GOV-STAGE-11:** مسیر استاندارد `PR -> main` با گیت‌های حاکمیتی (`dokploy_stage_enabled: false`)
- **مخزن‌های صفحهٔ کنترل حاکمیت:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [قانون اساسی زنده `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **تأمین‌کنندگان بالادستی:** [`shared-contracts`](https://github.com/WORLD-OF-METARANG/shared-contracts) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core)
- **مصرف‌کنندگان پایین‌دستی (همتایان `LOCKSTEP`):** [`app-reactjs`](https://github.com/WORLD-OF-METARANG/app-reactjs) · [`shop-3d-web`](https://github.com/WORLD-OF-METARANG/shop-3d-web) · [`sso-web`](https://github.com/WORLD-OF-METARANG/sso-web) · [`web-nextjs`](https://github.com/WORLD-OF-METARANG/web-nextjs)
- **الگوریتم‌های ثبت‌شدهٔ هسته (`GOV-ALGO-10`):** [`ALG-MFL-09`](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/scripts/sync-contracts.mjs#L1-L77) (main) · [رجیستری مرکزی](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **گوگل‌شیت مرکزی ۱۰ تبه (لینک‌های مستقیم عمومی با سطح Commenter):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->

</div>
