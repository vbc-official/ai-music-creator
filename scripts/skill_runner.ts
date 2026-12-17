import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-music-creator",
  "title": "AI Music Creator - Compose songs and lyrics by theme and genre | Sáng tác nhạc theo chủ đề và thể loại",
  "description": "Compose songs and lyrics by theme and genre. Sáng tác nhạc theo chủ đề và thể loại. Target: Content Creators / Nhà sáng tạo nội dung.",
  "prompts": [
    "Người dùng muốn viết lời bài hát tiếng Việt (hoặc song ngữ) theo chủ đề tình yêu, gia đình, sinh nhật, động lực, trend TikTok/Reels",
    "Người dùng cần làm Jingle quảng cáo 15-30 giây bắt tai cho thương hiệu/sản phẩm",
    "Người dùng cần tạo nhạc nền (BGM / Instrumental) cho video YouTube, podcast, vlog, livestream"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
