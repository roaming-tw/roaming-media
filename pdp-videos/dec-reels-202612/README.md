# pdp-videos/dec-reels-202612 — Roaming 12 月 IG Reels（商品頁 LOOKBOOK MOTION）

2026-12-27 建立（GTM v71 用）。13 支 12 月 IG Reels 的 720p 靜音循環 MP4＋封面 JPG（共 26 檔），加上共用載入器 `loader.js`。

- MP4：`{slug}_720p.mp4`（720×1280、30fps、H.264 High@4.0、yuv420p、bt709、無音軌、+faststart）
- Poster：`{slug}_poster.jpg`（720×1280、JPEG q90）
- `loader.js`：由 GTM 標籤「RM - Dec Reels Motion Loader (v1)」（觸發：Roaming 商品頁 /products/）載入；以 PID 對應影片，插在商品說明 `.ProductDetail-additional-content` 最上方（`<ul>` 之前），命名空間 `rm-dr`。
- 不含 D261251（Hepburn）的 #13／#17（該商品頁已有既有的 `RM - D261251 Fitting Clip (v1)`，待另行決定）。

來源：`work/ig_dec_reels_batch_v71_20261227/manifest.json`
