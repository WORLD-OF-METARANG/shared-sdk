# MR-README-01-WAVE1 — Full-Depth 7-Language `README.md` & Schema.org Sync (`shared-sdk`)

## English Architecture & Handoff Summary

- **Task-UID:** `MR-README-01-WAVE1`
- **Parent Hub Issue:** `WORLD-OF-METARANG/task-hub#98`
- **Linked Sub-Issue:** `WORLD-OF-METARANG/shared-sdk#4`
- **Target Repository:** `WORLD-OF-METARANG/shared-sdk` (`REPO-007`)
- **Audit Baseline:** `AUDIT-v2026.12.19-R3` · Baseline Commit `361c05761616fe150fbbd6cc7e2d6eb4ede317b6`

### Deliverables
1. **Root English `README.md`:** Rewritten into a comprehensive, code-grounded 8-section enterprise README synthesized from the Stage 0 Pilot Forensic Dossier (`audit-engine/catalog/frontend-engineering/shared-sdk/FORENSIC_DOSSIER.md`), complete with `<!-- METARANG-7LANG-HEADER-START -->`, Schema.org `SoftwareSourceCode` microdata (`version="AUDIT-v2026.12.19-R3"`), 3 live `audit-engine` SVG badges, 7-language switcher, 2 `mermaid` architecture/sequence diagrams, complete 47-symbol API catalog, contract parity matrix, exact CLI commands, runtime configuration, 4-gate `ci-actions@v2` governance, and `task-hub` XP workflow.
2. **Full-Depth 6-Language Translations (`docs/i18n/`):** Complete 8-section translations with zero omitted sections, tables, diagrams, or commands:
   - `docs/i18n/README.fa.md` (`dir="rtl" lang="fa-IR"`)
   - `docs/i18n/README.ar.md` (`dir="rtl" lang="ar-SA"`)
   - `docs/i18n/README.ru.md` (`dir="ltr" lang="ru-RU"`)
   - `docs/i18n/README.zh.md` (`dir="ltr" lang="zh-CN"`)
   - `docs/i18n/README.tr.md` (`dir="ltr" lang="tr-TR"`)
   - `docs/i18n/README.ja.md` (`dir="ltr" lang="ja-JP"`)
3. **Canonical AI Context:** Added `GEMINI.md` aligned with `repo-topology/topology/agents-guides/shared-sdk.GEMINI.md`.

### Local Verification Commands
```bash
npm ci
npm run typecheck
npm run sync:contracts
npm run build
npm test
```

---

<div dir="rtl" lang="fa-IR">

## خلاصه فنی و تحویل تسک (فارسی)

- **شناسه تسک (`Task-UID`):** `MR-README-01-WAVE1`
- **ایشوی والد:** `WORLD-OF-METARANG/task-hub#98`
- **زیر‌ایشوی مخزن:** `WORLD-OF-METARANG/shared-sdk#4`
- **نسخه بازرسی:** `AUDIT-v2026.12.19-R3` (کامیت پایه `361c05761616fe150fbbd6cc7e2d6eb4ede317b6`)

### تحویل‌دادنی‌ها
1. بازنویسی کامل و کدبنیان `README.md` انگلیسی در ۸ بخش تخصصی برگرفته از پرونده کالبدشکافی فنی `audit-engine` همراه با هدر استاندارد میکرودیتای `Schema.org SoftwareSourceCode`، سه نشان زنده `audit-engine`، سوییچر ۷ زبان، دیاگرام‌های `mermaid` و جدول کامل ۴۷ نماد صادرشده.
2. ترجمه کامل و هم‌عمق هر ۸ بخش (بدون خلاصه‌سازی یا حذف جدول و دیاگرام) در ۶ فایل محلی‌سازی‌شده `docs/i18n/README.{fa,ar,ru,zh,tr,ja}.md` با رعایت جهت `RTL` برای فارسی و عربی.
3. ایجاد فایل مرجع `GEMINI.md` و اجرای موفق تست‌های واحد (`npm ci && npm test`).

</div>
