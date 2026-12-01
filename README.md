# 香川・尋找呆呆獸之旅

2026/12/23 至 2027/01/01，10 天 9 夜、不自駕的香川旅行頁面，含小豆島兩天一夜單車環島。使用 Vite + TypeScript 開發與建置。

## 環境與啟動

建議使用 Node.js 24 LTS。相依套件的最低要求為 Node.js 20.19 或 22.12 以上。

```bash
npm ci
npm run dev
```

開啟終端機顯示的本機網址（預設為 http://localhost:5173）。

## 常用指令

| 指令                | 用途                                 |
| ------------------- | ------------------------------------ |
| `npm run dev`       | 啟動開發伺服器，修改檔案後自動更新   |
| `npm run typecheck` | 執行 TypeScript 嚴格型別檢查         |
| `npm run build`     | 先檢查型別，再將正式版輸出到 `dist/` |
| `npm run preview`   | 在本機預覽已建置的 `dist/`           |
| `npm run format`    | 使用 Prettier 格式化專案檔案         |

## 檔案結構

```text
index.html        頁面結構與 TypeScript 入口
src/main.ts       行程渲染、分頁、進度、日期、分享與列印
src/data.ts       已訂機票日期、18 面井蓋、10 天行程、行前清單與資料型別
src/route-map.ts  Leaflet 路線地圖、每日篩選、收藏同步與補收模式
src/mascot-shops.ts  呆呆獸吉祥物娃娃販售點與地址
src/hello-cycling-stations.json  HELLO CYCLING 官方站點座標快照
src/noodle-rankings.json  香川烏龍麵及拉麵排名快照
src/noodle-list.ts  麵店榜單篩選、搜尋與分頁載入
src/shodoshima-route.ts  小豆島單車環島的地圖路線預覽
src/fullscreen.ts 地圖全螢幕切換、視窗模式備援與鍵盤操作
src/style.css     頁面樣式、響應式配置與列印樣式
tsconfig.json     TypeScript 嚴格模式設定
```

網站 favicon 為手繪 32×32 網格的 8-bit 呆呆獸頭像，透明背景；原始檔位於 `public/favicon.svg`，另提供 16×16、32×32 PNG 與包含兩種尺寸的 `favicon.ico`。

行程日期取自 `src/data.ts` 的已訂機票日期。收集進度、行前清單與選取的日期儲存在瀏覽器的 `localStorage`。資料以相同網站來源（協定、主機、連接埠）為範圍，切換網址後不會自動搬移。井蓋圖片仍從 Pokémon 官方網站載入，需要網路連線。

## 部署

執行 `npm run build` 後，將 `dist/` 部署到靜態網站服務。原始 `index.html` 需透過 Vite 開發或建置，不能直接雙擊執行 TypeScript。

若部署在子路徑（例如 GitHub Pages 的專案網站），請指定該路徑：

```bash
npm run build -- --base=/kagawa-slowpoke-journey/
```

### GitHub Pages 自動部署

已提供 `.github/workflows/deploy-pages.yml`。推送至 `main` 或在 Actions 頁面手動執行 **Deploy to GitHub Pages**，即可依序安裝相依套件、執行 TypeScript 檢查、建置並部署 `dist/`。

首次部署前，到 repository 的 **Settings → Pages → Build and deployment → Source** 選擇 **GitHub Actions**。Workflow 會依 Pages 設定自動取得 Vite 的部署子路徑，不需要額外設定 token 或修改本機開發路徑。

預設網站網址：<https://raywang2.github.io/kagawa-slowpoke-journey/>。

## 路線地圖

地圖使用 Leaflet 與 OpenStreetMap 底圖，不需要 API 金鑰。地圖與逐日行程共用地圖上方的下拉選單（18 面全覽、D1–D10）。選擇日期或點選每日卡片即可同步更新兩者，重新整理後會還原選項。全覽顯示全部井蓋，單日檢視顯示當日井蓋、主要景點和交通節點。編號依行程資料自動產生，勾選收藏後地圖同步顯示完成標記。

地圖虛線僅表示井蓋收集順序，並非實際道路、鐵道或渡輪航線；中間轉乘站與選配景點仍以文字行程為準。點選標記可開啟 Google Maps 位置導航。底圖需連線，載入失敗時會提供重試，地點清單與導航連結仍可使用。OpenStreetMap 署名保留在地圖右下角，使用方式須遵守其[圖磚使用政策](https://operations.osmfoundation.org/policies/tiles/)。

D4、D5 用實線預覽從土庄港出發和返回的單車路線，兩段在坂手港附近相接。預覽取自官方 GPX 並簡化座標，騎乘導航應使用完整 GPX，景點、井蓋與住宿的短程繞路可依逐日行程安排。 [Setouchi Vélo KG-2](https://setouchivelo.jp/route/route-291/)

「18 面收集圖鑑」與逐日行程的勾選共用同一份收藏狀態，勾選或取消會同步更新兩處、收集進度與地圖完成標記；沿用既有儲存鍵，原有收藏可直接保留。圖鑑的「在地圖查看」可定位該井蓋並切換到對應日期。地圖以井蓋縮圖標出實際座標，點開可查看大圖、位置與 Google Maps 導航連結。

「景點總覽」依日期列出行程中的景點、選配景點與 18 面人孔蓋。同一行程站點若同時包含景點與人孔蓋，會共用一個項目並標示「人孔蓋」。點選任何項目會切換日期並開啟地圖上的對應標記。

「麵店榜單」取自 `rawdata/2026 香川/` 提供的 2026/11/30 排名快照，有 179 筆烏龍麵和 172 筆拉麵資料。清單可按麵種、地區、店名、地址或品項搜尋。店卡可定位至地圖，地圖的「麵店」圖層以店頁 ID 合併重複標記。代表照片放在 `public/noodles/`，有照片來源的條目會顯示來源連結。

香川寶可夢中心以金色精靈球顯示於全覽與 D1。點選「定位香川寶可夢中心」會切到 D1 並開啟店舖彈窗，提供官方地址、營業時間、官方頁面與座標導航；店舖座標取自[官方店舖頁](https://shop.pokemon.co.jp/en/shop/pokemoncenter-kagawa/)的 Google Maps 連結。

「娃娃販售點」和「HELLO CYCLING」可各自開關，並疊加到任一天或全覽。販售點以綠色購物袋標示三英貿易名單的 21 個櫃位，共 20 個地點。縮小時以綠色數字顯示附近店家數。高松機場共用航廈標記，彈窗提供兩個櫃位所在區域。開啟圖層後，可展開地圖旁的販售點清單來定位店家。

「HELLO CYCLING」資料取自[官方香川地圖](https://www.hellocycling.jp/station/kagawa/)的站點快照。放大地圖或點選分群可查看名稱、地址與導航，租借車輛、電量及還車空位請查官方 App。各日行程標示單車是否適合當天安排。

地圖右上角的「全螢幕」可展開整張地圖，並保留下拉選單、縮放與重設視野功能。桌機使用瀏覽器原生全螢幕；不支援或拒絕原生全螢幕時，改用填滿視窗的模式。可按「離開全螢幕」或 Esc 退出。手機全螢幕模式將空間留給地圖，地點清單可退出後查看。
