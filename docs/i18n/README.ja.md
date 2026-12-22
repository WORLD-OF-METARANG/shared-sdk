<!-- METARANG-7LANG-HEADER-START -->
<div dir="ltr" lang="ja-JP" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / shared-sdk" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/shared-sdk" />
  <meta itemprop="programmingLanguage" content="TypeScript, ESM, Web3 Viem/Wagmi SDK" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ja-JP" />
</div>

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**公式言語 (7/7):** [English](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/docs/i18n/README.ja.md)
> **アーキテクチャ上の役割 (`frontend-engineering` · `REPO-007`):** **Metarang オープンソースメタバース**向けに、型付き Arbitrum One ABI、`CanonicalAuthBridge` 型定義、ブラウザ Web3 コア（`viem` + `@wagmi/core` v2 + `ERC-4337/EIP-7702` 対応準備）、`OAuth 2.1 + PKCE (S256)` ベースの**タイムトンネル統合認証 (Time-Tunnel SSO)**、および同期済み7言語ロケールレジストリを統合する公式バージョン管理 TypeScript ランタイム SDK（`@world-of-metarang/shared-sdk`）。
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `shared-sdk` (`@world-of-metarang/shared-sdk`)

40リポジトリで構成される **Metarang オープンソースメタバース** エコシステム（`GNU AGPL-3.0`）の公式バージョン管理共有ランタイム SDK です。ブラウザ、`Next.js Edge Runtime`、`Node.js ESM`、`Cloudflare Workers (/mcp)` 全体で `100M+` 同時接続市民に耐える完全ステートレス（`Stateless`）クライアントランタイムとして設計されています。

---

## 1. アーキテクチャ上の役割と4次元ガバナンス分類（4D Taxonomy）

`WORLD-OF-METARANG/shared-sdk`（`REPO-007`）は、上流の憲章的コントラクトソース（`shared-contracts`、`blockchain-abi`、`i18n-engine`、`sso-core`）と、下流の Web ポータルおよびエッジエージェント（`web-nextjs`、`app-reactjs`、`ai-mcp-server`）を結ぶ単一の型付きランタイムアダプタです。以下の全指標はベースラインコミット `361c05761616fe150fbbd6cc7e2d6eb4ede317b6`（`AUDIT-v2026.12.19-R3`）から直接検証されています。

| ガバナンス次元 | 検証済み実測値 | 正規リファレンス |
| :--- | :--- | :--- |
| **リポジトリ ID・パッケージ** | `REPO-007` · `@world-of-metarang/shared-sdk@1.0.0`（`type: "module"`） | `package.json` |
| **次元 1 — 科学ブランチ** | `frontend-engineering`（DNA ローカル分類: `shared-client-runtime-sdk`） | `audit-engine/catalog/index-40-repos.json` |
| **次元 2 — 実行プレーン** | `Web-Portal-SSR-SPA`（ブラウザ / SSR / Edge 向けステートレス ESM ランタイム） | `audit-engine/catalog/index-40-repos.json` |
| **次元 3 — 重要度ティア** | `Tier-1-Mission-Critical`（`tier-1-core-runtime`） | `metarang.dna.json` |
| **次元 4 — 監査バージョン・準備度** | `AUDIT-v2026.12.19-R3` · 準備度スコア **`93%`** | `audit-engine` フォレンジック保管庫 |
| **コードベース規模** | TypeScript ソース `12` ファイル（`3,292` TS LOC）、同期スクリプト `1` 件（`77` LOC）、テストスイート `1` 件（`105` LOC、`5` テスト） | AST ソースコード監査 |
| **公開 API エクスポート面** | **`5`** 個の ESM サブパスエントリ（`.`、`./contracts`、`./web3`、`./sso`、`./i18n`）から **`47`** 個の厳密型シンボルを公開 | `code-graph/snapshots/repos/shared-sdk.symbols.json` |
| **ライセンス・コード所有権** | `AGPL-3.0-only` · グローバル CODEOWNER `@hosseinqadiri` | `LICENSE`、`.github/CODEOWNERS` |
| **アトミックロック連携先 (`Atomic-Lock Peers`)** | `shared-contracts`、`sso-core`、`app-reactjs`、`web-nextjs`、`ai-mcp-server` | `metarang.dna.json` |

---

## 2. クロスリポジトリ・アーキテクチャと実行トポロジ

`shared-sdk` は厳格な単方向コントラクトフローを強制します。生の ABI とロケール定義は `shared-contracts` で正規化され、`scripts/sync-contracts.mjs` による SHA-256 暗号ハッシュ検証を経て SDK に統合され、市民のブラウザウォレット外へ秘密鍵やシークレットを一切漏洩させずに下流ポータルから利用されます。

```mermaid
flowchart LR
    subgraph Upstream["Tier-0 憲章的コントラクトソース"]
        ABI["blockchain-abi\n(11 Legacy ABIs)"]
        I18N["i18n-engine\n(7 Official Locales)"]
        SC["shared-contracts\n(11 ABIs · Protobuf · i18n Manifest)"]
        SSO["sso-core\n(accounts.irpsc.com · OAuth 2.1)"]
    end

    subgraph RuntimeSDK["Tier-1 ランタイム SDK (REPO-007)"]
        SDK["@world-of-metarang/shared-sdk\n./contracts · ./web3 · ./sso · ./i18n"]
    end

    subgraph Consumers["下流コンシューマおよびネットワーク"]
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

### タイムトンネル統合認証（`OAuth 2.1`）＋ブラウザ Web3 実行シーケンス

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as 市民ブラウザ / エッジクライアント
    participant SDK as shared-sdk (./sso + ./web3 + ./contracts)
    participant Wallet as EIP-6963 ブラウザウォレット (wagmi v2)
    participant SSO as sso-core (accounts.irpsc.com)
    participant Arb as Arbitrum One マルチ RPC フォールバック

    Citizen->>SDK: generatePkceChallenge()
    SDK-->>Citizen: { codeVerifier (32B), codeChallenge (S256), state (16B) }
    Citizen->>SDK: buildAuthorizationUrl(pkce)
    Citizen->>SSO: Authorize (openid profile citizen:read)
    SSO-->>Citizen: Callback (?code=...&state=...)
    Citizen->>SDK: exchangeAuthorizationCode(code, codeVerifier)
    SDK->>SSO: POST /oauth/token (application/x-www-form-urlencoded)
    SSO-->>SDK: { access_token, refresh_token, citizen_id, sub }
    SDK-->>Citizen: TimeTunnelTokenSet (検証済み HM-xxxxxxx Citizen-ID)
    Citizen->>SDK: createMetarangBrowserWagmiConfig({ ssr: true })
    SDK->>Wallet: EIP-6963 自動検出 + localStorage/noopStorage ハイドレーション
    Citizen->>SDK: createMetarangPublicClient(42161) + PSCTokenAbi
    SDK->>Arb: fallback() RPC 経由での eth_call Multicall バッチ実行
    Arb-->>Citizen: 型付きオンチェーン市民レベルおよび PSC 残高
```

---

## 3. コードベース構造とエクスポートシンボル一覧

厳格な TypeScript 設定（`ES2022`、`NodeNext`、`strict: true`、`.d.ts` およびソースマップ出力）でビルドされ、**4つの主要ドメイン**と **5つの ESM サブパスエントリ**から合計 **47シンボル** を提供します。

| モジュール / サブパス | ソースファイル (LOC) | エクスポートシンボル | 機能と設計上の要点 |
| :--- | :--- | :--- | :--- |
| **ルートバレル (`.`)** | `src/index.ts` (4) | 全47シンボルを再エクスポート | `./contracts`、`./web3`、`./sso`、`./i18n` を集約するエントリポイント。バンドラの Tree-Shaking 最適化にはサブパス直接インポートを推奨。 |
| **コントラクト (`./contracts`)** | `src/contracts/index.ts` (2)<br>`src/contracts/abis.ts` (2,817)<br>`src/contracts/canonicalAuth.ts` (27) | `ARBITRUM_ONE_CHAIN_ID` (`42161`)、`ARBITRUM_SEPOLIA_CHAIN_ID` (`421614`)、`PSCTokenAbi`、`CitizenLevelCoreAbi`、`LevelKeyNFTAbi`、`LevelRewardNFTAbi`、`BatchUserStorageAbi`、`UniswapV3LiquidityAbi`、`UserStorageAbi`、`WhitelistWithLevelsAdvancedAbi`、`MetarangContractAbis`、`MetarangContractName`、`CitizenIdentityRef`、`StandardStatus`、`VerifyAccessTokenRequest`、`VerifyAccessTokenResponse`、`isValidCitizenId` (`17` シンボル) | `viem` のコンパイル時型推論を有効にする `as const` 宣言の Arbitrum JSON ABI、`CanonicalAuthBridge`（`auth_bridge.proto`）の TypeScript ミラー型、および Citizen-ID 正規表現検証（`/^HM-\d{4,10}$/i`）。 |
| **ブラウザ Web3 (`./web3`)** | `src/web3/index.ts` (3)<br>`src/web3/transports.ts` (70)<br>`src/web3/wagmiConfig.ts` (50)<br>`src/web3/accountAbstraction.ts` (48) | `HyperscaleRpcOptions`、`DEFAULT_ARBITRUM_ONE_RPCS`、`DEFAULT_ARBITRUM_SEPOLIA_RPCS`、`createArbitrumFallbackTransport`、`createMetarangPublicClient`、`MetarangContractAddresses`、`MetarangWagmiConfigOptions`、`createMetarangBrowserWagmiConfig`、`SmartAccountConfig`、`ScopedSessionKeyGrant`、`ENTRYPOINT_V07_ADDRESS`、`createDefaultSmartAccountConfig`、`isSessionKeyActive`、`UserOperationCall` (`14` シンボル) | Multicall バッチ対応の `viem` マルチ RPC `fallback()` トランスポート（タイムアウト `10_000ms`、ポーリング `4_000ms`）、EIP-6963 マルチウォレット検出付き SSR 対応 `@wagmi/core` v2 設定（`injected({ shimDisconnect: true })`）、および `ERC-4337 v0.7`（`0x0000000071727De22E5E9d8BAf0edAc6f37da032`）/ `EIP-7702` セッションキー＆Paymaster 準備ヘルパー。 |
| **タイムトンネル SSO (`./sso`)** | `src/sso/index.ts` (1)<br>`src/sso/timeTunnelClient.ts` (154) | `TIME_TUNNEL_DEFAULT_ISSUER` (`https://accounts.irpsc.com`)、`TimeTunnelOAuthConfig`、`PkceChallengePair`、`TimeTunnelTokenSet`、`generatePkceChallenge`、`TimeTunnelSsoClient`（メソッド: `buildAuthorizationUrl`、`exchangeAuthorizationCode`）（`6` シンボル） | 標準 Web Crypto API（`crypto.getRandomValues` + `crypto.subtle.digest("SHA-256")`）と RFC 4648 base64url エンコーダのみで実装されたゼロ依存 OAuth 2.1 + RFC 7636 PKCE (`S256`) クライアント。ブラウザ、Next.js Edge、Cloudflare Workers で同一動作。 |
| **7言語 i18n (`./i18n`)** | `src/i18n/index.ts` (1)<br>`src/i18n/locales.ts` (115) | `LocaleCode`、`LocaleDescriptor`、`SUPPORTED_LOCALES`、`DEFAULT_LOCALE` (`"fa"`)、`I18N_BUNDLE_SHA256`、`ABI_BUNDLE_SHA256`、`LOCALE_REGISTRY`、`isSupportedLocale`、`isRtlLocale`、`getLocaleMetadata` (`10` シンボル) | `shared-contracts` から自動同期された凍結（`Object.freeze`）7言語レジストリ（`fa`、`en`、`ar`、`ru`、`zh`、`tr`、`ja`）。BCP-47 タグ、RTL 判定（`fa`、`ar`）、SVG 国旗パス、各言語 `1,819` キー、SHA-256 完全性ダイジェストを保持。 |
| **ツール＆テスト** | `scripts/sync-contracts.mjs` (77)<br>`tests/sdk.test.mjs` (105) | CLI コード生成器 + `node:test` 5件 | `../shared-contracts` から `src/i18n/locales.ts` を同期（単体 CI チェックアウト時は既存成果物を検証）し、ビルド済み `dist/` エクスポートを自動検証。 |

---

## 4. コントラクト・ABI・SDK バインディング検証

`WORLD-OF-METARANG/shared-contracts`、`WORLD-OF-METARANG/blockchain-abi`、`WORLD-OF-METARANG/i18n-engine` とのクロスリポジトリ照合結果は以下の通りです。

| バインディング領域 | 上流ソースおよびダイジェスト | 現在の SDK 状態 | 整合ステータス |
| :--- | :--- | :--- | :---: |
| **7言語ロケールレジストリ** | `shared-contracts/i18n/locales-manifest.json` および `i18n-engine/registry/locales.json`（各言語 `1,819` キー、`I18N_BUNDLE_SHA256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`） | 7/7 完全一致（`fa`, `en`, `ar`, `ru`, `zh`, `tr`, `ja`）、デフォルト `fa`、`fa`/`ar` は RTL | **100% 同期済み** |
| **Arbitrum One ABI** | `shared-contracts/abis/index.json`（`blockchain-abi` 由来の正規化 ABI `11` 件、`ABI_BUNDLE_SHA256 = cf221a919611fdd4d2733cbad59b95d46368a9d4b2a783ab40ef207900be8e66`） | `ABI_BUNDLE_SHA256` は同期済み。`abis.ts` は `8` 件をエクスポートしており、残り `3` 件（`CitizenLevelsPele`、`LevelAssets1155`、`LevelRewardNFTLegacy`）は `MR-SDK-02-ABI-CODEGEN` で追跡中 | **8/11 エクスポート済み** |
| **正規認証 Protobuf** | `shared-contracts/proto/canonical/v1/auth_bridge.proto` および `common.proto`（`7` メッセージ） | 主要 `4` インターフェースをミラー済み（`CitizenIdentityRef`, `StandardStatus`, `VerifyAccessTokenRequest`, `VerifyAccessTokenResponse`）。`IntrospectCitizenSession*` と `PaginationRequest` は `MR-SDK-03-SSO-HARDENING` で追跡中 | **4/7 ミラー済み** |
| **Web3 ランタイムスタック** | `@wagmi/core@^2.16.0`、`viem@^2.22.0`（未使用の `wagmi@^2.14.0` は `MR-SDK-04-HYPERSCALE-BUNDLE` で削除予定） | Arbitrum One (`42161`) / Arbitrum Sepolia (`421614`) マルチ RPC フォールバック＋ERC-4337 v0.7 EntryPoint | **稼働中** |

### クイック使用例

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

## 5. 正確なインストール・同期・ビルド・テストコマンド

すべての検証コマンドは Node.js `>= 20` 環境（Node.js `22` / TypeScript `^5.7.2` で検証済み）にて `package.json` から直接実行されます。

```bash
# 1. 決定論的なクリーン依存インストール
npm ci

# 2. 厳格な TypeScript 型チェックおよび Lint ゲート
npm run typecheck
npm run lint

# 3. ../shared-contracts から SHA-256 ダイジェストと 7 言語マニフェストを同期・検証
npm run sync:contracts

# 4. TypeScript ESM + .d.ts 型宣言 + ソースマップを ./dist へビルド
npm run build

# 5. Node.js 自動テストスイートを実行（pretest -> npm run build を自動実行）
npm test
```

---

## 6. 環境およびランタイム設定

`@world-of-metarang/shared-sdk` は **100% ステートレスであり、秘密の環境変数を一切必要としません**（`environment_variable_keys: []`）。すべてのランタイム設定は型付きオブジェクトとして明示的に渡されるため、ブラウザ・SSR・Edge Worker で同一ビルドを安全に実行できます。

| ランタイム設定項目 | デフォルト値と動作保証 |
| :--- | :--- |
| **`DEFAULT_ARBITRUM_ONE_RPCS`** | `https://arb1.arbitrum.io/rpc`、`https://arbitrum-one-rpc.publicnode.com`、`https://1rpc.io/arb`（`1M+` CCU 環境では `HyperscaleRpcOptions.arbitrumOneRpcs` でエッジキャッシュ済みエンタープライズ RPC を指定推奨） |
| **`DEFAULT_ARBITRUM_SEPOLIA_RPCS`** | `https://sepolia-rollup.arbitrum.io/rpc`、`https://arbitrum-sepolia-rpc.publicnode.com` |
| **`TIME_TUNNEL_DEFAULT_ISSUER`** | `https://accounts.irpsc.com`（デフォルトスコープ: `["openid", "profile", "citizen:read"]`） |
| **`ENTRYPOINT_V07_ADDRESS`** | `0x0000000071727De22E5E9d8BAf0edAc6f37da032`（HTTPS の `bundlerRpcUrl` が必須） |
| **SSR ストレージハイドレーション** | ブラウザでは `window.localStorage`、SSR / Edge 実行時は自動的に `noopStorage` を選択 |
| **セキュリティ依存オーバーライド (`overrides`)** | `package.json` にて `ws@^8.23.0`、`decode-uri-component@^0.5.1`、`uuid@^13.0.1`、`zod@^4.6.6` を固定 |
| **自動リリースパイプライン** | `.releaserc.json` が `main` 上で `@semantic-release/commit-analyzer`、`@semantic-release/release-notes-generator`、`@semantic-release/github` を用いて SemVer リリースを公開 |

---

## 7. `ci-actions@v2` 4段階ゼロオーバーライド品質ゲート

`main` または `staging` 向けのすべての Pull Request は、`.github/workflows/metarang-core.yml` から `WORLD-OF-METARANG/ci-actions@v2` を呼び出し、**例外なしの4段階ハードゲート**で検証されます。

1. **`governance` (`reusable-pr-governance.yml@v2`):** `Conventional Commits`、`git commit -s` による DCO 署名、有効な `Citizen-ID`（`HM-xxxxxxx`）、`WORLD-OF-METARANG/task-hub` の `Task-UID` 紐付け、および DCO / `AGPL-3.0` ライセンス同意を強制。
2. **`auto-ci` (`reusable-auto-ci.yml@v2`) および `domain-pr-gates`:** `npm ci`、`tsc --noEmit`、`npm run build`、`node --test tests/sdk.test.mjs` を自動実行。
3. **`security-gate` (`reusable-security-gate.yml@v2`):** `Gitleaks` シークレットスキャン、`Semgrep SAST`、`Trivy` 脆弱性検査、40文字 Action SHA ピン留めを強制し、インライン回避指定（`nosemgrep`、`# nosec`、`gitleaks:allow`）を全面禁止。
4. **`ai-spec-gate` (`reusable-ai-spec-gate.yml@v2`):** 紐付けられた `task-hub` Issue の仕様との整合性を `gemini-spec-hard-gate` で検証。

> **フォレンジック監査注記 (`MR-SDK-01-CI-GATE-FIX`):** ステージ0監査により `.github/workflows/metarang-core.yml` の P0 ワークフロー強化項目2件（55行目の単一波括弧 `${ secrets.GEMINI_API_KEY }` 修正、および 37行目の `ai-spec-gate.needs` への `security-gate` 追加による順次 AI キュー化）が検出され、`audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md` に記録されています。

---

## 8. `task-hub` Issue-First ワークフローと XP 貢献帰属

`main` ブランチへの直接コミットは禁止されています。すべてのエンジニアリング・セキュリティ・ドキュメント貢献は、**XP貢献台帳および国際エンジニア実績**へ正確に記録するため Issue-First プロトコルに従います。

1. **承認済みタスクの着手:** 有効な `METARANG-HUB-META` ブロックを含む [`WORLD-OF-METARANG/task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) のアクティブな `Task-UID`（例: `EP-02-SDK`、`MR-README-01-WAVE1` / `task-hub#98`、`MR-README-00-INTEL-MESH` / `task-hub#100`）から着手します。
2. **クロスリポジトリ影響範囲（Blast-Radius）の確認:** エクスポートシンボルを変更する前に `AGENTS.md`、`GEMINI.md`、および `WORLD-OF-METARANG/code-graph`（`snapshots/repos/shared-sdk.symbols.json`）を確認し、`shared-contracts`、`sso-core`、`web-nextjs`、`app-reactjs`、`ai-mcp-server` への影響を検証します。
3. **DCO 署名とバイリンガル引き継ぎ:** すべてのコミットを `git commit -s` で署名し、`docs/tasks/<TASK-UID>/README.md` に英語・ペルシャ語バイリンガルの成果ドキュメントを記載し、7言語 `README.md` の同等性を維持した上で、PR 本文に `Task-UID`、`Citizen-ID`、`Closes WORLD-OF-METARANG/shared-sdk#<issue>` を明記します。
4. **ガバナンス保管庫クロスリファレンス:**
   - フォレンジック詳細報告書: [`audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md)
   - AST シンボルスナップショット: [`code-graph/snapshots/repos/shared-sdk.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/shared-sdk.symbols.json)
   - エグゼクティブ・アーキテクチャ憲章: [`executive-specs/architecture/dossiers/frontend-engineering/shared-sdk-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/frontend-engineering/shared-sdk-charter.md)
   - GEO / AI 検索向けナレッジファイル: [`metarang-media/geo-dossiers/shared-sdk.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/shared-sdk.md)

---

<!-- METARANG-GOV-GRAPH:START -->
## ライブ・ガバナンス、リポジトリ間トポロジー＆マスターシート・グラフ

![GOV-STAGE-11](https://img.shields.io/badge/Governance-PR_%E2%86%92_main_(ci--actions%40v2)-10b981)

- **標準ロールとアーキテクチャ層:** `shared-sdk` · `core` / `shared-client-runtime-sdk` (`ci_profile: ts-go-web3-viem`) — Strict ESM TypeScript & viem/wagmi client SDK for SSO, Web3, contracts & i18n | کیت توسعه TypeScript و viem/wagmi برای SSO، وب۳، قراردادها و زبان متارنگ
- **GOV-STAGE-11 デリバリー経路:** 標準ガバナンス保護 `PR -> main` (`dokploy_stage_enabled: false`)
- **ガバナンス制御プレーン:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [リビング憲法 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上流プロバイダー:** [`shared-contracts`](https://github.com/WORLD-OF-METARANG/shared-contracts) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core)
- **下流コンシューマー（`LOCKSTEP` ピア）:** [`app-reactjs`](https://github.com/WORLD-OF-METARANG/app-reactjs) · [`shop-3d-web`](https://github.com/WORLD-OF-METARANG/shop-3d-web) · [`sso-web`](https://github.com/WORLD-OF-METARANG/sso-web) · [`web-nextjs`](https://github.com/WORLD-OF-METARANG/web-nextjs)
- **登録済みコアアルゴリズム（`GOV-ALGO-10`）:** [`ALG-MFL-09`](https://github.com/WORLD-OF-METARANG/shared-sdk/blob/main/scripts/sync-contracts.mjs#L1-L77) (main) · [中央レジストリ](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **ライブ 10 タブ Master Google Sheet（公開コメント権限ディープリンク）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
