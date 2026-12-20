# GEMINI.md — Canonical AI Agent & Gemini CLI Context (`WORLD-OF-METARANG/shared-sdk`)

## 1. Repository Role, Stack & Cross-Repo Topology
- **Repository:** `WORLD-OF-METARANG/shared-sdk` (`REPO-007`) · NPM `@world-of-metarang/shared-sdk@1.0.0` (`AGPL-3.0-only`)
- **4D Taxonomy:** Science Branch `frontend-engineering` · Execution Plane `Web-Portal-SSR-SPA` · Criticality `Tier-1-Mission-Critical` · Audit Baseline `AUDIT-v2026.12.19-R3` (`93%` Readiness)
- **Primary Technology Stack:** TypeScript `^5.7.2` (strict ESM `NodeNext`), `viem@^2.22.0`, `@wagmi/core@^2.16.0`, Web Crypto API, Node.js `node:test`
- **Governance Intake Mode:** single-point-of-entry (`WORLD-OF-METARANG/task-hub`)
- **Connected Atomic-Lock Peers:** `shared-contracts`, `sso-core`, `app-reactjs`, `web-nextjs`, `ai-mcp-server` (upstream sources: `blockchain-abi`, `i18n-engine`)

## 2. Codebase Ground-Truth & Active Guardrails
- **Subpath Entrypoints (5):** `.`, `./contracts`, `./web3`, `./sso`, `./i18n` (`12` `.ts` files, `3,292` TS LOC, `47` exported symbols).
- **Mandatory Verification Commands:**
  ```bash
  npm ci
  npm run typecheck
  npm run sync:contracts
  npm run build
  npm test
  ```
- **Contract Drift Watchlist (`AUDIT-v2026.12.19-R3`):**
  - `src/i18n/locales.ts` is 100% synced (`7/7` locales, `1,819` keys/locale, `I18N_BUNDLE_SHA256 = dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9`).
  - `src/contracts/abis.ts` exports `8` of `11` upstream ABIs from `shared-contracts/abis/index.json` (`CitizenLevelsPele`, `LevelAssets1155`, `LevelRewardNFTLegacy` tracked in `MR-SDK-02-ABI-CODEGEN`).
  - `src/contracts/canonicalAuth.ts` omits `IntrospectCitizenSessionRequest`, `IntrospectCitizenSessionResponse`, and `PaginationRequest` (`MR-SDK-03-SSO-HARDENING`).
  - `.github/workflows/metarang-core.yml` has P0 CI gate hardening tracked in `MR-SDK-01-CI-GATE-FIX`.

## 3. Issue-First Workflow & 4 Zero-Override Hard Gates (`ci-actions@v2`)
- **No Direct Main Commits:** Every change requires an approved `Task-UID` in `WORLD-OF-METARANG/task-hub`.
- **DCO & Specialist Attribution:** Commit with `git commit -s` and declare `Task-UID`, `Citizen-ID`, and `Closes WORLD-OF-METARANG/shared-sdk#<issue>` in the Pull Request body.
- **Mandatory Hard Gates:** `governance` (DCO + Conventional Commit + Citizen-ID), `auto-ci` (`npm ci`, `tsc --noEmit`, `npm test`), `security-gate` (Gitleaks, Semgrep SAST, Trivy, 40-char Action SHAs), and `ai-spec-gate` (`gemini-spec-hard-gate`).

## 4. Task Handoff (`docs/tasks/<TASK-UID>/README.md`) & 7-Language Parity
- Document every task deliverable in `docs/tasks/<TASK-UID>/README.md` with bilingual (English + Persian) technical architecture, exported schemas/APIs/ABIs, and local verification commands.
- Maintain full 7-locale README parity (`en, fa, ar, ru, zh, tr, ja`; RTL baseline for `fa, ar`) aligned with `WORLD-OF-METARANG/i18n-engine` and `WORLD-OF-METARANG/shared-contracts`.

## 5. Autonomous Gemini CLI & Edge MCP Integration (`/mcp/dev`)
- Configure `.gemini/settings.json` using MCP resource `metarang://cli/gemini-config` on `WORLD-OF-METARANG/ai-mcp-server` or local STDIO bridge `audit-engine/mcp/polyrepo-stdio-server.mjs`.
- Invoke `get_repo_evidence_pack("shared-sdk")`, `dev_inspect_shared_contract`, and `dev_get_repo_topology_impact` (`CodeGraphRPC`) before modifying cross-repository interfaces.
