<!-- METARANG-7LANG-HEADER-START -->
<div dir="rtl" lang="ar-SA" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / shared-sdk" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/shared-sdk" />
  <meta itemprop="programmingLanguage" content="TypeScript, ESM, Web3 Viem/Wagmi SDK" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ar-SA" />

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**اللغات الرسمية (٧/٧):** [English](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ja.md)
> **الدور المعماري (`frontend-engineering` · `REPO-007`):** حزمة تطوير TypeScript الرسمية المؤرخة بالإصدارات (`@world-of-metarang/shared-sdk`) لربط واجهات العقود الذكية Arbitrum One (`ABIs`)، وأنواع `CanonicalAuthBridge`، ونواة Web3 للمتصفح (`viem` + `@wagmi/core` v2 + جاهزية `ERC-4337/EIP-7702`)، و**بوابة الدخول الموحد نفق الزمن (SSO)** وفق `OAuth 2.1 + PKCE (S256)`، وسجل اللغات السبع الرسمي لمنظومة **عالم متارنغ (ميتافيرس الألوان)**.
<!-- METARANG-7LANG-HEADER-END -->

# `WORLD-OF-METARANG / shared-sdk` (`@world-of-metarang/shared-sdk`)

حزمة التشغيل المشتركة الرسمية المؤرخة بالإصدارات لمنظومة **عالم متارنغ (ميتافيرس الألوان)** مفتوحة المصدر المكوّنة من ٤٠ مستودعاً (`GNU AGPL-3.0`)، مصمّمة كبيئة عميل عديمة الحالة (`Stateless`) لخدمة أكثر من `100M+` مواطن متزامن عبر المتصفحات و`Next.js Edge Runtime` و`Node.js ESM` و`Cloudflare Workers (/mcp)`.

---

## ١. الدور المعماري والتصنيف الحوكمي رباعي الأبعاد (4D Taxonomy)

يمثّل المستودع **`WORLD-OF-METARANG/shared-sdk`** (`REPO-007`) المكيّف التشغيلي الموحّد والمطبّع بالأنواع (`Typed Runtime Adapter`) بين مصادر العقود الدستورية العليا (`shared-contracts`، `blockchain-abi`، `i18n-engine`، `sso-core`) وبوابات الويب ووكلاء الحافة المستهلكين (`web-nextjs`، `app-reactjs`، `ai-mcp-server`). جرى التحقق المباشر من كل مؤشر أدناه مقابل الالتزام الأساسي `361c05761616fe150fbbd6cc7e2d6eb4ede317b6` (`AUDIT-v2026.12.19-R3`).

| البُعد الحوكمي | القيمة الموثّقة | المرجع المعياري |
| :--- | :--- | :--- |
| **معرّف المستودع والحزمة** | `REPO-007` · `@world-of-metarang/shared-sdk@1.0.0` (`type: "module"`) | `package.json` |
| **البُعد ١ — الفرع العلمي** | `frontend-engineering` (المجموعة المحلية في DNA: `shared-client-runtime-sdk`) | `audit-engine/catalog/index-40-repos.json` |
| **البُعد ٢ — مستوى التنفيذ (Plane)** | `Web-Portal-SSR-SPA` (بيئة تشغيل ESM عديمة الحالة للمتصفح / SSR / الحافة) | `audit-engine/catalog/index-40-repos.json` |
| **البُعد ٣ — فئة الأهمية (Tier)** | `Tier-1-Mission-Critical` (`tier-1-core-runtime`) | `metarang.dna.json` |
| **البُعد ٤ — إصدار التدقيق والجاهزية** | `AUDIT-v2026.12.19-R3` · درجة الجاهزية **`93%`** | خزينة التدقيق `audit-engine` |
| **بصمة الشيفرة المصدرية** | `12` ملف TypeScript (`3,292` سطر TS)، `1` سكربت مزامنة (`77` سطراً)، `1` حزمة اختبارات (`105` أسطر، `5` اختبارات) | الفحص الجنائي لبنية AST |
| **مساحة الواجهة البرمجية المصدّرة** | **`47`** رمزاً مطبّعاً بقوة عبر **`5`** نقاط دخول فرعية ESM (`.`، `./contracts`، `./web3`، `./sso`، `./i18n`) | `code-graph/snapshots/repos/shared-sdk.symbols.json` |
| **الترخيص وملكية الشيفرة** | `AGPL-3.0-only` · المالك العام `@hosseinqadiri` | `LICENSE` و`.github/CODEOWNERS` |
| **النظراء المرتبطون بقفل ذري (`Atomic-Lock`)** | `shared-contracts`، `sso-core`، `app-reactjs`، `web-nextjs`، `ai-mcp-server` | `metarang.dna.json` |

---

## ٢. البنية المعمارية العابرة للمستودعات وطوبولوجيا التنفيذ

يفرض `shared-sdk` تدفقاً أحادي الاتجاه صارماً للعقود: تُوحَّد ملفات ABI وتعريفات اللغات في `shared-contracts`، وتُفحص عبر بصمات SHA-256 التشفيرية (`scripts/sync-contracts.mjs`)، ثم تستهلكها البوابات اللاحقة دون تسريب أي أسرار أو مفاتيح خاصة خارج محفظة المتصفح الخاصة بالمواطن.

```mermaid
flowchart LR
    subgraph Upstream["مصادر العقود الدستورية (Tier-0)"]
        ABI["blockchain-abi\n(11 Legacy ABIs)"]
        I18N["i18n-engine\n(7 Official Locales)"]
        SC["shared-contracts\n(11 ABIs · Protobuf · i18n Manifest)"]
        SSO["sso-core\n(accounts.irpsc.com · OAuth 2.1)"]
    end

    subgraph RuntimeSDK["حزمة التشغيل من الفئة الأولى (REPO-007)"]
        SDK["@world-of-metarang/shared-sdk\n./contracts · ./web3 · ./sso · ./i18n"]
    end

    subgraph Consumers["المستهلكون والشبكات المستهدفة"]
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

### تسلسل التنفيذ لبوابة الدخول الموحد نفق الزمن (`OAuth 2.1`) ومحفظة Web3

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as متصفح المواطن / عميل الحافة
    participant SDK as shared-sdk (./sso + ./web3 + ./contracts)
    participant Wallet as محفظة المتصفح EIP-6963 (wagmi v2)
    participant SSO as sso-core (accounts.irpsc.com)
    participant Arb as شبكة Arbitrum One عبر Multi-RPC Fallback

    Citizen->>SDK: generatePkceChallenge()
    SDK-->>Citizen: { codeVerifier (32B), codeChallenge (S256), state (16B) }
    Citizen->>SDK: buildAuthorizationUrl(pkce)
    Citizen->>SSO: Authorize (openid profile citizen:read)
    SSO-->>Citizen: Callback (?code=...&state=...)
    Citizen->>SDK: exchangeAuthorizationCode(code, codeVerifier)
    SDK->>SSO: POST /oauth/token (application/x-www-form-urlencoded)
    SSO-->>SDK: { access_token, refresh_token, citizen_id, sub }
    SDK-->>Citizen: TimeTunnelTokenSet (معرّف مواطن موثّق HM-xxxxxxx)
    Citizen->>SDK: createMetarangBrowserWagmiConfig({ ssr: true })
    SDK->>Wallet: اكتشاف محافظ EIP-6963 ومزامنة localStorage/noopStorage
    Citizen->>SDK: createMetarangPublicClient(42161) + PSCTokenAbi
    SDK->>Arb: نداءات مجمّعة eth_call Multicall عبر عقد RPC الاحتياطية
    Arb-->>Citizen: حالة مستوى المواطن ورصيد PSC بأنواع دقيقة
```

---

## ٣. تشريح قاعدة الشيفرة والرموز المصدّرة

تُجمَّع الحزمة بإعدادات TypeScript الصارمة (`ES2022`، `NodeNext`، `strict: true`، ملفات `.d.ts` و`sourceMap`)، وتكشف عن **٤ نطاقات أساسية** و**٥ مسارات تصدير فرعية ESM** بمجموع **٤٧ رمزاً مصدّراً**:

| الوحدة / المسار الفرعي | الملفات المصدرية (الأسطر) | الرموز المصدّرة | القدرات وملاحظات التصميم |
| :--- | :--- | :--- | :--- |
| **نقطة الدخول الجذرية (`.`)** | `src/index.ts` (`4`) | إعادة تصدير كافة الـ ٤٧ رمزاً | نقطة دخول مجمّعة تربط `./contracts` و`./web3` و`./sso` و`./i18n`. يُفضّل الاستيراد عبر المسارات الفرعية لتحقيق أفضل اقتطاع للشيفرة غير المستخدمة (`Tree-Shaking`). |
| **العقود (`./contracts`)** | `src/contracts/index.ts` (`2`)<br>`src/contracts/abis.ts` (`2,817`)<br>`src/contracts/canonicalAuth.ts` (`27`) | `ARBITRUM_ONE_CHAIN_ID` (`42161`)، `ARBITRUM_SEPOLIA_CHAIN_ID` (`421614`)، `PSCTokenAbi`، `CitizenLevelCoreAbi`، `LevelKeyNFTAbi`، `LevelRewardNFTAbi`، `BatchUserStorageAbi`، `UniswapV3LiquidityAbi`، `UserStorageAbi`، `WhitelistWithLevelsAdvancedAbi`، `MetarangContractAbis`، `MetarangContractName`، `CitizenIdentityRef`، `StandardStatus`، `VerifyAccessTokenRequest`، `VerifyAccessTokenResponse`، `isValidCitizenId` (**١٧** رمزاً) | مصفوفات ABI لـ Arbitrum بصيغة `as const` لاستدلال الأنواع وقت الترجمة في `viem`، مع واجهات TypeScript المطابقة لـ `CanonicalAuthBridge` (`auth_bridge.proto`) والتحقق من معرّف المواطن (`/^HM-\d{4,10}$/i`). |
| **نواة Web3 للمتصفح (`./web3`)** | `src/web3/index.ts` (`3`)<br>`src/web3/transports.ts` (`70`)<br>`src/web3/wagmiConfig.ts` (`50`)<br>`src/web3/accountAbstraction.ts` (`48`) | `HyperscaleRpcOptions`، `DEFAULT_ARBITRUM_ONE_RPCS`، `DEFAULT_ARBITRUM_SEPOLIA_RPCS`، `createArbitrumFallbackTransport`، `createMetarangPublicClient`، `MetarangContractAddresses`، `MetarangWagmiConfigOptions`، `createMetarangBrowserWagmiConfig`، `SmartAccountConfig`، `ScopedSessionKeyGrant`، `ENTRYPOINT_V07_ADDRESS`، `createDefaultSmartAccountConfig`، `isSessionKeyActive`، `UserOperationCall` (**١٤** رمزاً) | نواقل `viem` الاحتياطية متعددة العقد `fallback()` مع تجميع Multicall (مهلة `10_000ms` واستطلاع `4_000ms`)، وإعداد `@wagmi/core` v2 الآمن لـ SSR مع اكتشاف `EIP-6963` (`injected({ shimDisconnect: true })`)، وجاهزية `ERC-4337 v0.7` (`0x0000000071727De22E5E9d8BAf0edAc6f37da032`) و`EIP-7702` لمفاتيح الجلسات المقيدة وPaymaster. |
| **بوابة الدخول نفق الزمن (`./sso`)** | `src/sso/index.ts` (`1`)<br>`src/sso/timeTunnelClient.ts` (`154`) | `TIME_TUNNEL_DEFAULT_ISSUER` (`https://accounts.irpsc.com`)، `TimeTunnelOAuthConfig`، `PkceChallengePair`، `TimeTunnelTokenSet`، `generatePkceChallenge`، `TimeTunnelSsoClient` (الدالتان `buildAuthorizationUrl` و`exchangeAuthorizationCode`) (**٦** رموز) | عميل شامل لـ OAuth 2.1 + RFC 7636 PKCE (`S256`) بلا أي اعتماديات خارجية، يعتمد كلياً على `Web Crypto API` (`crypto.getRandomValues` و`crypto.subtle.digest("SHA-256")`) وترميز RFC 4648 base64url؛ يعمل بتطابق تام في المتصفح وNext.js Edge وCloudflare Workers. |
| **تعدد اللغات السبع (`./i18n`)** | `src/i18n/index.ts` (`1`)<br>`src/i18n/locales.ts` (`115`) | `LocaleCode`، `LocaleDescriptor`، `SUPPORTED_LOCALES`، `DEFAULT_LOCALE` (`"fa"`)، `I18N_BUNDLE_SHA256`، `ABI_BUNDLE_SHA256`، `LOCALE_REGISTRY`، `isSupportedLocale`، `isRtlLocale`، `getLocaleMetadata` (**١٠** رموز) | سجل مجمّد (`Object.freeze`) للغات السبع الرسمية (`fa`، `en`، `ar`، `ru`، `zh`، `tr`، `ja`) بوسوم BCP-47 واتجاه RTL (`fa`، `ar`) ومسارات الأعلام و`1,819` مفتاحاً لكل لغة مع بصمات SHA-256 المزامنة آلياً من `shared-contracts`. |
| **الأدوات والاختبارات** | `scripts/sync-contracts.mjs` (`77`)<br>`tests/sdk.test.mjs` (`105`) | مولّد سطر أوامر + ٥ اختبارات `node:test` | يزامن `src/i18n/locales.ts` مع `../shared-contracts` (مع تحقق مستقل في بيئة CI) ويختبر مخرجات `dist/` المترجمة. |

---

## ٤. التحقق من العقود وملفات ABI والروابط البرمجية

أثبت التدقيق الجنائي العابر للمستودعات مقابل `WORLD-OF-METARANG/shared-contracts` و`WORLD-OF-METARANG/blockchain-abi` و`WORLD-OF-METARANG/i18n-engine` ما يلي:

| نطاق الربط | المصدر الأعلى وبصمة التحقق | الوضع الحالي في SDK | حالة التطابق |
| :--- | :--- | :--- | :---: |
| **سجل اللغات السبع** | `shared-contracts/i18n/locales-manifest.json` و`i18n-engine/registry/locales.json` (`1,819` مفتاحاً/لغة، `I18N_BUNDLE_SHA256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`) | تطابق كامل ٧/٧ (`fa`، `en`، `ar`، `ru`، `zh`، `tr`، `ja`)، الافتراضية `fa` واتجاه RTL لـ `fa`/`ar` | **متزامن ١٠٠٪** |
| **عقود Arbitrum One ABIs** | `shared-contracts/abis/index.json` (`11` عقداً موحّداً من `blockchain-abi`، `ABI_BUNDLE_SHA256 = cf221a919611fdd4d2733cbad59b95d46368a9d4b2a783ab40ef207900be8e66`) | بصمة `ABI_BUNDLE_SHA256` متزامنة؛ `8` عقود مصدّرة في `abis.ts` و٣ عقود متبقية (`CitizenLevelsPele`، `LevelAssets1155`، `LevelRewardNFTLegacy`) مجدولة ضمن `MR-SDK-02-ABI-CODEGEN` | **٨ من ١١ مصدّرة** |
| **بروتوكول المصادقة Protobuf** | `shared-contracts/proto/canonical/v1/auth_bridge.proto` و`common.proto` (`7` رسائل) | `4` واجهات رئيسية مطابقة (`CitizenIdentityRef`، `StandardStatus`، `VerifyAccessTokenRequest`، `VerifyAccessTokenResponse`)؛ والبقية (`IntrospectCitizenSession*` و`PaginationRequest`) ضمن `MR-SDK-03-SSO-HARDENING` | **٤ من ٧ مطابقة** |
| **حزمة تشغيل Web3** | `@wagmi/core@^2.16.0` و`viem@^2.22.0` (ستُزال التبعية غير المستخدمة `wagmi@^2.14.0` ضمن `MR-SDK-04-HYPERSCALE-BUNDLE`) | Arbitrum One (`42161`) وSepolia (`421614`) مع Multi-RPC Fallback وعقد EntryPoint v0.7 لـ `ERC-4337` | **نشط** |

### مثال استخدام سريع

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

## ٥. أوامر التثبيت والمزامنة والبناء والاختبار الدقيقة

تُنفَّذ جميع أوامر التحقق مباشرة من `package.json` على `Node.js >= 20` (مختبرة على `Node.js 22` و`TypeScript ^5.7.2`):

```bash
# ١. تثبيت حتمي نظيف للاعتماديات
npm ci

# ٢. فحص صارم لأنواع TypeScript وبوابة التدقيق الساكن
npm run typecheck
npm run lint

# ٣. مزامنة / التحقق من بصمات SHA-256 وسجل اللغات السبع من ../shared-contracts
npm run sync:contracts

# ٤. ترجمة حزم TypeScript ESM وملفات التعريف .d.ts وخرائط المصدر إلى ./dist
npm run build

# ٥. تشغيل حزمة اختبارات Node.js الآلية (تشغّل تلقائياً pretest -> npm run build)
npm test
```

---

## ٦. إعدادات البيئة ووقت التشغيل

حزمة `@world-of-metarang/shared-sdk` **عديمة الحالة بنسبة ١٠٠٪ ولا تتطلب أي متغيرات بيئة سرية** (`environment_variable_keys: []`). تُمرَّر كافة المعلمات التشغيلية صراحةً عبر كائنات إعداد مطبّعة لضمان التشغيل الآمن والموحّد في المتصفح وSSR وEdge Workers:

| سطح إعداد التشغيل | القيم الافتراضية والضمانات السلوكية |
| :--- | :--- |
| **`DEFAULT_ARBITRUM_ONE_RPCS`** | `https://arb1.arbitrum.io/rpc`، `https://arbitrum-one-rpc.publicnode.com`، `https://1rpc.io/arb` (تُستبدل عبر `HyperscaleRpcOptions.arbitrumOneRpcs` بعقد RPC مؤسسية مخبّأة على الحافة عند تجاوز مليون مستخدم متزامن) |
| **`DEFAULT_ARBITRUM_SEPOLIA_RPCS`** | `https://sepolia-rollup.arbitrum.io/rpc`، `https://arbitrum-sepolia-rpc.publicnode.com` |
| **`TIME_TUNNEL_DEFAULT_ISSUER`** | `https://accounts.irpsc.com` (النطاقات الافتراضية: `["openid", "profile", "citizen:read"]`) |
| **`ENTRYPOINT_V07_ADDRESS`** | `0x0000000071727De22E5E9d8BAf0edAc6f37da032` (يشترط `bundlerRpcUrl` عبر HTTPS) |
| **مزامنة تخزين SSR** | اختيار تلقائي لـ `window.localStorage` في المتصفح و`noopStorage` أثناء التنفيذ على الخادم أو الحافة |
| **تجاوزات الأمان للاعتماديات (`overrides`)** | تثبيت `ws@^8.23.0` و`decode-uri-component@^0.5.1` و`uuid@^13.0.1` و`zod@^4.6.6` في `package.json` |
| **خط أنابيب الإصدار الآلي** | ينشر `.releaserc.json` إصدارات SemVer على `main` عبر `@semantic-release/commit-analyzer` و`@semantic-release/release-notes-generator` و`@semantic-release/github` |

---

## ٧. حوكمة بوابات الجودة والأمان الأربع `ci-actions@v2`

يخضع كل طلب سحب (`Pull Request`) موجّه إلى `main` أو `staging` لسير العمل `.github/workflows/metarang-core.yml` المستدعي لـ `WORLD-OF-METARANG/ci-actions@v2` عبر **٤ بوابات صارمة بلا استثناءات**:

1. **`governance` (`reusable-pr-governance.yml@v2`):** تفرض صيغة `Conventional Commits`، وتوقيع `git commit -s` (DCO)، ومعرّف المواطن `Citizen-ID` (`HM-xxxxxxx`)، وربط `Task-UID` من `WORLD-OF-METARANG/task-hub`، وإقرار ترخيص `AGPL-3.0`.
2. **`auto-ci` (`reusable-auto-ci.yml@v2`) و`domain-pr-gates`:** تنفّذ `npm ci` و`tsc --noEmit` و`npm run build` و`node --test tests/sdk.test.mjs`.
3. **`security-gate` (`reusable-security-gate.yml@v2`):** تشغّل فحص الأسرار `Gitleaks`، والتحليل الساكن `Semgrep SAST`، وفحص الثغرات `Trivy`، وإلزام تثبيت بصمة SHA من ٤٠ محرفاً، وتحظر تماماً استثناءات الماسح داخل الشيفرة (`nosemgrep`، `# nosec`، `gitleaks:allow`).
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`):** تتحقق من مطابقة الشيفرة لمواصفات المهمة المرتبطة في `task-hub` عبر `gemini-spec-hard-gate`.

> **ملاحظة تدقيق أمني نشطة (`MR-SDK-01-CI-GATE-FIX`):** رصد التدقيق الجنائي للمرحلة صفر ثغرتي تهيئة بأولوية P0 في `.github/workflows/metarang-core.yml` (أقواس مفردة `${ secrets.GEMINI_API_KEY }` في السطر ٥٥ وإضافة `security-gate` إلى `needs` في `ai-spec-gate` بالسطر ٣٧ لضمان التسلسل الآمن)، وموثّقتان في `audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md`.

---

## ٨. سير العمل القائم على القضايا في `task-hub` وتوثيق نقاط `XP`

يُحظر الدفع المباشر إلى الفرع `main`. تخضع جميع المساهمات الهندسية والأمنية والتوثيقية لبروتوكول Issue-First لتوثيق الرصيد في **سجل نقاط الخبرة XP والسيرة الدولية**:

1. **اختيار مهمة معتمدة:** ابدأ من `Task-UID` نشط في [`WORLD-OF-METARANG/task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) (مثل `EP-02-SDK` أو `MR-README-01-WAVE1` / `task-hub#98` أو `MR-README-00-INTEL-MESH` / `task-hub#100`) يتضمن كتلة `METARANG-HUB-META`.
2. **التحقق من نطاق التأثير العابر للمستودعات:** راجع `AGENTS.md` و`GEMINI.md` ولقطة الرموز في `WORLD-OF-METARANG/code-graph` (`snapshots/repos/shared-sdk.symbols.json`) قبل تعديل أي رمز يؤثر في `shared-contracts` أو `sso-core` أو `web-nextjs` أو `app-reactjs` أو `ai-mcp-server`.
3. **الالتزام بتوقيع DCO والتسليم ثنائي اللغة:** وقّع كل التزام عبر `git commit -s`، ووثّق المخرجات باللغتين الإنجليزية والفارسية في `docs/tasks/<TASK-UID>/README.md`، وحافظ على تكافؤ اللغات السبع في `README.md`، وأدرج `Task-UID` و`Citizen-ID` و`Closes WORLD-OF-METARANG/shared-sdk#<issue>` في نص طلب السحب.
4. **روابط خزائن الحوكمة:**
   - الملف الجنائي التقني: [`audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md)
   - لقطة رموز AST: [`code-graph/snapshots/repos/shared-sdk.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/shared-sdk.symbols.json)
   - الميثاق المعماري التنفيذي: [`executive-specs/architecture/dossiers/frontend-engineering/shared-sdk-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/frontend-engineering/shared-sdk-charter.md)
   - ملف الفهرسة الذكية GEO: [`metarang-media/geo-dossiers/shared-sdk.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/shared-sdk.md)

---

<!-- METARANG-GOV-GRAPH:START -->
## مخطط الحوكمة الحي وطوبولوجيا المستودعات وجدول البيانات المركزي

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **الدور المعماري والطبقة:** `shared-sdk` · `core` / `shared-client-runtime-sdk` (`ci_profile: ts-go-web3-viem`) — Strict ESM TypeScript & viem/wagmi client SDK for SSO, Web3, contracts & i18n | کیت توسعه TypeScript و viem/wagmi برای SSO، وب۳، قراردادها و زبان متارنگ
- **مسار التسليم GOV-STAGE-11:** مسار قياسي محكوم بالبوابات `PR -> main` (`dokploy_stage_enabled: false`)
- **مستودعات مستوى التحكم الحوكمي:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [الدستور الحي `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **المزودون الأعلى (Upstream):** [`shared-contracts`](https://github.com/WORLD-OF-METARANG/shared-contracts) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core)
- **المستهلكون الأدنى (أقران `LOCKSTEP`):** [`app-reactjs`](https://github.com/WORLD-OF-METARANG/app-reactjs) · [`shop-3d-web`](https://github.com/WORLD-OF-METARANG/shop-3d-web) · [`sso-web`](https://github.com/WORLD-OF-METARANG/sso-web) · [`web-nextjs`](https://github.com/WORLD-OF-METARANG/web-nextjs)
- **الخوارزميات الأساسية المسجلة (`GOV-ALGO-10`):** [`ALG-MFL-09`](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/scripts/sync-contracts.mjs#L1-L77) (main) · [السجل المركزي](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **جدول Google المركزي ذو 10 علامات تبويب (روابط مباشرة للتعليق):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->

</div>
