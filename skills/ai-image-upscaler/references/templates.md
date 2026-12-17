# AI Image Upscaler - Templates & Examples

## 1. English Template: E-Commerce & Print Upscale Plan

### Input Summary
- **Source:** `900 x 1200 px` JPEG (72 DPI, mild compression blocking around product edges)
- **Target:** A4 Print Flyer (`21.0 x 29.7 cm` at `300 DPI` = `2480 x 3508 px`) + E-Commerce Zoom (`2400 x 3200 px`)
- **Subject:** Linen Summer Dress on Studio Backdrop

### Recommended Pipeline
1. **Pre-Clean Pass:** Run subtle JPEG deblocking (`denoise: 0.15`) before upscaling so compression squares are not amplified.
2. **Primary Upscale (`4x` -> downscale to exact target):**
   - **Model:** `SwinIR-M (4x)` or `RealESRGAN_x4plus` (if prioritizing speed)
   - **Tile Size:** `512 px` with `32 px` overlap (prevents tile seams)
   - **Target Output:** `3600 x 4800 px`, then bicubic-sharper downscale to `2480 x 3508 px` (300 DPI).
3. **Texture & Skin Guardrails (if model portrait):**
   - Keep `Face Restore (CodeFormer/GFPGAN)` weight at `0.35-0.45` to preserve natural pores.
   - Add `1.5% monochromatic film grain` post-upscale so fabric weave and skin avoid a waxy/plastic finish.
4. **Print Export Settings:**
   - Format: `16-bit TIFF` or `Lossless PNG`
   - Color Space: `sRGB` for digital/inkjet; soft-proof to `CMYK (FOGRA39)` for offset printing.
   - Final Output Sharpening: `Unsharp Mask - Amount: 50%, Radius: 1.0 px, Threshold: 2`.

---

## 2. Mẫu Tiếng Việt: Kế hoạch nâng cấp ảnh chân dung & sản phẩm cho in ấn

### Tóm tắt đầu vào & mục tiêu
- **Ảnh gốc:** `800 x 800 px` (ảnh sản phẩm mỹ phẩm tải từ web, hơi mờ viền chữ trên nhãn)
- **Mục tiêu:** Ảnh bìa TMĐT sắc nét (`2400 x 2400 px`) và in standee/catalogue (`300 DPI`, kích thước `20 x 20 cm` = `2362 x 2362 px`)

### Cấu hình mô hình đề xuất (Flux-Upscale / ComfyUI hoặc Real-ESRGAN)
1. **Bước 1 - Phóng đại giữ nguyên cấu trúc (`2x` hoặc `4x`):**
   - **Mô hình chính:** `RealESRGAN_x4plus` (hệ số `4x` ra `3200 x 3200 px`, sau đó thu về `2400 x 2400 px` để viền sắc hơn).
   - **Nếu dùng Flux-Upscale / Tile Diffusion:**
     - `Denoise Strength`: `0.22` (giữ dưới `0.30` để không làm biến dạng chữ trên nhãn chai).
     - `ControlNet Tile Weight`: `0.85`
     - `Prompt bổ trợ`: `"sharp studio product photography, crisp label typography, subtle frosted glass texture, natural reflections, 8k detail"`
2. **Bước 2 - Tránh bệt da / giả nhựa (nếu có người mẫu cầm sản phẩm):**
   - Tắt hoặc giảm `Face Restoration` xuống `0.30`.
   - Thêm `1-2% noise/grain` nhẹ ở lớp trên cùng để giữ độ chân thực của làn da và bề mặt hộp giấy.
3. **Bước 3 - Chuẩn hóa xuất file in ấn 300 DPI:**
   - Đặt lại `Resolution = 300 Pixels/Inch` (không tích `Resample` nếu đã đủ `2362 x 2362 px`).
   - Xuất file `PNG` (đăng sàn TMĐT) hoặc `TIFF/PDF` hệ màu `CMYK` (gửi nhà in).

---

## 3. Quick DPI Reference Table (Bảng quy đổi kích thước 300 DPI)

| Print Format | Physical Size | Required Pixels (300 DPI) | Recommended Scale from 1000 px |
| :--- | :--- | :--- | :--- |
| A5 Flyer | 14.8 x 21.0 cm | 1748 x 2480 px | 2x - 3x |
| A4 Poster / Catalog | 21.0 x 29.7 cm | 2480 x 3508 px | 4x |
| A3 Poster | 29.7 x 42.0 cm | 3508 x 4961 px | 4x (or 2x then 2x) |
| Square Packaging Card | 15.0 x 15.0 cm | 1772 x 1772 px | 2x |
| Shopee / Lazada Hero | Web / Mobile | 2000 x 2000 px | 2x (72 DPI sRGB) |

## 4. Parameter Cheat Sheet by Subject (Thông số nhanh theo chủ thể)

| Subject Type | Best Model | Denoise / Creativity | Face Restore Weight |
| :--- | :--- | :--- | :--- |
| Product & Label | `RealESRGAN_x4plus` / `SwinIR` | `0.15 - 0.25` | Off (`0.0`) |
| Portrait / Model | `RealESRGAN` + `CodeFormer` | `0.20 - 0.30` | `0.30 - 0.45` |
| Soft AI Art | `Flux-Upscale` / `Tile` | `0.25 - 0.35` | `0.25` (if faces) |
| Vector / Flat Logo | Redraw in SVG (avoid AI upscale) | N/A | Off |
