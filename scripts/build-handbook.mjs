import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const WEEKDAYS_ZH = ["日", "一", "二", "三", "四", "五", "六"];

function formatDateZh(date) {
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  const w = WEEKDAYS_ZH[date.getUTCDay()];
  return `${m}/${d}（${w}）`;
}

async function main() {
  const server = await createServer({
    root: rootDir,
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "error",
  });

  try {
    const dataMod = await server.ssrLoadModule("/src/data.ts");
    const transitMod = await server.ssrLoadModule("/src/transit-schedule.ts");
    const uiMod = await server.ssrLoadModule("/src/i18n/ui.ts");

    const { bookedTrip, days, getTripDate, lids, placeKey, prepItems } =
      dataMod;
    const { getTransitSchedule } = transitMod;
    const { meals, extraFood, intro } = await server.ssrLoadModule("/src/food-guide.ts");
    const { default: food } = await server.ssrLoadModule("/src/food-guide.json");
    if (food.days.length !== days.length) throw new Error("Food guide and itinerary day counts differ");
    const zhShrines = uiMod.uiStrings.zh.shrines;

    // Collect 18 lids in collection order with day number
    const orderedLids = [];
    const seenLid = new Set();
    days.forEach((d, idx) => {
      const dayNum = idx + 1;
      for (const stop of d.stops) {
        if (stop.lid && !seenLid.has(stop.lid)) {
          seenLid.add(stop.lid);
          orderedLids.push({
            order: orderedLids.length + 1,
            id: stop.lid,
            dayNum,
            dateStr: formatDateZh(getTripDate(idx)),
            lid: lids[stop.lid],
          });
        }
      }
    });

    // Collect shrines & temples
    const shrinesMap = new Map();
    days.forEach((d, idx) => {
      const dayNum = idx + 1;
      const dayTag = `D${String(dayNum).padStart(2, "0")} ${formatDateZh(getTripDate(idx))}`;
      for (const stop of d.stops) {
        const place = stop.place;
        if (!place?.goshuin) continue;
        const key = placeKey(place);
        const existing = shrinesMap.get(key);
        if (existing) {
          if (!existing.dayTags.includes(dayTag)) existing.dayTags.push(dayTag);
          if (!stop.optional) existing.optional = false;
        } else {
          shrinesMap.set(key, {
            name: place.name,
            address: place.address,
            location: place.location,
            description: place.description,
            kind: place.goshuin.kind === "shrine" ? "神社" : "寺院",
            pilgrimage: place.goshuin.pilgrimage
              ? zhShrines.pilgrimages[place.goshuin.pilgrimage]
              : "",
            optional: Boolean(stop.optional),
            dayTags: [dayTag],
          });
        }
      }
    });
    const shrines = [...shrinesMap.values()];

    // Build day overview table rows
    const overviewRows = days
      .map((d, idx) => {
        const dayNum = idx + 1;
        const dateStr = formatDateZh(getTripDate(idx));
        const lidCount = d.stops.filter((s) => s.lid).length;
        return `<tr>
          <td class="col-day"><strong>D${String(dayNum).padStart(2, "0")}</strong></td>
          <td class="col-date">${escapeHtml(dateStr)}</td>
          <td>${escapeHtml(d.t)}</td>
          <td class="col-center">${lidCount > 0 ? `${lidCount} 面` : "—"}</td>
          <td>${escapeHtml((d.night ?? "返程搭機").split("・")[0])}</td>
        </tr>`;
      })
      .join("\n");

    // Build daily pages
    let cumulativeLids = 0;
    const dayPagesHtml = days
      .map((d, idx) => {
        const dayNum = idx + 1;
        const dayDate = getTripDate(idx);
        const dateStr = formatDateZh(dayDate);
        const isoDate = dayDate.toISOString().split("T")[0];
        const schedule = getTransitSchedule(isoDate);
        const dayLidCount = d.stops.filter((s) => s.lid).length;
        cumulativeLids += dayLidCount;

        const transitListHtml = d.transit?.length
          ? `<div class="box transit-box">
              <div class="box-title">當日時間軸與交通概覽</div>
              <ul class="compact-list">
                ${d.transit.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
              </ul>
            </div>`
          : "";

        let scheduleHtml = "";
        if (schedule?.legs?.length) {
          const legRows = schedule.legs
            .map((leg) => {
              const [preferred, ...alts] = leg.options;
              const altText = alts.length ? alts.join(" / ") : "—";
              return `<tr>
                <td><strong>${escapeHtml(leg.label.zh)}</strong></td>
                <td class="mono primary-time">${escapeHtml(preferred)}</td>
                <td class="mono">${escapeHtml(altText)}</td>
              </tr>`;
            })
            .join("\n");
          const noteHtml = schedule.note
            ? `<p class="schedule-note">※ ${escapeHtml(schedule.note.text.zh)}</p>`
            : "";
          scheduleHtml = `<div class="box">
            <div class="box-title">離線交通時刻表（首選班次與備案）</div>
            <table class="data-table timetable">
              <thead>
                <tr>
                  <th>區間 / 路線</th>
                  <th style="width: 22%">首選班次</th>
                  <th style="width: 30%">前後備案</th>
                </tr>
              </thead>
              <tbody>${legRows}</tbody>
            </table>
            ${noteHtml}
          </div>`;
        }

        const coreStops = d.stops.filter((s) => !s.optional);
        const optionalStops = d.stops.filter((s) => s.optional);

        const renderStopItem = (stop) => {
          const isLid = Boolean(stop.lid);
          const lidObj = stop.lid ? lids[stop.lid] : null;
          const title = lidObj
            ? `【呆呆獸井蓋】${lidObj.n}`
            : stop.title || stop.place?.name || "";
          const address = stop.place?.address || "";
          const location = lidObj ? lidObj.loc : stop.place?.location || "";
          const coords = lidObj
            ? lidObj.c
            : stop.place
              ? stop.place.coordinates.map((v) => v.toFixed(4)).join(", ")
              : "";
          const badge = isLid
            ? `<span class="tag tag-lid">井蓋</span>`
            : stop.optional
              ? `<span class="tag tag-opt">備選</span>`
              : stop.place?.badge?.className === "hotel-badge"
                ? `<span class="tag tag-hotel">宿</span>`
                : stop.place?.badge?.className === "transit-badge"
                  ? `<span class="tag tag-port">交</span>`
                  : "";
          const metaParts = [
            location,
            address ? address : "",
            isLid && coords ? coords : "",
          ].filter(Boolean);
          const descLimit = stop.optional ? 68 : 115;
          const rawDesc = stop.m || "";
          const shortDesc =
            rawDesc.length > descLimit
              ? `${rawDesc.slice(0, descLimit)}…`
              : rawDesc;
          return `<li class="stop-row${stop.optional ? " is-opt" : ""}">
            <span class="chk" aria-hidden="true">☐</span>
            <div class="stop-body">
              <div class="stop-head">${badge}<strong>${escapeHtml(title)}</strong></div>
              ${metaParts.length ? `<div class="stop-meta">${escapeHtml(metaParts.join("｜"))}</div>` : ""}
              ${shortDesc ? `<div class="stop-desc">${escapeHtml(shortDesc)}</div>` : ""}
            </div>
          </li>`;
        };

        const topGridHtml =
          transitListHtml && scheduleHtml
            ? `<div class="day-top-grid">${transitListHtml}${scheduleHtml}</div>`
            : `${transitListHtml}${scheduleHtml}`;

        const stopsHtml = `<div class="box">
          <div class="box-title">主要停靠點與景點</div>
          <ul class="stop-list stop-list-2col">
            ${coreStops.map(renderStopItem).join("\n")}
          </ul>
          ${
            optionalStops.length
              ? `<div class="sub-title">順路備選景點（視天氣與時間彈性增減）</div>
                 <ul class="stop-list stop-list-2col opt-list">
                   ${optionalStops.map(renderStopItem).join("\n")}
                 </ul>`
              : ""
          }
        </div>`;

        const tipsHtml =
          d.tip || d.field
            ? `<div class="tips-row">
                ${d.tip ? `<div class="tip-box"><strong>小提醒：</strong>${escapeHtml(d.tip)}</div>` : ""}
                ${d.field ? `<div class="tip-box tip-field"><strong>現場備忘：</strong>${escapeHtml(d.field)}</div>` : ""}
              </div>`
            : "";

        return `<section class="page day-page">
          <div class="page-inner">
            <header class="day-header">
              <div>
                <div class="day-kicker">DAY ${String(dayNum).padStart(2, "0")} ｜ ${escapeHtml(isoDate)} ${escapeHtml(dateStr)}</div>
                <h2>${escapeHtml(d.t)}</h2>
                <p class="day-sub">${escapeHtml(d.sub)}</p>
              </div>
              <div class="day-badges">
                <div class="stat-pill">當日井蓋 <strong>${dayLidCount}</strong> 面（累計 ${cumulativeLids}/18）</div>
                <div class="stat-pill">住宿：${escapeHtml((d.night ?? "返程搭機").split("・")[0])}</div>
              </div>
            </header>
            ${topGridHtml}
            ${stopsHtml}
            <div class="box food-box">
              <div class="box-title">順路美食 ｜ ${escapeHtml(food.days[idx].area.zh)}</div>
              ${meals(food.days[idx], "zh")}
            </div>
            ${tipsHtml}
          </div>
        </section>`;
      })
      .join("\n");

    // 18 Lids checklist table
    const lidsRowsHtml = orderedLids
      .map(
        (item) => `<tr>
          <td class="col-center">☐</td>
          <td class="col-center"><strong>#${String(item.order).padStart(2, "0")}</strong></td>
          <td class="col-day">D${String(item.dayNum).padStart(2, "0")} ${escapeHtml(item.dateStr)}</td>
          <td><strong>${escapeHtml(item.lid.n)}</strong></td>
          <td>${escapeHtml(item.lid.loc)}</td>
          <td class="mono">${escapeHtml(item.lid.c)}</td>
        </tr>`,
      )
      .join("\n");

    // Shrines table
    const shrinesRowsHtml = shrines
      .map(
        (s) => `<tr>
          <td class="col-center">☐</td>
          <td>${escapeHtml(s.dayTags.join(" / "))}</td>
          <td>
            <span class="tag ${s.optional ? "tag-opt" : "tag-lid"}">${s.optional ? "備選" : "必訪"}</span>
            <span class="tag tag-port">${escapeHtml(s.kind)}${s.pilgrimage ? `・${escapeHtml(s.pilgrimage)}` : ""}</span>
          </td>
          <td><strong>${escapeHtml(s.name)}</strong><div class="small-addr">${escapeHtml(s.address)}</div></td>
          <td>${escapeHtml(s.description)}</td>
        </tr>`,
      )
      .join("\n");

    // Prep checklist
    const prepListHtml = prepItems
      .map((parts) => {
        const text = parts
          .map((p) => (typeof p === "string" ? p : p.text))
          .join("");
        return `<li><span class="chk">☐</span><span>${escapeHtml(text)}</span></li>`;
      })
      .join("\n");

    const generatedAt = new Date().toLocaleDateString("zh-TW", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

    const html = `<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>香川・尋找呆呆獸之旅｜10天9夜離線紙本旅遊手冊</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 8mm 9mm;
    }
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: 0;
      font-family: "Hiragino Sans", "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif;
      color: #1f2430;
      background: #f3f1ec;
      font-size: 8.6pt;
      line-height: 1.38;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 50;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 18px;
      background: #232738;
      color: #fff;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    }
    .toolbar-title {
      font-weight: 700;
      font-size: 14px;
    }
    .toolbar-actions {
      display: flex;
      gap: 10px;
      align-items: center;
    }
    .toolbar-btn {
      appearance: none;
      border: 0;
      border-radius: 999px;
      padding: 7px 16px;
      font: inherit;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .toolbar-btn-primary {
      background: #e26d8a;
      color: #fff;
    }
    .toolbar-btn-secondary {
      background: rgba(255, 255, 255, 0.14);
      color: #fff;
    }
    .book {
      max-width: 210mm;
      margin: 14px auto 28px;
      display: grid;
      gap: 14px;
    }
    .page {
      background: #fff;
      width: 210mm;
      height: 297mm;
      padding: 8mm 9mm;
      overflow: hidden;
      border-radius: 6px;
      box-shadow: 0 2px 14px rgba(0, 0, 0, 0.08);
      page-break-after: always;
      break-after: page;
    }
    .page-inner {
      width: 100%;
    }
    .page:last-child {
      page-break-after: auto;
      break-after: auto;
    }
    .box.food-box {
      background: #fff6e8;
      font-size: 9pt;
      line-height: 1.45;
    }
    .food-box h3 { margin: 4px 0; font-size: 9pt; }
    .food-box a { color: #244b83; }
    .food-list { list-style: none; margin: 0; padding: 0; }
    .food-list li + li { margin-top: 4px; }
    .food-list strong::after { content: "　"; }
    .day-top-grid {
      display: grid;
      grid-template-columns: 0.92fr 1.08fr;
      gap: 7px;
      margin-bottom: 7px;
      align-items: start;
    }
    .day-top-grid .box {
      margin-bottom: 0;
    }
    .stop-list-2col {
      grid-template-columns: 1fr 1fr;
      gap: 4px 10px;
    }
    .stop-list-2col .stop-row {
      border-bottom: 1px dotted #e3e6ee;
      padding-bottom: 3px;
    }
    .cover-banner {
      border-radius: 10px;
      padding: 14px 18px;
      background: linear-gradient(135deg, #f8d8e1 0%, #fef4d9 100%);
      border: 1.5px solid #e7a7b8;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      margin-bottom: 12px;
    }
    .cover-banner h1 {
      margin: 2px 0 4px;
      font-size: 19pt;
      line-height: 1.2;
      color: #232738;
    }
    .cover-kicker {
      font-size: 8.5pt;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #a43b57;
      text-transform: uppercase;
    }
    .cover-meta {
      font-size: 9.5pt;
      font-weight: 700;
      color: #363c52;
    }
    .cover-stamp {
      text-align: center;
      background: #fff;
      border: 2px solid #d45b79;
      border-radius: 10px;
      padding: 8px 14px;
      flex: none;
    }
    .cover-stamp strong {
      display: block;
      font-size: 20pt;
      line-height: 1;
      color: #d45b79;
    }
    .cover-stamp span {
      font-size: 8pt;
      font-weight: 700;
      color: #4b5166;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-bottom: 10px;
    }
    .box {
      border: 1px solid #d8dce6;
      border-radius: 8px;
      padding: 8px 10px;
      margin-bottom: 8px;
      background: #fff;
    }
    .transit-box {
      background: #fdf8fa;
      border-color: #ecc6d1;
    }
    .box-title {
      font-size: 9.5pt;
      font-weight: 800;
      color: #232738;
      border-left: 3.5px solid #d45b79;
      padding-left: 7px;
      margin-bottom: 6px;
    }
    .sub-title {
      font-size: 8.5pt;
      font-weight: 800;
      color: #9a520c;
      margin: 7px 0 4px;
      padding-top: 5px;
      border-top: 1px dashed #d8dce6;
    }
    .compact-list {
      margin: 0;
      padding-left: 16px;
      display: grid;
      gap: 2.5px;
      font-size: 8.6pt;
    }
    .data-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.4pt;
    }
    .data-table th,
    .data-table td {
      border: 1px solid #dde1ea;
      padding: 4px 6px;
      text-align: left;
      vertical-align: top;
    }
    .data-table th {
      background: #f3f5fa;
      font-weight: 800;
      color: #2c3247;
    }
    .timetable td {
      padding: 3.5px 6px;
    }
    .primary-time {
      font-weight: 800;
      color: #a43b57;
    }
    .mono {
      font-family: ui-monospace, "SFMono-Regular", Menlo, monospace;
      font-size: 8pt;
    }
    .col-day {
      white-space: nowrap;
      width: 1%;
    }
    .col-date {
      white-space: nowrap;
      width: 1%;
    }
    .col-center {
      text-align: center !important;
      white-space: nowrap;
      width: 1%;
    }
    .day-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      border-bottom: 2px solid #232738;
      padding-bottom: 7px;
      margin-bottom: 9px;
    }
    .day-kicker {
      font-size: 8.5pt;
      font-weight: 800;
      color: #b64362;
      letter-spacing: 0.04em;
    }
    .day-header h2 {
      margin: 1px 0 3px;
      font-size: 13.5pt;
      line-height: 1.25;
      color: #1f2430;
    }
    .day-sub {
      margin: 0;
      font-size: 8.4pt;
      color: #50576b;
    }
    .day-badges {
      display: grid;
      gap: 4px;
      flex: none;
      text-align: right;
    }
    .stat-pill {
      font-size: 8pt;
      background: #f4f6fb;
      border: 1px solid #d8dce6;
      border-radius: 6px;
      padding: 3px 8px;
      white-space: nowrap;
    }
    .stop-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      gap: 5px;
    }
    .stop-row {
      display: flex;
      align-items: flex-start;
      gap: 6px;
      padding-bottom: 4px;
      border-bottom: 1px dotted #e3e6ee;
    }
    .stop-row:last-child {
      border-bottom: 0;
      padding-bottom: 0;
    }
    .stop-row.is-opt {
      color: #4b5166;
    }
    .chk {
      font-size: 10pt;
      line-height: 1.2;
      flex: none;
      color: #363c52;
    }
    .stop-body {
      flex: 1;
      min-width: 0;
    }
    .stop-head {
      font-size: 9pt;
      line-height: 1.3;
    }
    .stop-meta {
      font-size: 7.8pt;
      color: #565d73;
      margin-top: 1px;
    }
    .stop-desc {
      font-size: 8.2pt;
      color: #303647;
      margin-top: 1.5px;
    }
    .tag {
      display: inline-block;
      font-size: 7.2pt;
      font-weight: 800;
      padding: 0.5px 5px;
      border-radius: 4px;
      margin-right: 4px;
      vertical-align: 1px;
    }
    .tag-lid {
      background: #fce4ec;
      color: #a43b57;
      border: 1px solid #efb6c6;
    }
    .tag-opt {
      background: #fff3e0;
      color: #a6570c;
      border: 1px solid #f0c28b;
    }
    .tag-hotel {
      background: #e8eefc;
      color: #29468c;
      border: 1px solid #b9c9f0;
    }
    .tag-port {
      background: #eef2f6;
      color: #3c465c;
      border: 1px solid #cfd6e3;
    }
    .schedule-note {
      margin: 5px 0 0;
      font-size: 8pt;
      color: #50576b;
      background: #f9f7ef;
      padding: 4px 7px;
      border-radius: 5px;
      border-left: 3px solid #d9a441;
    }
    .tips-row {
      display: grid;
      gap: 5px;
      margin-top: 4px;
    }
    .tip-box {
      font-size: 8.2pt;
      background: #f6f8fc;
      border: 1px solid #d9e0ef;
      border-left: 3px solid #3c5b9e;
      border-radius: 6px;
      padding: 5px 8px;
    }
    .tip-field {
      background: #fffaf0;
      border-color: #efdcb4;
      border-left-color: #c46b14;
    }
    .emergency-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      font-size: 8.3pt;
    }
    .small-addr {
      font-size: 7.6pt;
      color: #5a6176;
      margin-top: 1px;
    }
    .prep-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5px 14px;
      font-size: 8.4pt;
    }
    .prep-list li {
      display: flex;
      gap: 5px;
      align-items: flex-start;
    }
    .footer-note {
      margin-top: 8px;
      font-size: 7.8pt;
      color: #6b7285;
      text-align: right;
    }
    @media print {
      body {
        background: #fff;
      }
      .toolbar {
        display: none !important;
      }
      .book {
        max-width: none;
        margin: 0;
        display: block;
      }
      .page {
        width: auto;
        height: 280mm;
        padding: 0;
        border-radius: 0;
        box-shadow: none;
        margin: 0;
        overflow: hidden;
      }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <div class="toolbar-title">香川・尋找呆呆獸之旅｜10天9夜離線紙本旅遊手冊（A4 列印版）</div>
    <div class="toolbar-actions">
      <button type="button" class="toolbar-btn toolbar-btn-primary" onclick="window.print()">列印 / 另存 PDF</button>
      <a class="toolbar-btn toolbar-btn-secondary" href="./kagawa-handbook.pdf" download>下載 PDF 檔</a>
      <a class="toolbar-btn toolbar-btn-secondary" href="./">返回行程網站</a>
    </div>
  </div>

  <main class="book">
    <!-- COVER & OVERVIEW -->
    <section class="page">
      <div class="page-inner">
      <div class="cover-banner">
        <div>
          <div class="cover-kicker">Kagawa Slowpoke Quest · Offline Print Handbook</div>
          <h1>香川・尋找呆呆獸之旅 離線旅遊手冊</h1>
          <div class="cover-meta">
            日期：${escapeHtml(bookedTrip.departure)}（抵達 ${escapeHtml(bookedTrip.arrivalTime)}）— ${escapeHtml(bookedTrip.returnDate)}（起飛 ${escapeHtml(bookedTrip.takeoffTime)}）｜10天9夜・大眾運輸版
          </div>
        </div>
        <div class="cover-stamp">
          <strong>18</strong>
          <span>面人孔蓋全制霸</span>
        </div>
      </div>

      <div class="box">
        <div class="box-title">住宿速查表（搭計程車／問路可直接指給對方看）</div>
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 14%">住宿日期</th>
              <th style="width: 26%">飯店日文全名</th>
              <th style="width: 30%">日文地址</th>
              <th>交通與接駁備註</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>12/23–12/25</strong><br/>（2 晚）</td>
              <td>ホテルサンシャイン高松</td>
              <td>香川県高松市藤塚町3-17-15</td>
              <td>JR 栗林站步行 1 分；栗林公園步行約 12 分。</td>
            </tr>
            <tr>
              <td><strong>12/25–12/27</strong><br/>（2 晚）</td>
              <td>ベイリゾートホテル小豆島</td>
              <td>香川県小豆郡小豆島町古江乙16-3</td>
              <td>預約免費接駁（info@bayresort-shodoshima.jp）：12/25 土庄港発3便 17:15→17:50；12/27 ホテル発1便 08:30→09:05。</td>
            </tr>
            <tr>
              <td><strong>12/27–01/01</strong><br/>（5 晚）</td>
              <td>コトリ コワーキング＆ホステル琴平</td>
              <td>香川県仲多度郡琴平町720-15</td>
              <td>JR 琴平站步行 6 分、金刀比羅宮表參道旁。12/26 留意無人入住密碼信件。</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="grid-2">
        <div class="box" style="margin-bottom: 0">
          <div class="box-title">星宇贈券與交通票券備忘</div>
          <ul class="compact-list">
            <li><strong>星宇贈券（台中—高松）</strong>：含栗林公園入園券、高松⇄土庄一般渡輪往返券、高松機場利木津巴士（需提前確認兌換處與效期）。</li>
            <li><strong>小豆島橄欖巴士一日券（¥1,600）</strong>：D04 使用；涵蓋坂手線＋町營三都西線（池田港↔ふるさと村），<strong>不含</strong>町營寒霞溪線（另付現金）。</li>
            <li><strong>琴電一日券（¥1,400）</strong>：D02 志度＋三木＋三條＋佛生山搭 4 段以上划算。</li>
            <li><strong>現金提醒</strong>：直島渡輪／巴士、粟島汽船、三豐社區巴士、寺社御朱印皆建議備妥日圓現金與硬幣。</li>
          </ul>
        </div>
        <div class="box" style="margin-bottom: 0">
          <div class="box-title">緊急聯絡＆問路指指通</div>
          <div class="emergency-grid">
            <div>
              <strong>緊急電話（日本境內）</strong><br/>
              ・警察：<strong>110</strong><br/>
              ・救護車／火警：<strong>119</strong><br/>
              ・訪日旅客熱線（24H 中文）：<br/>
              &nbsp;&nbsp;<span class="mono">050-3816-2787</span><br/>
              ・駐大阪辦事處急難救助：<br/>
              &nbsp;&nbsp;<span class="mono">090-8794-4568</span>
            </div>
            <div>
              <strong>計程車／車站指指通</strong><br/>
              ・「ここまでお願いします」<br/>
              &nbsp;&nbsp;（請載我到這裡）<br/>
              ・「コインロッカーはどこですか？」<br/>
              &nbsp;&nbsp;（寄物櫃在哪裡？）<br/>
              ・「御朱印をお願いします」<br/>
              &nbsp;&nbsp;（請給我御朱印）
            </div>
          </div>
        </div>
      </div>

      <div class="box" style="margin-top: 10px">
        <div class="box-title">10 天行程總覽表</div>
        <table class="data-table">
          <thead>
            <tr>
              <th>天數</th>
              <th>日期</th>
              <th>當日主題</th>
              <th class="col-center">井蓋</th>
              <th>住宿</th>
            </tr>
          </thead>
          <tbody>
            ${overviewRows}
          </tbody>
        </table>
      </div>
      <div class="box food-box">
        <div class="box-title">順路美食 ｜ 詳見每日行程</div>
        ${escapeHtml(intro.zh.picks)}
        ${extraFood("zh")}
      </div>
      <div class="footer-note">手冊產出日期：${escapeHtml(generatedAt)} ｜ 班次與營業時間出發前仍建議再核對官方公告</div>
      </div>
    </section>

    <!-- D01 - D10 PAGES -->
    ${dayPagesHtml}

    <!-- 18 POKE LIDS CHECKLIST -->
    <section class="page">
      <div class="page-inner">
      <header class="day-header">
        <div>
          <div class="day-kicker">OFFLINE CHECKLIST ｜ 18 POKÉ LIDS</div>
          <h2>香川 18 面呆呆獸人孔蓋離線收集核對表</h2>
          <p class="day-sub">沒網路時可對照地點描述與經緯度座標，收集完成直接手寫打勾。</p>
        </div>
      </header>
      <table class="data-table">
        <thead>
          <tr>
            <th class="col-center">完成</th>
            <th class="col-center">序號</th>
            <th>預計日期</th>
            <th>市町名稱</th>
            <th>設置位置說明</th>
            <th>經緯度座標</th>
          </tr>
        </thead>
        <tbody>
          ${lidsRowsHtml}
        </tbody>
      </table>
      </div>
    </section>

    <!-- SHRINES & PREP CHECKLIST -->
    <section class="page">
      <div class="page-inner">
      <header class="day-header">
        <div>
          <div class="day-kicker">GOSHUIN &amp; PRE-TRIP CHECKLIST</div>
          <h2>香川寺社御朱印清單＆行前檢查表</h2>
          <p class="day-sub">納經所／授與所多開至 16:00–17:00，建議攜帶空白大判御朱印帳（勿買錯四國八十八所專用納經帳）與日圓現金。</p>
        </div>
      </header>

      <div class="box">
        <div class="box-title">10 天行程內寺廟與神社（御朱印速查）</div>
        <table class="data-table">
          <thead>
            <tr>
              <th class="col-center">已收</th>
              <th style="width: 17%">預計日期</th>
              <th style="width: 20%">分類 / 靈場</th>
              <th style="width: 26%">寺社名稱與地址</th>
              <th>御朱印重點</th>
            </tr>
          </thead>
          <tbody>
            ${shrinesRowsHtml}
          </tbody>
        </table>
      </div>

      <div class="box">
        <div class="box-title">行前預約與隨身檢查清單</div>
        <ul class="prep-list">
          ${prepListHtml}
        </ul>
      </div>

      <div class="box">
        <div class="box-title">旅途備忘空白欄（手寫班次、寄物櫃號碼、入住密碼）</div>
        <div style="height: 20mm; border: 1px dashed #cfd6e3; border-radius: 6px; padding: 6px 8px; color: #8c93a6; font-size: 8pt;">
          ・コトリ琴平入住密碼：______________________　　・高松港／土庄港寄物櫃號碼：______________________
        </div>
      </div>
      </div>
    </section>
  </main>
  <script>
    (function fitPagesToA4() {
      const mmToPx = 96 / 25.4;
      const maxH = 278 * mmToPx;
      document.querySelectorAll(".page").forEach((page) => {
        const inner = page.querySelector(".page-inner");
        if (!inner) return;
        inner.style.zoom = "1";
        const h = inner.scrollHeight;
        if (h > maxH) {
          const scale = Math.max(0.72, Math.floor((maxH / h) * 1000) / 1000);
          inner.style.zoom = String(scale);
        }
      });
    })();
  </script>
</body>
</html>
`;

    const outHtml = path.join(rootDir, "public", "kagawa-handbook.html");
    fs.writeFileSync(outHtml, html, "utf8");
    console.log(`Generated ${outHtml}`);

    // Render A4 PDF via local Chrome if available (skip when --html-only is passed)
    const skipPdf = process.argv.includes("--html-only");
    const chromePath =
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
    if (!skipPdf && fs.existsSync(chromePath)) {
      const outPdf = path.join(rootDir, "public", "kagawa-handbook.pdf");
      execFileSync(
        chromePath,
        [
          "--headless=new",
          "--disable-gpu",
          "--no-pdf-header-footer",
          `--print-to-pdf=${outPdf}`,
          `file://${outHtml}`,
        ],
        { stdio: "pipe" },
      );
      const sizeKb = Math.round(fs.statSync(outPdf).size / 1024);
      console.log(`Generated ${outPdf} (${sizeKb} KB)`);
    } else {
      console.log("Chrome not found; skipped PDF export.");
    }
  } finally {
    await server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
