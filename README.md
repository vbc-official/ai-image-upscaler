# AI Image Upscaler

> **EN:** Guide super-resolution upscaling, detail enhancement, artifact cleanup, and print DPI prep | **VI:** Tối ưu nâng cấp độ phân giải ảnh sắc nét, khử nhiễu và chuẩn hóa chất lượng in ấn
> **Target Users / Đối tượng:** Designers, E-commerce Sellers / Thiết kế, Chủ shop | **Group:** Global Bilingual | **Categories:** `Design, E-commerce`

Guide super-resolution upscaling, detail enhancement, artifact cleanup, and print DPI prep. Tối ưu nâng cấp độ phân giải ảnh sắc nét, khử nhiễu và chuẩn hóa chất lượng in ấn.

---

## When to Use / Khi nào sử dụng

- **EN:** Activate when a user needs to enlarge low-resolution product photos, AI-generated artwork, portraits, or banners without blur or pixelation.
- **EN:** Activate when preparing digital images for physical printing (posters, packaging, lookbooks) that require 300 DPI sizing and clean edge fidelity.
- **VI:** Kích hoạt khi người dùng cần phóng to ảnh sản phẩm mờ, ảnh AI, ảnh chân dung hoặc banner mà không bị vỡ hạt.
- **VI:** Kích hoạt khi cần chuẩn hóa ảnh sang chuẩn in ấn 300 DPI, khử nhiễu JPEG hoặc phục hồi kết cấu vải, da, bề mặt vật liệu.

## Workflow / Quy trình thực hiện

1. Pre-Upscale Triage & Artifact Diagnosis (Chẩn đoán ảnh gốc)
2. Scale Factor & Model Selection (Chọn hệ số phóng đại & mô hình)
3. Texture Preservation vs. Plastic-Skin Avoidance (Giữ kết cấu & tránh bệt da)
4. Print DPI Sizing & Post-Processing (Chuẩn hóa 300 DPI & hậu kỳ)
5. Decision Matrix: Deterministic vs. Generative Upscaling (So sánh phương pháp)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-image-upscaler/SKILL.md](./skills/ai-image-upscaler/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-image-upscaler/references/templates.md](./skills/ai-image-upscaler/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-image-upscaler.git
```

### Antigravity (Plugin)
Copy `ai-image-upscaler/` into your plugins directory / Chép thư mục `ai-image-upscaler/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-image-upscaler\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-image-upscaler/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-image-upscaler/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-image-upscaler/SKILL.md` and bilingual templates in `skills/ai-image-upscaler/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"EN: Activate when a user needs to enlarge low-resolution product photos, AI-generated artwork, portraits, or banners without blur or pixelation"*
- *"EN: Activate when preparing digital images for physical printing (posters, packaging, lookbooks) that require 300 DPI sizing and clean edge fidelity"*
- *"VI: Kích hoạt khi người dùng cần phóng to ảnh sản phẩm mờ, ảnh AI, ảnh chân dung hoặc banner mà không bị vỡ hạt"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
