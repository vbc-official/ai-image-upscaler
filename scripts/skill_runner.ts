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
