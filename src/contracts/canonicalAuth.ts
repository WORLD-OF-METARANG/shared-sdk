// Mirrors WORLD-OF-METARANG/shared-contracts/proto/canonical/v1/auth_bridge.proto
export interface CitizenIdentityRef {
  citizenId: string; // Format: HM-xxxxxxx
  userUuid: string;
}

export interface StandardStatus {
  code: number;
  message: string;
  traceId: string;
}

export interface VerifyAccessTokenRequest {
  accessToken: string;
  requiredScope?: string;
}

export interface VerifyAccessTokenResponse {
  valid: boolean;
  citizen?: CitizenIdentityRef;
  expiresAtUnix: number;
  scopes: string[];
}

export function isValidCitizenId(citizenId: string): boolean {
  return /^HM-\d{4,10}$/i.test(citizenId.trim());
}
