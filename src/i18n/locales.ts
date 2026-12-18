// AUTO-GENERATED FROM shared-contracts/i18n/locales-manifest.json — DO NOT EDIT MANUALLY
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
export const I18N_BUNDLE_SHA256 = "dce100d2e74e3609a89bb7e4de4b044de8bc044cde9c78950c698ea9f91b06f9";
export const ABI_BUNDLE_SHA256 = "cf221a919611fdd4d2733cbad59b95d46368a9d4b2a783ab40ef207900be8e66";

export const LOCALE_REGISTRY: readonly LocaleDescriptor[] = Object.freeze([
  {
    "code": "fa",
    "bcp47": "fa-IR",
    "nameEn": "Persian",
    "nameNative": "فارسی",
    "dir": "rtl",
    "isDefault": true,
    "flag": "flags/ir.svg",
    "keyCount": 1819,
    "sha256": "5a15534b574d107817e48adf4497d05f0c5dd407d141e84349d415df3c141738"
  },
  {
    "code": "en",
    "bcp47": "en-US",
    "nameEn": "English",
    "nameNative": "English",
    "dir": "ltr",
    "isDefault": false,
    "flag": "flags/gb.svg",
    "keyCount": 1819,
    "sha256": "5870d8bd04d149865d73f830be0c26aa65519da1fd9b97cd2156b2b4d1d53e5d"
  },
  {
    "code": "ar",
    "bcp47": "ar-SA",
    "nameEn": "Arabic",
    "nameNative": "العربية",
    "dir": "rtl",
    "isDefault": false,
    "flag": "flags/arab.svg",
    "keyCount": 1819,
    "sha256": "90cc31a3238e6d0d4b8f1c16c45a7c793198a1280898328826bb274f02b2baa3"
  },
  {
    "code": "ru",
    "bcp47": "ru-RU",
    "nameEn": "Russian",
    "nameNative": "Русский",
    "dir": "ltr",
    "isDefault": false,
    "flag": "flags/ru.svg",
    "keyCount": 1819,
    "sha256": "d0d1aac5c2af076f0840e20481d711ef4a541f6aad3c996384633d9750f44825"
  },
  {
    "code": "zh",
    "bcp47": "zh-CN",
    "nameEn": "Chinese (Simplified)",
    "nameNative": "简体中文",
    "dir": "ltr",
    "isDefault": false,
    "flag": "flags/cn.svg",
    "keyCount": 1819,
    "sha256": "fd921d439c6de4c0dea06dfdb2e2aa59a7a29fe0d4f0a63c768c9dc2a7451ac9"
  },
  {
    "code": "tr",
    "bcp47": "tr-TR",
    "nameEn": "Turkish",
    "nameNative": "Türkçe",
    "dir": "ltr",
    "isDefault": false,
    "flag": "flags/tr.svg",
    "keyCount": 1819,
    "sha256": "4a4492edc69cf019d40c0e7a8d887bd0b2c20f51cef3a64a71ed2b161e44e3bf"
  },
  {
    "code": "ja",
    "bcp47": "ja-JP",
    "nameEn": "Japanese",
    "nameNative": "日本語",
    "dir": "ltr",
    "isDefault": false,
    "flag": "flags/jp.svg",
    "keyCount": 1819,
    "sha256": "bcb605a2612fc8d018be11d5aea7dac347098470c87614af527e2f91ff17a585"
  }
]);

export function isSupportedLocale(code: string): code is LocaleCode {
  return (SUPPORTED_LOCALES as readonly string[]).includes(code);
}

export function isRtlLocale(code: string): boolean {
  return code === "fa" || code === "ar";
}

export function getLocaleMetadata(code: LocaleCode): LocaleDescriptor {
  const found = LOCALE_REGISTRY.find((l) => l.code === code);
  if (!found) {
    throw new Error(`Unsupported MetaRang locale: ${code}`);
  }
  return found;
}
