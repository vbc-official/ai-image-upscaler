---
name: ai-image-upscaler
description: "Guide super-resolution upscaling, detail enhancement, artifact cleanup, and print DPI prep. / Tối ưu nâng cấp độ phân giải ảnh sắc nét, khử nhiễu và chuẩn hóa chất lượng in ấn."
metadata:
  title: "AI Image Upscaler"
  group: "Global Bilingual"
  target_users: "Designers, E-commerce Sellers / Thiết kế, Chủ shop"
  menu_categories:
    - "Design"
    - "E-commerce"
  version: "1.0.0"
---

# AI Image Upscaler

**EN:** This skill guides AI super-resolution upscaling, detail recovery, compression artifact cleanup, and print-ready DPI preparation for e-commerce, photography, and graphic design.
**VI:** Kỹ năng này hướng dẫn nâng cấp độ phân giải ảnh bằng AI, phục hồi chi tiết, khử nhiễu nén và chuẩn hóa kích thước DPI để in ấn hoặc đăng tải thương mại điện tử.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **EN:** Activate when a user needs to enlarge low-resolution product photos, AI-generated artwork, portraits, or banners without blur or pixelation.
- **EN:** Activate when preparing digital images for physical printing (posters, packaging, lookbooks) that require 300 DPI sizing and clean edge fidelity.
- **VI:** Kích hoạt khi người dùng cần phóng to ảnh sản phẩm mờ, ảnh AI, ảnh chân dung hoặc banner mà không bị vỡ hạt.
- **VI:** Kích hoạt khi cần chuẩn hóa ảnh sang chuẩn in ấn 300 DPI, khử nhiễu JPEG hoặc phục hồi kết cấu vải, da, bề mặt vật liệu.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer the following inputs before recommending an upscaling pipeline:

1. **Source Resolution & Condition (Độ phân giải & tình trạng ảnh gốc):**
   - Width x Height in pixels, format (JPG/PNG/WebP), and visible defects (JPEG blocking, motion blur, low-light noise, AI artifacts).
   - *Smart Default:* Assume 72 DPI web source (~800-1200 px wide) with mild JPEG compression if unspecified.
2. **Target Use Case & Output Size (Mục đích sử dụng & kích thước đích):**
   - Web/E-commerce (2000-3000 px), Social/Ads (1080-2160 px), or Print (exact cm/inch at 300 DPI).
   - *Smart Default:* 2x upscale for clean web images; 4x upscale for small thumbnails or print prep.
3. **Subject Type (Loại chủ thể chính):**
   - Portrait/Skin, Product/Texture (fabric, metal, glass), Text/Logo, or Illustration/Anime.
   - *Smart Default:* General photorealistic product/scene with texture preservation priority.
4. **Tooling Environment (Công cụ sử dụng):**
   - Real-ESRGAN, SwinIR, Flux-upscale / ControlNet Tile, Magnific, Topaz Photo AI, or ComfyUI workflow.
   - *Smart Default:* Provide model-agnostic parameters plus specific settings for Real-ESRGAN / SwinIR / Flux-upscale.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Step 1: Pre-Upscale Triage & Artifact Diagnosis (Chẩn đoán ảnh gốc)
- Inspect whether the image suffers from compression blocking, out-of-focus blur, or sensor noise.
- Never upscale heavy JPEG artifacts directly at 4x; apply light denoise/deblock first or choose a deblurring-capable model (e.g., SwinIR-M or RealESRGAN-x4plus with denoise).
- For images with small text or logos, flag that generative upscalers may hallucinate glyphs and recommend vector redraw or sharp-edge restoration.

### Step 2: Scale Factor & Model Selection (Chọn hệ số phóng đại & mô hình)
- **2x Scale:** Best for crisp 1000-1500 px images targeting high-res e-commerce zoom (2000-3000 px) with minimal hallucination.
- **4x Scale:** Best for thumbnails (<800 px) or large-format print; if 4x introduces artifacts, run two clean 2x passes with inspection in between.
- **Model Mapping:**
  - *Real-ESRGAN (x4plus / x2plus):* Fast, reliable for products, packaging, and general scenes.
  - *SwinIR:* Superior for preserving fine repetitive textures (knitwear, wood grain, brick) without over-smoothing.
  - *Flux-upscale / Tile Diffusion:* Best for adding micro-detail to soft AI generations; keep `denoise` low (0.20-0.35) to protect original identity.

### Step 3: Texture Preservation vs. Plastic-Skin Avoidance (Giữ kết cấu & tránh bệt da)
- Excessive sharpening or aggressive face restoration (GFPGAN/CodeFormer at weight >0.6) creates waxy "plastic skin" and artificial hair strands.
- Recommend blending restored faces at 0.3-0.5 opacity, adding subtle film grain (1-3% monochromatic) post-upscale, and keeping creativity/resemblance balanced.
- For e-commerce apparel and cosmetics, verify that weave patterns, matte finishes, and label typography remain faithful to the original SKU.

### Step 4: Print DPI Sizing & Post-Processing (Chuẩn hóa 300 DPI & hậu kỳ)
- Calculate required pixels: `Pixels = (Target Inches) x 300 DPI` (or `Target cm / 2.54 x 300`).
- Example: A4 print (21.0 x 29.7 cm) at 300 DPI requires `2480 x 3508 px`; A3 requires `3508 x 4961 px`.
- Export in lossless PNG or 16-bit TIFF (RGB for digital/inkjet, CMYK soft-proofed for offset print) and apply mild output sharpening (Unsharp Mask: Amount 40-70%, Radius 0.8-1.2 px).
- For e-commerce marketplaces (Shopee, Lazada, Amazon, Shopify), export `2000 x 2000 px` or `2400 x 2400 px` in `sRGB` JPEG (Quality 90-95) or WebP so zoom lenses stay crisp without slow page loads.

### Decision Matrix: Deterministic vs. Generative Upscaling (So sánh phương pháp)
- **Deterministic (`Real-ESRGAN`, `SwinIR`):** Zero hallucination, preserves exact brand logos, text, and product shapes. Always use first for e-commerce SKUs and packaging.
- **Generative (`Flux-upscale`, `Magnific`, `ControlNet Tile`):** Synthesizes new micro-textures (pores, linen threads, water droplets) on soft or low-res AI art. Requires `denoise <= 0.30` and manual A/B comparison against the original.
- **Hybrid Two-Pass:** Run `Real-ESRGAN 2x` for clean edges, then a low-denoise (`0.18-0.25`) `Flux-upscale` pass on organic areas while masking out logos/text.
- **Downscale-to-Target Trick:** Upscaling `4x` and then downscaling `10-20%` with Bicubic Sharper often yields crisper edges and tighter micro-contrast than an exact `2x` output.
- **Color Profile Consistency:** Always preserve the embedded `sRGB` or `Display P3` profile during upscaling so skin tones and product colors do not shift dull.
- **Batch Consistency:** When upscaling a full catalog of product photos, lock the exact same model, scale factor, and sharpening values across every SKU.
- **Metadata Hygiene:** Strip temporary workflow metadata before final client or web delivery while keeping copyright/color profile tags intact.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver a structured, ready-to-execute upscaling plan containing:
1. **Source & Target Summary (Tóm tắt đầu vào & mục tiêu):** Original px, target px, scale factor, and DPI math.
2. **Recommended Model & Parameters (Mô hình & thông số đề xuất):** Exact model name, scale (`2x`/`4x`), tile size (`512` or `1024`), denoise/creativity strength, and face-restore weight.
3. **Artifact & Texture Guardrails (Lưu ý giữ chi tiết & khử lỗi):** Specific steps to prevent plastic skin, haloing, or text distortion.
4. **Export & Print Checklist (Thông số xuất file):** Color profile, bit depth, file format, and final sharpening settings.

### Common Failure Modes & Fixes (Lỗi thường gặp & cách xử lý)
- **Waxy / Plastic Skin (Da mặt bệt như sáp):** Reduce `CodeFormer`/`GFPGAN` weight below `0.40`, lower generative denoise to `0.20`, and overlay `1.5%` monochromatic film grain.
- **Hallucinated Label Text (Chữ trên nhãn bị biến dạng):** Switch from generative diffusion upscaling to deterministic `SwinIR` or `RealESRGAN`, or composite the original crisp vector logo back onto the upscaled packshot.
- **Halos Around High-Contrast Edges (Viền sáng quanh chủ thể):** Apply a light deblocking/denoise pass (`0.15`) prior to upscaling and reduce final Unsharp Mask radius to `0.8 px`.
- **Tile Seams on Large Renders (Vết ghép ô trên ảnh lớn):** Increase tile overlap to `32-64 px` and ensure `Tile Size` is `512` or `1024`.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Verify every recommendation against these checks before finalizing:
- [ ] Scale factor (`2x` vs `4x`) matches actual pixel math for the target screen or 300 DPI print dimension.
- [ ] Model choice aligns with subject type (SwinIR/Real-ESRGAN for faithful products; low-denoise Flux-upscale for creative detail).
- [ ] Plastic-skin and over-sharpening safeguards are explicitly specified when portraits or organic textures are present.
- [ ] Text, logos, and product labels are flagged for preservation rather than generative hallucination.
- [ ] Output format, color space, and concrete parameter templates match [references/templates.md](./references/templates.md).
- [ ] Print sizing math (`cm / 2.54 x 300`) is verified without unintended resampling distortion.
