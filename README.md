# AI Music Creator

> **EN:** Compose songs and lyrics by theme and genre | **VI:** Sáng tác nhạc theo chủ đề và thể loại
> **Target Users / Đối tượng:** Content Creators / Nhà sáng tạo nội dung | **Group:** Dễ lan truyền | **Categories:** `Trending, Video & Audio`

Compose songs and lyrics by theme and genre. Sáng tác nhạc theo chủ đề và thể loại.

---

## When to Use / Khi nào sử dụng

- Người dùng muốn viết lời bài hát tiếng Việt (hoặc song ngữ) theo chủ đề tình yêu, gia đình, sinh nhật, động lực, trend TikTok/Reels.
- Người dùng cần làm **Jingle quảng cáo** 15-30 giây bắt tai cho thương hiệu/sản phẩm.
- Người dùng cần tạo **nhạc nền (BGM / Instrumental)** cho video YouTube, podcast, vlog, livestream.
- Người dùng gặp lỗi hát tiếng Việt bị "lơ lớ", sai dấu, nhịp gãy hoặc chưa biết viết thẻ Style Prompt cho Suno/Udio.
- Người dùng cần kiểm tra quyền sử dụng thương mại (Commercial Licensing) trước khi đăng nhạc AI lên kênh kiếm tiền hoặc chạy quảng cáo.

## Workflow / Quy trình thực hiện

1. Mẹo Xử Lý Khi AI Hát Lỗi Tiếng Việt

## Inside This Skill / Tài liệu bên trong

- [skills/ai-music-creator/SKILL.md](./skills/ai-music-creator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-music-creator/references/templates.md](./skills/ai-music-creator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-music-creator.git
```

### Antigravity (Plugin)
Copy `ai-music-creator/` into your plugins directory / Chép thư mục `ai-music-creator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-music-creator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-music-creator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-music-creator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-music-creator/SKILL.md` and bilingual templates in `skills/ai-music-creator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Người dùng muốn viết lời bài hát tiếng Việt (hoặc song ngữ) theo chủ đề tình yêu, gia đình, sinh nhật, động lực, trend TikTok/Reels"*
- *"Người dùng cần làm Jingle quảng cáo 15-30 giây bắt tai cho thương hiệu/sản phẩm"*
- *"Người dùng cần tạo nhạc nền (BGM / Instrumental) cho video YouTube, podcast, vlog, livestream"*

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
