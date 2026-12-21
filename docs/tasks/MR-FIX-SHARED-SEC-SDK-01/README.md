# Task Handoff — `MR-FIX-SHARED-SEC-SDK-01`, `MR-FIX-SHARED-SEC-SDK-02`

## English Summary
- Fixed `.github/workflows/metarang-core.yml`: corrected secret expression syntax (`${{ secrets.GEMINI_API_KEY }}`), enforced sequential AI queueing (`ai-spec-gate.needs: [governance, security-gate]`), scoped least-privilege per-job `permissions`, enabled `issues` trigger, and wired `reusable-arbitration-gate.yml@v2`.
- Added workflow regression test (`tests/workflow-ci.test.mjs`).

## خلاصه فارسی
- اصلاح ورک‌فلو `.github/workflows/metarang-core.yml` (ساختار سکرت، صف ترتیبی `ai-spec-gate.needs: [governance, security-gate]`، مجوز کمینه هر job و افزودن `reusable-arbitration-gate.yml@v2`) همراه با تست رگرسیون.
