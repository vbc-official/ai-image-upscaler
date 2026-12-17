#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-image-upscaler",
  "title": "AI Image Upscaler - Guide super-resolution upscaling, detail enhancement, artifact cleanup, and print DPI prep | Tối ưu nâng cấp độ phân giải ảnh sắc nét, khử nhiễu và chuẩn hóa chất lượng in ấn",
  "description": "Guide super-resolution upscaling, detail enhancement, artifact cleanup, and print DPI prep. Tối ưu nâng cấp độ phân giải ảnh sắc nét, khử nhiễu và chuẩn hóa chất lượng in ấn. Target: Designers, E-commerce Sellers / Thiết kế, Chủ shop.",
  "prompts": [
    "EN: Activate when a user needs to enlarge low-resolution product photos, AI-generated artwork, portraits, or banners without blur or pixelation",
    "EN: Activate when preparing digital images for physical printing (posters, packaging, lookbooks) that require 300 DPI sizing and clean edge fidelity",
    "VI: Kích hoạt khi người dùng cần phóng to ảnh sản phẩm mờ, ảnh AI, ảnh chân dung hoặc banner mà không bị vỡ hạt"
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
