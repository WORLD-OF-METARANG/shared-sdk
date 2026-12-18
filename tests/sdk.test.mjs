import test from "node:test";
import assert from "node:assert/strict";
import {
  ARBITRUM_ONE_CHAIN_ID,
  MetarangContractAbis,
  PSCTokenAbi,
  isValidCitizenId,
  createMetarangPublicClient,
  createMetarangBrowserWagmiConfig,
  createDefaultSmartAccountConfig,
  ENTRYPOINT_V07_ADDRESS,
  isSessionKeyActive,
  generatePkceChallenge,
  TimeTunnelSsoClient
} from "../dist/index.js";

test("Typed ABIs from shared-contracts are present and valid for Arbitrum One", () => {
  assert.equal(ARBITRUM_ONE_CHAIN_ID, 42161);
  assert.ok(Array.isArray(PSCTokenAbi) && PSCTokenAbi.length > 0);
  assert.ok("CitizenLevelCore" in MetarangContractAbis);
  assert.equal(isValidCitizenId("HM-2000001"), true);
  assert.equal(isValidCitizenId("INVALID-00"), false);
});

test("Browser Web3 Core (viem Multi-RPC Fallback + wagmi v2 SSR config) initializes cleanly", () => {
  const pubClient = createMetarangPublicClient(42161);
  assert.equal(pubClient.chain.id, 42161);

  const wagmiCfg = createMetarangBrowserWagmiConfig({ ssr: true, enableTestnet: true });
  assert.equal(wagmiCfg.chains.length, 2);
  assert.equal(wagmiCfg.chains[0].id, 42161);
});

test("Account Abstraction (ERC-4337 / EIP-7702) readiness helpers validate config & session keys", () => {
  const aa = createDefaultSmartAccountConfig("https://bundler.metarang.com/rpc");
  assert.equal(aa.entryPointAddress, ENTRYPOINT_V07_ADDRESS);
  assert.equal(aa.enableEip7702Delegation, true);
  assert.equal(
    isSessionKeyActive({
      sessionPublicKey: ENTRYPOINT_V07_ADDRESS,
      allowedContracts: [ENTRYPOINT_V07_ADDRESS],
      expiresAtUnix: Math.floor(Date.now() / 1000) + 3600,
      maxGasSpendWei: 1000000n,
      citizenId: "HM-2000001"
    }),
    true
  );
});

test("Time-Tunnel OAuth 2.1 + PKCE (S256) client builds RFC-compliant authorization URLs and exchanges tokens", async () => {
  const pkce = await generatePkceChallenge();
  assert.equal(pkce.codeChallengeMethod, "S256");
  assert.ok(pkce.codeVerifier.length >= 40);
  assert.ok(pkce.codeChallenge.length >= 40);

  const sso = new TimeTunnelSsoClient({
    clientId: "metarang-web-client",
    redirectUri: "https://world.metarang.com/auth/callback"
  });
  const authUrl = new URL(sso.buildAuthorizationUrl(pkce));
  assert.equal(authUrl.origin, "https://accounts.irpsc.com");
  assert.equal(authUrl.searchParams.get("code_challenge_method"), "S256");
  assert.equal(authUrl.searchParams.get("code_challenge"), pkce.codeChallenge);

  const tokenSet = await sso.exchangeAuthorizationCode("auth_code_123", pkce.codeVerifier, async () => {
    return new Response(
      JSON.stringify({
        access_token: "tok_live_abc",
        token_type: "Bearer",
        expires_in: 1800,
        citizen_id: "HM-2000001",
        sub: "uuid-001"
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  });
  assert.equal(tokenSet.accessToken, "tok_live_abc");
  assert.equal(tokenSet.citizen?.citizenId, "HM-2000001");
});

import {
  ABI_BUNDLE_SHA256,
  DEFAULT_LOCALE,
  I18N_BUNDLE_SHA256,
  LOCALE_REGISTRY,
  SUPPORTED_LOCALES,
  getLocaleMetadata,
  isRtlLocale,
  isSupportedLocale,
} from "../dist/i18n/index.js";

test("shared-sdk exports synchronized 7-language i18n registry and ABI bundle digests", () => {
  assert.equal(DEFAULT_LOCALE, "fa");
  assert.deepEqual(SUPPORTED_LOCALES, ["fa", "en", "ar", "ru", "zh", "tr", "ja"]);
  assert.equal(LOCALE_REGISTRY.length, 7);
  assert.match(I18N_BUNDLE_SHA256, /^[a-f0-9]{64}$/);
  assert.match(ABI_BUNDLE_SHA256, /^[a-f0-9]{64}$/);
  assert.equal(isRtlLocale("fa"), true);
  assert.equal(isRtlLocale("ar"), true);
  assert.equal(isRtlLocale("en"), false);
  assert.equal(isSupportedLocale("ja"), true);
  assert.equal(isSupportedLocale("de"), false);
  assert.equal(getLocaleMetadata("fa").dir, "rtl");
});

