# Coding Home 程式家教

六角學院切版直播班第六週作業。Coding Home 是程式家教的示範網站，可以依分類找課程、認識老師，並走完報名、付款到完成訂購的示範流程。

[線上展示](https://hex-f2e-live-week6-coding-home.piafyoyo06.workers.dev/) · [Adobe XD 設計稿](https://xd.adobe.com/view/ec5c5da0-6d93-4e78-bd3b-c8e9584fde44-b90f/) · [課程素材](https://github.com/hexschool/2022-web-layout-training/tree/main/week6-202207) · [UI Kit](https://hex-f2e-live-week6-coding-home.piafyoyo06.workers.dev/ui-kit/)

## 功能特色

- 在課程列表依分類篩選，篩選結果會記在網址，可以分享或返回上一頁。
- 從課程詳情選擇堂數，報名頁會帶入選項並計算總金額。
- 用日曆選擇預約日期，再以信用卡、分期、超商或 ATM 完成示範付款。
- 學員心得的圖片與文字同步輪播，可以點按鈕、點圓點、拖曳或用鍵盤切換。
- 登入視窗可用 Esc 或點擊背景關閉。登入後可在「我的課程」查看報名紀錄。
- 標誌打字、插圖漂浮、程式語言列循環播放，內容捲動到畫面時淡入。
- 捲軸、文字反白和下拉選單都配合網站的深色與綠色。

## 使用技術

| 項目 | 使用 |
| --- | --- |
| 框架 | Astro 7，建置為靜態網頁 |
| 樣式 | Tailwind CSS 4 |
| 語言 | TypeScript 6 |
| 輪播與日曆 | Swiper、vanillajs-datepicker，都是設計稿指定的套件 |
| 字型 | 以 Fontsource 自行提供 Noto Sans TC 和 Azeret Mono |
| 部署 | Cloudflare Workers Static Assets，以 Wrangler 4 部署。找不到的網址由一支小 Worker 回應 |
| 型別檢查 | `@astrojs/check`，檢查 `.astro` 與 `.ts` 檔 |

## 頁面與流程

| 路由 | 內容 |
| --- | --- |
| `/` | 首頁：主視覺、特色、上課流程、程式語言、推薦課程、文章和學員心得 |
| `/courses/` | 課程列表與分類篩選 |
| `/courses/html/` | 課程詳情。其他四門課程的詳情為設計稿外補做 |
| `/courses/html/checkout/` | 課程報名，五門課程各有一頁 |
| `/checkout/payment/` | 信用卡付款。分期、超商和 ATM 的內容為設計稿外補做 |
| `/checkout/success/` | 完成訂購 |
| 登入視窗 | 每一頁都能從頁首開啟 |
| `/account/` | 我的課程（設計稿外補做） |
| `/articles/frontend-roadmap/` 等三篇 | 文章內容（設計稿外補做） |
| `/teach/` | 導師申請，從首頁的「立即預約」進入（設計稿外補做） |
| `/contact/` | 洽談報價，從課程詳情進入（設計稿外補做） |
| `/ui-kit/` | 色彩、字型、圖示、元件與動態效果（設計稿外補做） |
| 其他網址 | 404 頁（設計稿外補做） |

建議的試用順序：課程列表 → 課程詳情 → 課程報名 → 付款 → 完成訂購 → 登入 → 我的課程。

## 本機開發

Node.js 版本記錄在 `.nvmrc`，可用的範圍請看 `package.json` 的 `engines`。

```sh
npm ci
npm run dev
```

| 指令 | 作用 |
| --- | --- |
| `npm ci` | 依 `package-lock.json` 安裝套件 |
| `npm run dev` | 啟動開發伺服器 |
| `npm run check` | 檢查型別 |
| `npm run build` | 建置到 `dist/` |
| `npm run verify` | 依序檢查型別和建置，GitHub Actions 也執行這個指令 |
| `npm run preview` | 在本機預覽建置結果，需先建置 |

## 專案結構

| 路徑 | 內容 |
| --- | --- |
| `src/pages/` | 各路由的頁面 |
| `src/layouts/Site.astro` | 全站版型，包含頁首、頁尾和登入視窗 |
| `src/components/` | 卡片、欄位、輪播、報名進度等共用元件 |
| `src/data/` | 課程、文章、付款方式與圖示的資料 |
| `src/scripts/` | 選單、登入、表單檢查與報名流程的瀏覽器程式 |
| `src/styles/global.css` | 設計變數、共用樣式與動態效果 |
| `src/assets/` | 課程素材與從設計稿匯出的插圖 |
| `worker/index.ts` | 找不到檔案時回應 404 頁，並禁止快取 |
| `public/_headers` | 靜態資源的快取設定 |

## 設計與實作說明

### 設計變數

顏色和字級集中在 `global.css` 的 `@theme`。內容最寬 1296px，桌機欄距 24px，手機左右邊距 12px。設計稿提供 1440px 和 360px 兩種寬度，中間的寬度依內容調整欄數。

### 設計師留言

- 學員心得的切換按鈕會讓圖片和右側文字同步輪播。
- 首頁特色區的圖示在預設狀態就使用彩色，不分裝置。

### 與設計稿的差異

- 設計稿的分類有「資料庫/資料科學」，但沒有對應的課程，所以新增一門 SQL 課程。
- 課程詳情的推薦區在設計稿中包含目前這門課程，實作時換成另一門。
- 設計稿的程式語言重複出現 SQL 和 Python，改用 C# 和 TypeScript，並補上其他語言讓整列可以循環。
- Python 課程在首頁是 NT$2200，在列表是 NT$2000，統一使用 NT$2200。
- 設計稿手機版的課程卡片間距不一致，實作時統一為 24px。
- 報名頁的金額是單價乘以堂數，並列出計算方式。

### 示範資料的限制

- 沒有後端。登入不會驗證帳號，信箱和密碼都不會儲存。
- 付款不會扣款，請勿輸入真實的卡號。卡號、姓名、電話、Email 和上課地點都不會儲存。
- 瀏覽器只會記住登入狀態，以及報名的課程、堂數、付款方式和日期。
- 導師申請和洽談報價不會寄送內容。

### 動態效果

系統設定為「減少動態效果」時，動畫都會停用，程式語言列改為可以左右捲動。

### 套件版本

- TypeScript 停在 6。`@astrojs/check` 還不支援 TypeScript 7。
- Fontsource 停在 5。升級到 6 之前，需要重新比對文字寬度與換行。
- `package.json` 的 `overrides` 將 SVGO 使用的 `css-select` 與 `css-what` 換成已修復漏洞的版本。移除前請先確認 `npm audit` 沒有回報漏洞。

## 部署

GitHub Actions 會驗證推送到 `main` 的提交，以及以 `main` 為目標的 Pull Request。推送 `main` 後，Cloudflare Workers Builds 也會執行 `npm run verify` 並部署。需要手動部署時，先執行 `npm run build`，再執行 `npm run deploy`，這個指令需要登入 Cloudflare。
