# pdp-videos/dec-reels-202612 — Roaming 12 月 IG Reels（商品頁 LOOKBOOK MOTION）

2026-12-27 建立（GTM v71 用）。12 月 IG Reels 的 720p 靜音循環 MP4＋封面 JPG，加上共用載入器 `loader.js`。

- MP4：`{slug}_720p.mp4`（720×1280、30fps、H.264 High@4.0、yuv420p、bt709、無音軌、+faststart）
- Poster：`{slug}_poster.jpg`（720×1280、JPEG q90）
- `loader.js`：由 GTM 標籤「RM - Dec Reels Motion Loader (v1)」（tag 58，觸發：Roaming 商品頁 /products/）載入；以 PID 對應影片，命名空間 `rm-dr`。

## v2 追加（2026-12-27 19:00 KST 上傳，GTM 不變＝仍 v71／tag 58／0 額外 tag）

1. **J261272 Aurelian**（PID `6b30a5af1c7ea9092acb618a`／slug `aurelian-fox-fur-down-jacket`）：讀 `.ProductDetail-description-content`，把描述內預留的 `LOOKBOOK MOTION` 佔位區塊加上 `rm-dr-hide` 隱藏，原位插入 `section#rm-dr-motion.rm-dr--au`：`Lookbook Motion`（Cormorant Garamond Italic 500、32px）＋3 支直向影片，細字斜體小標 `2025 Seoul Winter`／`Snow Test · -3°C`／`Bestseller Story`。影片在 `../j261272-aurelian/`（`01_DRUIDSckwxx`、`02_CmtPGbkLbKx`、`03_CmoZ20tuYG-`）。
2. **D261251 Hepburn**（PID `696f5b0e1247703d4953242e`）：只加 `#13` 開箱 Reel（`13_DhJ2o87HXe0_D261251`，本資料夾），插在既有 tag 40 `#rm-fitting-clip` **後面**（`fit.nextSibling`），`FITTING CLIP` 本身不動；`#17` 抽獎櫥窗不放。
3. 其餘 12 個 SKU（13 支）行為與 v1 完全相同。
4. J261272 另外自帶 Google Fonts `Cormorant Garamond:ital,wght@1,400;1,500`（`link#rm-dr-fonts`），因為網站原本只載入正體 500/600。

來源：`work/ig_dec_reels_batch_v71_20261227/manifest.json`、`work/j261272_videos_20261227/`
