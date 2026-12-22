<!-- METARANG-7LANG-HEADER-START -->
<div dir="ltr" lang="ru-RU" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / shared-sdk" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/shared-sdk" />
  <meta itemprop="programmingLanguage" content="TypeScript, ESM, Web3 Viem/Wagmi SDK" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ru-RU" />
</div>

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**Официальные языки (7/7):** [English](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ja.md)
> **Архитектурная роль (`frontend-engineering` · `REPO-007`):** Официальный версионированный TypeScript SDK (`@world-of-metarang/shared-sdk`), объединяющий типизированные ABI Arbitrum One, типы `CanonicalAuthBridge`, браузерное ядро Web3 (`viem` + `@wagmi/core` v2 + готовность к `ERC-4337/EIP-7702`), **Единый вход «Туннель времени» (SSO)** на базе `OAuth 2.1 + PKCE (S256)` и синхронизированный реестр 7 официальных локалей **Метавселенной Метаранг**.
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `shared-sdk` (`@world-of-metarang/shared-sdk`)

Официальный версионированный общий runtime SDK для 40-репозиторной открытой экосистемы **Метавселенной Метаранг** (`GNU AGPL-3.0`), спроектированный как полностью stateless клиентская среда исполнения для `100M+` одновременных граждан в браузерах, `Next.js Edge Runtime`, `Node.js ESM` и `Cloudflare Workers (/mcp)`.

---

## 1. Архитектурная роль и 4D-таксономия управления

Репозиторий **`WORLD-OF-METARANG/shared-sdk`** (`REPO-007`) выступает единым типизированным адаптером исполнения между вышестоящими конституционными источниками контрактов (`shared-contracts`, `blockchain-abi`, `i18n-engine`, `sso-core`) и нижестоящими веб-порталами и edge-агентами (`web-nextjs`, `app-reactjs`, `ai-mcp-server`). Все метрики ниже верифицированы напрямую по базовому коммиту `361c05761616fe150fbbd6cc7e2d6eb4ede317b6` (`AUDIT-v2026.12.19-R3`).

| Измерение управления | Верифицированное значение | Канонический источник |
| :--- | :--- | :--- |
| **ID репозитория и пакет** | `REPO-007` · `@world-of-metarang/shared-sdk@1.0.0` (`type: "module"`) | `package.json` |
| **Измерение 1 — Научная ветвь** | `frontend-engineering` (локальная группа DNA: `shared-client-runtime-sdk`) | `audit-engine/catalog/index-40-repos.json` |
| **Измерение 2 — Плоскость исполнения** | `Web-Portal-SSR-SPA` (stateless ESM runtime для браузера / SSR / Edge) | `audit-engine/catalog/index-40-repos.json` |
| **Измерение 3 — Уровень критичности** | `Tier-1-Mission-Critical` (`tier-1-core-runtime`) | `metarang.dna.json` |
| **Измерение 4 — Версия аудита и готовность** | `AUDIT-v2026.12.19-R3` · индекс готовности **`93%`** | Хранилище аудита `audit-engine` |
| **Объём кодовой базы** | `12` исходных файлов TypeScript (`3,292` строк TS), `1` скрипт синхронизации (`77` строк), `1` набор тестов (`105` строк, `5` тестов) | Инспекция AST исходного кода |
| **Публичный API (экспортируемые символы)** | **`47`** строго типизированных символов через **`5`** ESM subpath-точек входа (`.`, `./contracts`, `./web3`, `./sso`, `./i18n`) | `code-graph/snapshots/repos/shared-sdk.symbols.json` |
| **Лицензия и владение кодом** | `AGPL-3.0-only` · глобальный CODEOWNER `@hosseinqadiri` | `LICENSE`, `.github/CODEOWNERS` |
| **Атомарно связанные узлы (`Atomic-Lock Peers`)** | `shared-contracts`, `sso-core`, `app-reactjs`, `web-nextjs`, `ai-mcp-server` | `metarang.dna.json` |

---

## 2. Межрепозиторная архитектура и топология исполнения

`shared-sdk` обеспечивает строгий однонаправленный поток контрактов: исходные ABI и описания локалей нормализуются в `shared-contracts`, верифицируются криптографическими дайджестами SHA-256 (`scripts/sync-contracts.mjs`) и потребляются нижестоящими порталами без утечки секретов или приватных ключей за пределы браузерного кошелька гражданина.

```mermaid
flowchart LR
    subgraph Upstream["Конституционные источники Tier-0"]
        ABI["blockchain-abi\n(11 Legacy ABIs)"]
        I18N["i18n-engine\n(7 Official Locales)"]
        SC["shared-contracts\n(11 ABIs · Protobuf · i18n Manifest)"]
        SSO["sso-core\n(accounts.irpsc.com · OAuth 2.1)"]
    end

    subgraph RuntimeSDK["Runtime SDK уровня Tier-1 (REPO-007)"]
        SDK["@world-of-metarang/shared-sdk\n./contracts · ./web3 · ./sso · ./i18n"]
    end

    subgraph Consumers["Нижестоящие потребители и сети"]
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

### Последовательность работы «Туннель времени» (`OAuth 2.1`) и браузерного Web3

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as Браузер гражданина / Edge-клиент
    participant SDK as shared-sdk (./sso + ./web3 + ./contracts)
    participant Wallet as Браузерный кошелёк EIP-6963 (wagmi v2)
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
    SDK-->>Citizen: TimeTunnelTokenSet (проверенный Citizen-ID HM-xxxxxxx)
    Citizen->>SDK: createMetarangBrowserWagmiConfig({ ssr: true })
    SDK->>Wallet: Обнаружение EIP-6963 + гидратация localStorage/noopStorage
    Citizen->>SDK: createMetarangPublicClient(42161) + PSCTokenAbi
    SDK->>Arb: Пакетные вызовы eth_call Multicall через fallback() RPC
    Arb-->>Citizen: Типизированный уровень гражданина и баланс PSC в блокчейне
```

---

## 3. Анатомия кодовой базы и экспортируемые символы

Пакет компилируется в строгом режиме TypeScript (`ES2022`, `NodeNext`, `strict: true`, `.d.ts` + карты исходного кода) и предоставляет **4 основных домена** и **5 ESM subpath-точек входа** с общим числом **47 экспортируемых символов**:

| Модуль / Subpath | Исходные файлы (LOC) | Экспортируемые символы | Возможности и архитектурные детали |
| :--- | :--- | :--- | :--- |
| **Корневой barrel (`.`)** | `src/index.ts` (4) | Реэкспорт всех 47 символов | Единая точка входа для `./contracts`, `./web3`, `./sso` и `./i18n`. Для оптимального tree-shaking в бандлерах рекомендуется импорт через конкретные subpath-модули. |
| **Контракты (`./contracts`)** | `src/contracts/index.ts` (2)<br>`src/contracts/abis.ts` (2,817)<br>`src/contracts/canonicalAuth.ts` (27) | `ARBITRUM_ONE_CHAIN_ID` (`42161`), `ARBITRUM_SEPOLIA_CHAIN_ID` (`421614`), `PSCTokenAbi`, `CitizenLevelCoreAbi`, `LevelKeyNFTAbi`, `LevelRewardNFTAbi`, `BatchUserStorageAbi`, `UniswapV3LiquidityAbi`, `UserStorageAbi`, `WhitelistWithLevelsAdvancedAbi`, `MetarangContractAbis`, `MetarangContractName`, `CitizenIdentityRef`, `StandardStatus`, `VerifyAccessTokenRequest`, `VerifyAccessTokenResponse`, `isValidCitizenId` (`17` символов) | Строго типизированные `as const` JSON ABI Arbitrum для вывода типов `viem` на этапе компиляции, а также TypeScript-зеркало `CanonicalAuthBridge` (`auth_bridge.proto`) и проверка Citizen-ID (`/^HM-\d{4,10}$/i`). |
| **Браузерный Web3 (`./web3`)** | `src/web3/index.ts` (3)<br>`src/web3/transports.ts` (70)<br>`src/web3/wagmiConfig.ts` (50)<br>`src/web3/accountAbstraction.ts` (48) | `HyperscaleRpcOptions`, `DEFAULT_ARBITRUM_ONE_RPCS`, `DEFAULT_ARBITRUM_SEPOLIA_RPCS`, `createArbitrumFallbackTransport`, `createMetarangPublicClient`, `MetarangContractAddresses`, `MetarangWagmiConfigOptions`, `createMetarangBrowserWagmiConfig`, `SmartAccountConfig`, `ScopedSessionKeyGrant`, `ENTRYPOINT_V07_ADDRESS`, `createDefaultSmartAccountConfig`, `isSessionKeyActive`, `UserOperationCall` (`14` символов) | Мульти-RPC транспорты `viem` `fallback()` с пакетным Multicall (таймаут `10_000ms`, опрос `4_000ms`), SSR-безопасная конфигурация `@wagmi/core` v2 с автообнаружением кошельков EIP-6963 (`injected({ shimDisconnect: true })`) и готовность к `ERC-4337 v0.7` (`0x0000000071727De22E5E9d8BAf0edAc6f37da032`) / `EIP-7702` для сессионных ключей и Paymaster. |
| **Туннель времени SSO (`./sso`)** | `src/sso/index.ts` (1)<br>`src/sso/timeTunnelClient.ts` (154) | `TIME_TUNNEL_DEFAULT_ISSUER` (`https://accounts.irpsc.com`), `TimeTunnelOAuthConfig`, `PkceChallengePair`, `TimeTunnelTokenSet`, `generatePkceChallenge`, `TimeTunnelSsoClient` (`buildAuthorizationUrl`, `exchangeAuthorizationCode`) (`6` символов) | Универсальный клиент OAuth 2.1 + RFC 7636 PKCE (`S256`) без внешних зависимостей, использующий стандартный Web Crypto API (`crypto.getRandomValues` + `crypto.subtle.digest("SHA-256")`) и RFC 4648 base64url. Одинаково работает в браузерах, Next.js Edge и Cloudflare Workers. |
| **7-язычная i18n (`./i18n`)** | `src/i18n/index.ts` (1)<br>`src/i18n/locales.ts` (115) | `LocaleCode`, `LocaleDescriptor`, `SUPPORTED_LOCALES`, `DEFAULT_LOCALE` (`"fa"`), `I18N_BUNDLE_SHA256`, `ABI_BUNDLE_SHA256`, `LOCALE_REGISTRY`, `isSupportedLocale`, `isRtlLocale`, `getLocaleMetadata` (`10` символов) | Замороженный (`Object.freeze`) реестр 7 локалей (`fa`, `en`, `ar`, `ru`, `zh`, `tr`, `ja`) с тегами BCP-47, флагами RTL (`fa`, `ar`), путями к SVG-флагам, `1,819` ключами на локаль и SHA-256 хешами, автоматически синхронизируемыми из `shared-contracts`. |
| **Инструменты и тесты** | `scripts/sync-contracts.mjs` (77)<br>`tests/sdk.test.mjs` (105) | CLI-кодогенератор + 5 тестов `node:test` | Синхронизирует `src/i18n/locales.ts` с `../shared-contracts` (с автономной проверкой в CI) и проверяет скомпилированные экспорты `dist/`. |

---

## 4. Верификация контрактов, ABI и привязок SDK

Межрепозиторная сверка с `WORLD-OF-METARANG/shared-contracts`, `WORLD-OF-METARANG/blockchain-abi` и `WORLD-OF-METARANG/i18n-engine` подтверждает:

| Область привязки | Вышестоящий источник и хеш | Текущее состояние SDK | Статус паритета |
| :--- | :--- | :--- | :---: |
| **Реестр 7 локалей** | `shared-contracts/i18n/locales-manifest.json` и `i18n-engine/registry/locales.json` (`1,819` ключей/локаль, `I18N_BUNDLE_SHA256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`) | Точное совпадение 7/7 (`fa`, `en`, `ar`, `ru`, `zh`, `tr`, `ja`), `fa` по умолчанию, RTL для `fa`/`ar` | **100% синхронизировано** |
| **ABI Arbitrum One** | `shared-contracts/abis/index.json` (`11` нормализованных ABI из `blockchain-abi`, `ABI_BUNDLE_SHA256 = cf221a919611fdd4d2733cbad59b95d46368a9d4b2a783ab40ef207900be8e66`) | `ABI_BUNDLE_SHA256` синхронизирован; в `abis.ts` экспортировано `8` ABI; `3` недостающих контракта (`CitizenLevelsPele`, `LevelAssets1155`, `LevelRewardNFTLegacy`) отслеживаются в `MR-SDK-02-ABI-CODEGEN` | **Экспортировано 8/11** |
| **Protobuf аутентификации** | `shared-contracts/proto/canonical/v1/auth_bridge.proto` и `common.proto` (`7` сообщений) | Отражены `4` базовых интерфейса (`CitizenIdentityRef`, `StandardStatus`, `VerifyAccessTokenRequest`, `VerifyAccessTokenResponse`); `IntrospectCitizenSession*` и `PaginationRequest` запланированы в `MR-SDK-03-SSO-HARDENING` | **Отражено 4/7** |
| **Стек Web3** | `@wagmi/core@^2.16.0`, `viem@^2.22.0` (неиспользуемая зависимость `wagmi@^2.14.0` удаляется в `MR-SDK-04-HYPERSCALE-BUNDLE`) | Arbitrum One (`42161`) и Arbitrum Sepolia (`421614`) с Multi-RPC Fallback и ERC-4337 v0.7 EntryPoint | **Активен** |

### Быстрый пример использования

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

## 5. Точные команды установки, синхронизации, сборки и тестирования

Все команды проверки запускаются напрямую из `package.json` на Node.js `>= 20` (протестировано на Node.js `22` и TypeScript `^5.7.2`):

```bash
# 1. Детерминированная чистая установка зависимостей
npm ci

# 2. Строгая проверка типов TypeScript и линт-шлюз
npm run typecheck
npm run lint

# 3. Синхронизация / верификация SHA-256 дайджестов и манифеста 7 локалей из ../shared-contracts
npm run sync:contracts

# 4. Компиляция TypeScript ESM + деклараций .d.ts + source maps в ./dist
npm run build

# 5. Запуск автотестов Node.js (автоматически вызывает pretest -> npm run build)
npm test
```

---

## 6. Переменные окружения и конфигурация среды исполнения

`@world-of-metarang/shared-sdk` **на 100% stateless и не требует секретных переменных окружения** (`environment_variable_keys: []`). Все параметры передаются явно через типизированные объекты конфигурации, гарантируя идентичную безопасную работу в браузерах, SSR и Edge Workers:

| Поверхность конфигурации | Значения по умолчанию и гарантии поведения |
| :--- | :--- |
| **`DEFAULT_ARBITRUM_ONE_RPCS`** | `https://arb1.arbitrum.io/rpc`, `https://arbitrum-one-rpc.publicnode.com`, `https://1rpc.io/arb` (для нагрузок `1M+` CCU переопределяйте через `HyperscaleRpcOptions.arbitrumOneRpcs` на edge-кэшированные корпоративные RPC) |
| **`DEFAULT_ARBITRUM_SEPOLIA_RPCS`** | `https://sepolia-rollup.arbitrum.io/rpc`, `https://arbitrum-sepolia-rpc.publicnode.com` |
| **`TIME_TUNNEL_DEFAULT_ISSUER`** | `https://accounts.irpsc.com` (scopes по умолчанию: `["openid", "profile", "citizen:read"]`) |
| **`ENTRYPOINT_V07_ADDRESS`** | `0x0000000071727De22E5E9d8BAf0edAc6f37da032` (требует HTTPS в `bundlerRpcUrl`) |
| **SSR-гидратация хранилища** | Автоматический выбор `window.localStorage` в браузере и `noopStorage` в SSR / Edge |
| **Защитные overrides зависимостей** | В `package.json` зафиксированы `ws@^8.23.0`, `decode-uri-component@^0.5.1`, `uuid@^13.0.1` и `zod@^4.6.6` |
| **Автоматический релизный конвейер** | `.releaserc.json` публикует SemVer-релизы с `main` через `@semantic-release/commit-analyzer`, `@semantic-release/release-notes-generator` и `@semantic-release/github` |

---

## 7. Четыре обязательных шлюза `ci-actions@v2` (Zero-Override)

Каждый Pull Request в ветки `main` или `staging` контролируется рабочим процессом `.github/workflows/metarang-core.yml`, вызывающим `WORLD-OF-METARANG/ci-actions@v2` через **4 обязательных шлюза без исключений**:

1. **`governance` (`reusable-pr-governance.yml@v2`):** Проверяет `Conventional Commits`, DCO-подпись `git commit -s`, валидный `Citizen-ID` (`HM-xxxxxxx`), привязку к `Task-UID` в `WORLD-OF-METARANG/task-hub` и согласие с лицензией `AGPL-3.0`.
2. **`auto-ci` (`reusable-auto-ci.yml@v2`) и `domain-pr-gates`:** Выполняет `npm ci`, `tsc --noEmit`, `npm run build` и `node --test tests/sdk.test.mjs`.
3. **`security-gate` (`reusable-security-gate.yml@v2`):** Запускает сканирование секретов `Gitleaks`, `Semgrep SAST`, `Trivy`, контроль 40-символьного SHA-пиннинга Actions и запрещает встроенные обходы сканеров (`nosemgrep`, `# nosec`, `gitleaks:allow`).
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`):** Проверяет соответствие реализации спецификации связанной задачи в `task-hub` (`gemini-spec-hard-gate`).

> **Активная заметка аудита (`MR-SDK-01-CI-GATE-FIX`):** Пилотный аудит этапа 0 выявил две P0-проблемы в `.github/workflows/metarang-core.yml` (одинарные фигурные скобки `${ secrets.GEMINI_API_KEY }` в строке 55 и отсутствие `security-gate` в `ai-spec-gate.needs` в строке 37 для последовательной очереди ИИ), зафиксированные в `audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md`.

---

## 8. Issue-First процесс в `task-hub` и учёт баллов XP

Прямые коммиты в `main` запрещены. Все инженерные, защитные и документационные изменения проходят через протокол Issue-First для начисления верифицированных баллов в **Реестр опыта XP и международного резюме**:

1. **Выбор утверждённой задачи:** Начните с активного `Task-UID` в [`WORLD-OF-METARANG/task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) (например, эпик `EP-02-SDK`, `MR-README-01-WAVE1` / `task-hub#98` или `MR-README-00-INTEL-MESH` / `task-hub#100`) с валидным блоком `METARANG-HUB-META`.
2. **Анализ радиуса поражения (Blast-Radius):** Перед изменением экспортируемых символов изучите `AGENTS.md`, `GEMINI.md` и снимок `WORLD-OF-METARANG/code-graph` (`snapshots/repos/shared-sdk.symbols.json`) для оценки влияния на `shared-contracts`, `sso-core`, `web-nextjs`, `app-reactjs` и `ai-mcp-server`.
3. **Коммит с DCO и двуязычная передача:** Подписывайте каждый коммит (`git commit -s`), оформляйте двуязычную (английский + персидский) документацию в `docs/tasks/<TASK-UID>/README.md`, поддерживайте паритет 7 языков `README.md` и указывайте `Task-UID`, `Citizen-ID` и `Closes WORLD-OF-METARANG/shared-sdk#<issue>` в описании PR.
4. **Ссылки на хранилища управления:**
   - Криминалистическое досье: [`audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md)
   - Снимок AST-символов: [`code-graph/snapshots/repos/shared-sdk.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/shared-sdk.symbols.json)
   - Исполнительный архитектурный устав: [`executive-specs/architecture/dossiers/frontend-engineering/shared-sdk-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/frontend-engineering/shared-sdk-charter.md)
   - GEO-досье для ИИ-поиска: [`metarang-media/geo-dossiers/shared-sdk.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/shared-sdk.md)

---

<!-- METARANG-GOV-GRAPH:START -->
## Живой граф управления, межрепозиторной топологии и Master Sheet

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **Каноническая роль и слой:** `shared-sdk` · `core` / `shared-client-runtime-sdk` (`ci_profile: ts-go-web3-viem`) — Strict ESM TypeScript & viem/wagmi client SDK for SSO, Web3, contracts & i18n | کیت توسعه TypeScript و viem/wagmi برای SSO، وب۳، قراردادها و زبان متارنگ
- **Маршрут доставки GOV-STAGE-11:** Стандартный защищённый `PR -> main` (`dokploy_stage_enabled: false`)
- **Репозитории плоскости управления:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Живая Конституция `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Поставщики вверх по потоку (Upstream):** [`shared-contracts`](https://github.com/WORLD-OF-METARANG/shared-contracts) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core)
- **Потребители вниз по потоку (`LOCKSTEP`):** [`app-reactjs`](https://github.com/WORLD-OF-METARANG/app-reactjs) · [`shop-3d-web`](https://github.com/WORLD-OF-METARANG/shop-3d-web) · [`sso-web`](https://github.com/WORLD-OF-METARANG/sso-web) · [`web-nextjs`](https://github.com/WORLD-OF-METARANG/web-nextjs)
- **Каталогизированные алгоритмы ядра (`GOV-ALGO-10`):** [`ALG-MFL-09`](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/scripts/sync-contracts.mjs#L1-L77) (main) · [Центральный реестр](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Единая таблица Master Google Sheet (10 вкладок, публичные ссылки):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
