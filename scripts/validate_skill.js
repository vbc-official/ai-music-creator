#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
