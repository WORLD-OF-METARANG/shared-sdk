import { isValidCitizenId, type CitizenIdentityRef } from "../contracts/canonicalAuth.js";

export const TIME_TUNNEL_DEFAULT_ISSUER = "https://accounts.irpsc.com" as const;

export interface TimeTunnelOAuthConfig {
  clientId: string;
  redirectUri: string;
  issuerUrl?: string;
  scopes?: string[];
}

export interface PkceChallengePair {
  codeVerifier: string;
  codeChallenge: string;
  codeChallengeMethod: "S256";
  state: string;
}

export interface TimeTunnelTokenSet {
  accessToken: string;
  refreshToken?: string;
  tokenType: "Bearer";
  expiresIn: number;
  scope?: string;
  citizen?: CitizenIdentityRef;
}

const B64URL_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

function base64UrlEncode(bytes: Uint8Array): string {
  let out = "";
  let i = 0;
  for (; i + 2 < bytes.length; i += 3) {
    const n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
    out +=
      B64URL_ALPHABET[(n >> 18) & 63] +
      B64URL_ALPHABET[(n >> 12) & 63] +
      B64URL_ALPHABET[(n >> 6) & 63] +
      B64URL_ALPHABET[n & 63];
  }
  const rem = bytes.length - i;
  if (rem === 1) {
    const n = bytes[i] << 16;
    out += B64URL_ALPHABET[(n >> 18) & 63] + B64URL_ALPHABET[(n >> 12) & 63];
  } else if (rem === 2) {
    const n = (bytes[i] << 16) | (bytes[i + 1] << 8);
    out +=
      B64URL_ALPHABET[(n >> 18) & 63] +
      B64URL_ALPHABET[(n >> 12) & 63] +
      B64URL_ALPHABET[(n >> 6) & 63];
  }
  return out;
}

/**
 * Generates RFC 7636 OAuth 2.1 PKCE (S256) challenge + CSRF state using standard Web Crypto API
 * (100% compatible across Browser, Next.js Edge, and Cloudflare Workers /mcp).
 */
export async function generatePkceChallenge(): Promise<PkceChallengePair> {
  const verifierBytes = new Uint8Array(32);
  const stateBytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(verifierBytes);
  globalThis.crypto.getRandomValues(stateBytes);

  const codeVerifier = base64UrlEncode(verifierBytes);
  const state = base64UrlEncode(stateBytes);

  const digest = await globalThis.crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(codeVerifier)
  );
  const codeChallenge = base64UrlEncode(new Uint8Array(digest));

  return {
    codeVerifier,
    codeChallenge,
    codeChallengeMethod: "S256",
    state
  };
}

/**
 * Universal OAuth 2.1 Time-Tunnel SSO Client for accounts.irpsc.com.
 */
export class TimeTunnelSsoClient {
  private readonly issuer: string;
  private readonly clientId: string;
  private readonly redirectUri: string;
  private readonly scopes: string[];

  constructor(config: TimeTunnelOAuthConfig) {
    if (!config.clientId || !config.redirectUri) {
      throw new Error("TimeTunnelSsoClient requires clientId and redirectUri");
    }
    this.issuer = (config.issuerUrl ?? TIME_TUNNEL_DEFAULT_ISSUER).replace(/\/+$/, "");
    this.clientId = config.clientId;
    this.redirectUri = config.redirectUri;
    this.scopes = config.scopes?.length ? config.scopes : ["openid", "profile", "citizen:read"];
  }

  buildAuthorizationUrl(pkce: PkceChallengePair, extraParams: Record<string, string> = {}): string {
    const url = new URL(`${this.issuer}/oauth/authorize`);
    url.searchParams.set("response_type", "code");
    url.searchParams.set("client_id", this.clientId);
    url.searchParams.set("redirect_uri", this.redirectUri);
    url.searchParams.set("scope", this.scopes.join(" "));
    url.searchParams.set("state", pkce.state);
    url.searchParams.set("code_challenge", pkce.codeChallenge);
    url.searchParams.set("code_challenge_method", pkce.codeChallengeMethod);
    for (const [k, v] of Object.entries(extraParams)) {
      url.searchParams.set(k, v);
    }
    return url.toString();
  }

  async exchangeAuthorizationCode(
    code: string,
    codeVerifier: string,
    fetchImpl: typeof fetch = globalThis.fetch
  ): Promise<TimeTunnelTokenSet> {
    const body = new URLSearchParams({
      grant_type: "authorization_code",
      client_id: this.clientId,
      redirect_uri: this.redirectUri,
      code,
      code_verifier: codeVerifier
    });

    const resp = await fetchImpl(`${this.issuer}/oauth/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json"
      },
      body: body.toString()
    });

    if (!resp.ok) {
      throw new Error(`Time-Tunnel OAuth token exchange failed with HTTP ${resp.status}`);
    }

    const raw = (await resp.json()) as Record<string, unknown>;
    const citizenId = typeof raw.citizen_id === "string" && isValidCitizenId(raw.citizen_id) ? raw.citizen_id : undefined;

    return {
      accessToken: String(raw.access_token ?? ""),
      refreshToken: typeof raw.refresh_token === "string" ? raw.refresh_token : undefined,
      tokenType: "Bearer",
      expiresIn: Number(raw.expires_in ?? 3600),
      scope: typeof raw.scope === "string" ? raw.scope : undefined,
      citizen: citizenId ? { citizenId, userUuid: String(raw.sub ?? "") } : undefined
    };
  }
}
