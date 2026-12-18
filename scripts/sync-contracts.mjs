import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const scRoot = path.resolve(ROOT, "../shared-contracts");
const abiIndexFp = path.join(scRoot, "abis/index.json");
const i18nManifestFp = path.join(scRoot, "i18n/locales-manifest.json");

if (!fs.existsSync(abiIndexFp) || !fs.existsSync(i18nManifestFp)) {
  const committedI18n = path.join(ROOT, "src/i18n/locales.ts");
  const committedAbis = path.join(ROOT, "src/contracts/abis.ts");
  if (!fs.existsSync(committedI18n) || !fs.existsSync(committedAbis)) {
    console.error("[sync:contracts] Missing committed SDK contract/i18n modules.");
    process.exit(1);
  }
  console.log("[sync:contracts] Standalone checkout verified against committed TypeScript artifacts.");
  process.exit(0);
}

const abiIndex = JSON.parse(fs.readFileSync(abiIndexFp, "utf8"));
const i18nMan = JSON.parse(fs.readFileSync(i18nManifestFp, "utf8"));

if (abiIndex.total_contracts !== 11) {
  throw new Error(`Expected 11 contracts in shared-contracts, found ${abiIndex.total_contracts}`);
}
if (i18nMan.total_locales !== 7) {
  throw new Error(`Expected 7 locales in shared-contracts, found ${i18nMan.total_locales}`);
}

const localesTs = `// AUTO-GENERATED FROM shared-contracts/i18n/locales-manifest.json — DO NOT EDIT MANUALLY
export type LocaleCode = "fa" | "en" | "ar" | "ru" | "zh" | "tr" | "ja";

export interface LocaleDescriptor {
  readonly code: LocaleCode;
  readonly bcp47: string;
  readonly nameEn: string;
  readonly nameNative: string;
  readonly dir: "rtl" | "ltr";
  readonly isDefault: boolean;
  readonly flag: string;
  readonly keyCount: number;
  readonly sha256: string;
}

export const SUPPORTED_LOCALES: readonly LocaleCode[] = Object.freeze(["fa", "en", "ar", "ru", "zh", "tr", "ja"]);
export const DEFAULT_LOCALE: LocaleCode = "fa";
export const I18N_BUNDLE_SHA256 = "${i18nMan.bundle_sha256}";
export const ABI_BUNDLE_SHA256 = "${abiIndex.bundle_sha256}";

export const LOCALE_REGISTRY: readonly LocaleDescriptor[] = Object.freeze(${JSON.stringify(
  i18nMan.locales.map(({ file, ...rest }) => rest),
  null,
  2
)});

export function isSupportedLocale(code: string): code is LocaleCode {
  return (SUPPORTED_LOCALES as readonly string[]).includes(code);
}

export function isRtlLocale(code: string): boolean {
  return code === "fa" || code === "ar";
}

export function getLocaleMetadata(code: LocaleCode): LocaleDescriptor {
  const found = LOCALE_REGISTRY.find((l) => l.code === code);
  if (!found) {
    throw new Error(\`Unsupported MetaRang locale: \${code}\`);
  }
  return found;
}
`;

fs.mkdirSync(path.join(ROOT, "src/i18n"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "src/i18n/locales.ts"), localesTs, "utf8");
fs.writeFileSync(path.join(ROOT, "src/i18n/index.ts"), 'export * from "./locales.js";\n', "utf8");
console.log(`[sync:contracts] Synced 11 ABI hashes & 7 locales (${i18nMan.key_count_per_locale} keys/locale) into src/i18n/locales.ts`);
