<!-- METARANG-7LANG-HEADER-START -->
<div dir="ltr" lang="tr-TR" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / shared-sdk" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/shared-sdk" />
  <meta itemprop="programmingLanguage" content="TypeScript, ESM, Web3 Viem/Wagmi SDK" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="tr-TR" />
</div>

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**Resmî Diller (7/7):** [English](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ja.md)
> **Mimari Rol (`frontend-engineering` · `REPO-007`):** **Metarang Açık Kaynak Metaverse** ekosistemi için güçlü tiplenmiş Arbitrum One ABI'lerini, `CanonicalAuthBridge` tiplerini, tarayıcı Web3 çekirdeğini (`viem` + `@wagmi/core` v2 + `ERC-4337/EIP-7702` hazırlığı), `OAuth 2.1 + PKCE (S256)` tabanlı **Zaman Tüneli Tekli Oturum Açma (SSO)** istemcisini ve senkronize 7 dilli yerel ayar kayıt defterini birleştiren resmî sürümlendirilmiş TypeScript SDK'sı (`@world-of-metarang/shared-sdk`).
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `shared-sdk` (`@world-of-metarang/shared-sdk`)

40 depolu **Metarang Açık Kaynak Metaverse** ekosistemi (`GNU AGPL-3.0`) için resmî sürümlendirilmiş paylaşımlı çalışma zamanı SDK'sı. Tarayıcılar, `Next.js Edge Runtime`, `Node.js ESM` ve `Cloudflare Workers (/mcp)` ortamlarında `100M+` eşzamanlı vatandaşa hizmet verecek tamamen durumsuz (`Stateless`) bir istemci çalışma zamanı olarak tasarlanmıştır.

---

## 1. Mimari Rol ve 4B Yönetişim Taksonomisi (4D Taxonomy)

`WORLD-OF-METARANG/shared-sdk` (`REPO-007`), yukarı akış anayasal sözleşme kaynakları (`shared-contracts`, `blockchain-abi`, `i18n-engine`, `sso-core`) ile aşağı akış web portalları ve uç ajanları (`web-nextjs`, `app-reactjs`, `ai-mcp-server`) arasındaki tek tiplenmiş çalışma zamanı adaptörüdür. Aşağıdaki tüm metrikler doğrudan `361c05761616fe150fbbd6cc7e2d6eb4ede317b6` temel commit'ine (`AUDIT-v2026.12.19-R3`) göre doğrulanmıştır.

| Yönetişim Boyutu | Doğrulanmış Değer | Kanonik Referans |
| :--- | :--- | :--- |
| **Depo Kimliği ve Paket** | `REPO-007` · `@world-of-metarang/shared-sdk@1.0.0` (`type: "module"`) | `package.json` |
| **Boyut 1 — Bilim Dalı** | `frontend-engineering` (DNA yerel grubu: `shared-client-runtime-sdk`) | `audit-engine/catalog/index-40-repos.json` |
| **Boyut 2 — Yürütme Düzlemi** | `Web-Portal-SSR-SPA` (Tarayıcı / SSR / Edge için durumsuz ESM çalışma zamanı) | `audit-engine/catalog/index-40-repos.json` |
| **Boyut 3 — Kritiklik Katmanı** | `Tier-1-Mission-Critical` (`tier-1-core-runtime`) | `metarang.dna.json` |
| **Boyut 4 — Denetim Sürümü ve Hazırlık** | `AUDIT-v2026.12.19-R3` · **`93%`** Hazırlık Puanı | `audit-engine` Adli Kasası |
| **Kod Tabanı Ölçümü** | `12` TypeScript kaynak dosyası (`3,292` TS LOC), `1` senkronizasyon betiği (`77` LOC), `1` test paketi (`105` LOC, `5` test) | AST Adli İncelemesi |
| **Dışa Aktarılan Genel API Yüzeyi** | **`5`** ESM alt yol giriş noktası (`.`, `./contracts`, `./web3`, `./sso`, `./i18n`) üzerinden **`47`** güçlü tiplenmiş sembol | `code-graph/snapshots/repos/shared-sdk.symbols.json` |
| **Lisans ve Kod Sahipliği** | `AGPL-3.0-only` · Küresel CODEOWNER `@hosseinqadiri` | `LICENSE`, `.github/CODEOWNERS` |
| **Atomik Kilit Eşleri (`Atomic-Lock Peers`)** | `shared-contracts`, `sso-core`, `app-reactjs`, `web-nextjs`, `ai-mcp-server` | `metarang.dna.json` |

---

## 2. Depolar Arası Mimari ve Yürütme Topolojisi

`shared-sdk` katı tek yönlü sözleşme akışı uygular: ham ABI'ler ve dil tanımları `shared-contracts` içinde normalize edilir, kriptografik SHA-256 özetleriyle (`scripts/sync-contracts.mjs`) doğrulanır ve vatandaşın tarayıcı cüzdanı dışına hiçbir gizli bilgi veya özel anahtar sızdırmadan aşağı akış portalları tarafından tüketilir.

```mermaid
flowchart LR
    subgraph Upstream["Tier-0 Anayasal Kaynaklar"]
        ABI["blockchain-abi\n(11 Legacy ABIs)"]
        I18N["i18n-engine\n(7 Official Locales)"]
        SC["shared-contracts\n(11 ABIs · Protobuf · i18n Manifest)"]
        SSO["sso-core\n(accounts.irpsc.com · OAuth 2.1)"]
    end

    subgraph RuntimeSDK["Tier-1 Çalışma Zamanı SDK (REPO-007)"]
        SDK["@world-of-metarang/shared-sdk\n./contracts · ./web3 · ./sso · ./i18n"]
    end

    subgraph Consumers["Aşağı Akış Tüketiciler ve Ağlar"]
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

### Zaman Tüneli `OAuth 2.1` + Tarayıcı Web3 Yürütme Dizisi

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as Vatandaş Tarayıcısı / Edge İstemcisi
    participant SDK as shared-sdk (./sso + ./web3 + ./contracts)
    participant Wallet as EIP-6963 Tarayıcı Cüzdanı (wagmi v2)
    participant SSO as sso-core (accounts.irpsc.com)
    participant Arb as Arbitrum One Çoklu-RPC Yedekli Ağ

    Citizen->>SDK: generatePkceChallenge()
    SDK-->>Citizen: { codeVerifier (32B), codeChallenge (S256), state (16B) }
    Citizen->>SDK: buildAuthorizationUrl(pkce)
    Citizen->>SSO: Authorize (openid profile citizen:read)
    SSO-->>Citizen: Callback (?code=...&state=...)
    Citizen->>SDK: exchangeAuthorizationCode(code, codeVerifier)
    SDK->>SSO: POST /oauth/token (application/x-www-form-urlencoded)
    SSO-->>SDK: { access_token, refresh_token, citizen_id, sub }
    SDK-->>Citizen: TimeTunnelTokenSet (doğrulanmış HM-xxxxxxx Citizen-ID)
    Citizen->>SDK: createMetarangBrowserWagmiConfig({ ssr: true })
    SDK->>Wallet: EIP-6963 enjekte keşif + localStorage/noopStorage eşitlemesi
    Citizen->>SDK: createMetarangPublicClient(42161) + PSCTokenAbi
    SDK->>Arb: fallback() RPC'leri üzerinden toplu eth_call Multicall
    Arb-->>Citizen: Tiplenmiş zincir üstü Vatandaş Seviyesi ve PSC bakiyesi
```

---

## 3. Kod Tabanı Anatomisi ve Dışa Aktarılan Semboller

Sıkı TypeScript derlemesiyle (`ES2022`, `NodeNext`, `strict: true`, `.d.ts` + kaynak haritaları) üretilen paket, **4 ana alan** ve **5 ESM alt yol giriş noktası** boyunca toplam **47 dışa aktarılan sembol** sunar:

| Modül / Alt Yol | Kaynak Dosyalar (LOC) | Dışa Aktarılan Semboller | Yetenekler ve Tasarım Notları |
| :--- | :--- | :--- | :--- |
| **Kök Giriş (`.`)** | `src/index.ts` (4) | Tüm 47 sembolü yeniden dışa aktarır | `./contracts`, `./web3`, `./sso` ve `./i18n` modüllerini birleştiren kolaylık girişi. En iyi tree-shaking için alt yol içe aktarımları tercih edilmelidir. |
| **Sözleşmeler (`./contracts`)** | `src/contracts/index.ts` (2)<br>`src/contracts/abis.ts` (2,817)<br>`src/contracts/canonicalAuth.ts` (27) | `ARBITRUM_ONE_CHAIN_ID` (`42161`), `ARBITRUM_SEPOLIA_CHAIN_ID` (`421614`), `PSCTokenAbi`, `CitizenLevelCoreAbi`, `LevelKeyNFTAbi`, `LevelRewardNFTAbi`, `BatchUserStorageAbi`, `UniswapV3LiquidityAbi`, `UserStorageAbi`, `WhitelistWithLevelsAdvancedAbi`, `MetarangContractAbis`, `MetarangContractName`, `CitizenIdentityRef`, `StandardStatus`, `VerifyAccessTokenRequest`, `VerifyAccessTokenResponse`, `isValidCitizenId` (`17` sembol) | Derleme zamanında `viem` tip çıkarımı sağlayan `as const` Arbitrum JSON ABI'leri, `CanonicalAuthBridge` (`auth_bridge.proto`) TypeScript yansımaları ve Citizen-ID doğrulayıcısı (`/^HM-\d{4,10}$/i`). |
| **Tarayıcı Web3 (`./web3`)** | `src/web3/index.ts` (3)<br>`src/web3/transports.ts` (70)<br>`src/web3/wagmiConfig.ts` (50)<br>`src/web3/accountAbstraction.ts` (48) | `HyperscaleRpcOptions`, `DEFAULT_ARBITRUM_ONE_RPCS`, `DEFAULT_ARBITRUM_SEPOLIA_RPCS`, `createArbitrumFallbackTransport`, `createMetarangPublicClient`, `MetarangContractAddresses`, `MetarangWagmiConfigOptions`, `createMetarangBrowserWagmiConfig`, `SmartAccountConfig`, `ScopedSessionKeyGrant`, `ENTRYPOINT_V07_ADDRESS`, `createDefaultSmartAccountConfig`, `isSessionKeyActive`, `UserOperationCall` (`14` sembol) | Multicall toplu işlem destekli `viem` çoklu-RPC `fallback()` katmanı (`10_000ms` zaman aşımı, `4_000ms` yoklama), EIP-6963 cüzdan keşifli SSR-güvenli `@wagmi/core` v2 yapılandırması (`injected({ shimDisconnect: true })`) ve `ERC-4337 v0.7` (`0x0000000071727De22E5E9d8BAf0edAc6f37da032`) / `EIP-7702` oturum anahtarı ve Paymaster hazırlığı. |
| **Zaman Tüneli SSO (`./sso`)** | `src/sso/index.ts` (1)<br>`src/sso/timeTunnelClient.ts` (154) | `TIME_TUNNEL_DEFAULT_ISSUER` (`https://accounts.irpsc.com`), `TimeTunnelOAuthConfig`, `PkceChallengePair`, `TimeTunnelTokenSet`, `generatePkceChallenge`, `TimeTunnelSsoClient` (`buildAuthorizationUrl`, `exchangeAuthorizationCode`) (`6` sembol) | Standart Web Crypto API (`crypto.getRandomValues` + `crypto.subtle.digest("SHA-256")`) ve RFC 4648 base64url kodlamasıyla çalışan sıfır bağımlılıklı evrensel OAuth 2.1 + RFC 7636 PKCE (`S256`) istemcisi. Tarayıcı, Next.js Edge ve Cloudflare Workers üzerinde birebir aynı şekilde çalışır. |
| **7 Dilli i18n (`./i18n`)** | `src/i18n/index.ts` (1)<br>`src/i18n/locales.ts` (115) | `LocaleCode`, `LocaleDescriptor`, `SUPPORTED_LOCALES`, `DEFAULT_LOCALE` (`"fa"`), `I18N_BUNDLE_SHA256`, `ABI_BUNDLE_SHA256`, `LOCALE_REGISTRY`, `isSupportedLocale`, `isRtlLocale`, `getLocaleMetadata` (`10` sembol) | `shared-contracts` kaynağından otomatik senkronize edilen BCP-47 etiketli, RTL bayraklı (`fa`, `ar`), SVG bayrak yollu, dil başına `1,819` anahtarlı ve SHA-256 doğrulamalı dondurulmuş (`Object.freeze`) 7 dilli yerel ayar kayıt defteri (`fa`, `en`, `ar`, `ru`, `zh`, `tr`, `ja`). |
| **Araçlar ve Testler** | `scripts/sync-contracts.mjs` (77)<br>`tests/sdk.test.mjs` (105) | CLI kod üretici + 5 `node:test` testi | `src/i18n/locales.ts` dosyasını `../shared-contracts` ile senkronize eder (bağımsız CI ortamında mevcut çıktıyı doğrular) ve derlenmiş `dist/` dışa aktarımlarını test eder. |

---

## 4. Sözleşme, ABI ve SDK Bağlantılarının Doğrulanması

`WORLD-OF-METARANG/shared-contracts`, `WORLD-OF-METARANG/blockchain-abi` ve `WORLD-OF-METARANG/i18n-engine` ile yapılan depolar arası adli doğrulama sonuçları:

| Bağlantı Alanı | Yukarı Akış Kaynağı ve Özet | Mevcut SDK Durumu | Eşitlik Durumu |
| :--- | :--- | :--- | :---: |
| **7 Dilli Kayıt Defteri** | `shared-contracts/i18n/locales-manifest.json` ve `i18n-engine/registry/locales.json` (`1,819` anahtar/dil, `I18N_BUNDLE_SHA256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`) | Birebir 7/7 eşleşme (`fa`, `en`, `ar`, `ru`, `zh`, `tr`, `ja`), varsayılan `fa`, `fa`/`ar` RTL | **%100 Senkronize** |
| **Arbitrum One ABI'leri** | `shared-contracts/abis/index.json` (`blockchain-abi` kaynaklı `11` normalize ABI, `ABI_BUNDLE_SHA256 = cf221a919611fdd4d2733cbad59b95d46368a9d4b2a783ab40ef207900be8e66`) | `ABI_BUNDLE_SHA256` senkronize; `abis.ts` içinde `8` ABI dışa aktarılıyor; kalan `3` ABI (`CitizenLevelsPele`, `LevelAssets1155`, `LevelRewardNFTLegacy`) `MR-SDK-02-ABI-CODEGEN` altında izleniyor | **8/11 Dışa Aktarıldı** |
| **Kanonik Kimlik Proto** | `shared-contracts/proto/canonical/v1/auth_bridge.proto` ve `common.proto` (`7` mesaj) | `4` temel arayüz yansıtıldı (`CitizenIdentityRef`, `StandardStatus`, `VerifyAccessTokenRequest`, `VerifyAccessTokenResponse`); `IntrospectCitizenSession*` ve `PaginationRequest` `MR-SDK-03-SSO-HARDENING` kapsamında | **4/7 Yansıtıldı** |
| **Web3 Çalışma Zamanı** | `@wagmi/core@^2.16.0`, `viem@^2.22.0` (kullanılmayan `wagmi@^2.14.0`, `MR-SDK-04-HYPERSCALE-BUNDLE` ile kaldırılacak) | Arbitrum One (`42161`) & Arbitrum Sepolia (`421614`) Çoklu-RPC Fallback + ERC-4337 v0.7 EntryPoint | **Aktif** |

### Hızlı Kullanım Örneği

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

## 5. Kesin Kurulum, Senkronizasyon, Derleme ve Test Komutları

Tüm doğrulama komutları Node.js `>= 20` üzerinde (Node.js `22` ve TypeScript `^5.7.2` ile test edildi) doğrudan `package.json` üzerinden çalıştırılır:

```bash
# 1. Deterministik temiz bağımlılık kurulumu
npm ci

# 2. Sıkı TypeScript tip denetimi ve lint kapısı
npm run typecheck
npm run lint

# 3. ../shared-contracts üzerinden SHA-256 özetlerini ve 7 dilli manifesti senkronize/doğrula
npm run sync:contracts

# 4. TypeScript ESM + .d.ts bildirimleri + kaynak haritalarını ./dist dizinine derle
npm run build

# 5. Otomatik Node.js test paketini çalıştır (otomatik olarak pretest -> npm run build çalıştırır)
npm test
```

---

## 6. Ortam ve Çalışma Zamanı Yapılandırması

`@world-of-metarang/shared-sdk` **%100 durumsuzdur ve hiçbir gizli ortam değişkeni gerektirmez** (`environment_variable_keys: []`). Tüm çalışma zamanı parametreleri tiplenmiş yapılandırma nesneleri üzerinden açıkça iletilir:

| Yapılandırma Yüzeyi | Varsayılan Değerler ve Davranış Garantileri |
| :--- | :--- |
| **`DEFAULT_ARBITRUM_ONE_RPCS`** | `https://arb1.arbitrum.io/rpc`, `https://arbitrum-one-rpc.publicnode.com`, `https://1rpc.io/arb` (`1M+` CCU kurulumlarında `HyperscaleRpcOptions.arbitrumOneRpcs` ile uç önbellekli kurumsal RPC'ler verilmelidir) |
| **`DEFAULT_ARBITRUM_SEPOLIA_RPCS`** | `https://sepolia-rollup.arbitrum.io/rpc`, `https://arbitrum-sepolia-rpc.publicnode.com` |
| **`TIME_TUNNEL_DEFAULT_ISSUER`** | `https://accounts.irpsc.com` (varsayılan kapsamlar: `["openid", "profile", "citizen:read"]`) |
| **`ENTRYPOINT_V07_ADDRESS`** | `0x0000000071727De22E5E9d8BAf0edAc6f37da032` (HTTPS `bundlerRpcUrl` zorunludur) |
| **SSR Depolama Hidrasyonu** | Tarayıcıda `window.localStorage`, SSR / Edge ortamında otomatik olarak `noopStorage` seçilir |
| **Güvenlik Bağımlılık Geçersiz Kılmaları (`overrides`)** | `package.json` içinde `ws@^8.23.0`, `decode-uri-component@^0.5.1`, `uuid@^13.0.1` ve `zod@^4.6.6` sabitlenmiştir |
| **Otomatik Sürüm Hattı** | `.releaserc.json`, `main` üzerinde `@semantic-release/commit-analyzer`, `@semantic-release/release-notes-generator` ve `@semantic-release/github` ile SemVer sürümleri yayımlar |

---

## 7. `ci-actions@v2` Dörtlü Zorunlu Kalite Kapısı (Zero-Override)

`main` veya `staging` dalını hedefleyen her Pull Request, `.github/workflows/metarang-core.yml` aracılığıyla `WORLD-OF-METARANG/ci-actions@v2` **4 zorunlu istisnasız kapısından** geçer:

1. **`governance` (`reusable-pr-governance.yml@v2`):** `Conventional Commits`, `git commit -s` DCO imzası, geçerli `Citizen-ID` (`HM-xxxxxxx`), bağlı `WORLD-OF-METARANG/task-hub` `Task-UID` ve DCO / `AGPL-3.0` lisans onaylarını zorunlu kılar.
2. **`auto-ci` (`reusable-auto-ci.yml@v2`) ve `domain-pr-gates`:** `npm ci`, `tsc --noEmit`, `npm run build` ve `node --test tests/sdk.test.mjs` adımlarını yürütür.
3. **`security-gate` (`reusable-security-gate.yml@v2`):** `Gitleaks` gizli veri taraması, `Semgrep SAST`, `Trivy` CVE analizi ve 40 karakterlik Action SHA sabitlemesi çalıştırır; satır içi tarayıcı atlatmalarını (`nosemgrep`, `# nosec`, `gitleaks:allow`) yasaklar.
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`):** Kod değişikliklerinin bağlı `task-hub` spesifikasyonuyla uyumunu `gemini-spec-hard-gate` ile doğrular.

> **Aktif Adli Denetim Notu (`MR-SDK-01-CI-GATE-FIX`):** Aşama 0 denetimi `.github/workflows/metarang-core.yml` dosyasında iki P0 iş akışı iyileştirmesi tespit etmiştir (55. satırdaki tek süslü parantez `${ secrets.GEMINI_API_KEY }` ve 37. satırda sıralı yapay zekâ kuyruklaması için `ai-spec-gate.needs` listesine `security-gate` eklenmesi); ayrıntılar `audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md` dosyasındadır.

---

## 8. `task-hub` Issue-First İş Akışı ve XP Katkı Atfı

`main` dalına doğrudan commit yasaktır. Tüm mühendislik, güvenlik ve dokümantasyon katkıları, **XP Katkı Defteri ve Uluslararası Özgeçmiş** kayıtlarına işlenmek üzere Issue-First protokolünü izler:

1. **Onaylı Görev Üstlenin:** [`WORLD-OF-METARANG/task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) içinde geçerli `METARANG-HUB-META` bloğuna sahip aktif bir `Task-UID` ile başlayın (örn. `EP-02-SDK`, `MR-README-01-WAVE1` / `task-hub#98` veya `MR-README-00-INTEL-MESH` / `task-hub#100`).
2. **Depolar Arası Etki Yarıçapını Doğrulayın:** Herhangi bir dışa aktarılan sembolü değiştirmeden önce `AGENTS.md`, `GEMINI.md` ve `WORLD-OF-METARANG/code-graph` (`snapshots/repos/shared-sdk.symbols.json`) kayıtlarını inceleyerek `shared-contracts`, `sso-core`, `web-nextjs`, `app-reactjs` ve `ai-mcp-server` üzerindeki etkiyi kontrol edin.
3. **DCO İmzalı Commit ve İki Dilli Teslim:** Her commit'i `git commit -s` ile imzalayın, teslimatları `docs/tasks/<TASK-UID>/README.md` dosyasında İngilizce + Farsça belgeleyin, 7 dilli `README.md` eşitliğini koruyun ve PR açıklamasında `Task-UID`, `Citizen-ID` ile `Closes WORLD-OF-METARANG/shared-sdk#<issue>` satırlarını belirtin.
4. **Yönetişim Kasası Bağlantıları:**
   - Adli Teknik Dosya: [`audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md)
   - AST Sembol Anlık Görüntüsü: [`code-graph/snapshots/repos/shared-sdk.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/shared-sdk.symbols.json)
   - Yönetici Mimari Şartı: [`executive-specs/architecture/dossiers/frontend-engineering/shared-sdk-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/frontend-engineering/shared-sdk-charter.md)
   - GEO Yapay Zekâ Dizin Dosyası: [`metarang-media/geo-dossiers/shared-sdk.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/shared-sdk.md)

---

<!-- METARANG-GOV-GRAPH:START -->
## Canlı Yönetişim, Çapraz Depo Topolojisi ve Master Sheet Grafiği

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **Resmî Rol ve Mimari Katman:** `shared-sdk` · `core` / `shared-client-runtime-sdk` (`ci_profile: ts-go-web3-viem`) — Strict ESM TypeScript & viem/wagmi client SDK for SSO, Web3, contracts & i18n | کیت توسعه TypeScript و viem/wagmi برای SSO، وب۳، قراردادها و زبان متارنگ
- **GOV-STAGE-11 Teslimat Hattı:** Standart yönetişim kapılı `PR -> main` (`dokploy_stage_enabled: false`)
- **Yönetişim Kontrol Düzlemi Depoları:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Yaşayan Anayasa `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Üst Akış Sağlayıcılar:** [`shared-contracts`](https://github.com/WORLD-OF-METARANG/shared-contracts) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core)
- **Alt Akış Tüketiciler (`LOCKSTEP` Eşleri):** [`app-reactjs`](https://github.com/WORLD-OF-METARANG/app-reactjs) · [`shop-3d-web`](https://github.com/WORLD-OF-METARANG/shop-3d-web) · [`sso-web`](https://github.com/WORLD-OF-METARANG/sso-web) · [`web-nextjs`](https://github.com/WORLD-OF-METARANG/web-nextjs)
- **Kataloglanmış Çekirdek Algoritmalar (`GOV-ALGO-10`):** [`ALG-MFL-09`](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/scripts/sync-contracts.mjs#L1-L77) (main) · [Merkezî Kayıt Defteri](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Canlı 10 Sekmeli Master Google Sheet (Herkese Açık Yorumcu Bağlantıları):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
