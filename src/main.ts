import { createRouteMap } from "./route-map";
import "./style.css";
import {
  bookedTrip,
  days,
  lids,
  imgBase,
  G,
  prepItems,
  type LidId,
} from "./data";

function requiredElement<T extends HTMLElement>(
  selector: string,
  type: { new (): T },
): T;
function requiredElement(selector: string): HTMLElement;
function requiredElement(
  selector: string,
  type: typeof HTMLElement = HTMLElement,
): HTMLElement {
  const element = document.querySelector(selector);
  if (!(element instanceof type))
    throw new Error(`Missing or invalid element: ${selector}`);
  return element;
}

function loadChecks(): Record<string, boolean> {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem("kagawa-checks-v2") || "{}",
    );
    if (typeof value !== "object" || value === null || Array.isArray(value))
      return {};
    return Object.fromEntries(
      Object.entries(value).filter(
        (entry): entry is [string, boolean] => typeof entry[1] === "boolean",
      ),
    );
  } catch {
    return {};
  }
}

const tabBox = requiredElement("#tabs"),
  panelBox = requiredElement("#panels");
function lidHTML(k: LidId, i: number) {
  const x = lids[k];
  return `<div class="lid"><img loading="lazy" src="${imgBase + x.img}" alt="${x.n}寶可夢人孔蓋"><div><div class="lid-name">${x.n}<span class="pill">${i}/18</span></div><div class="meta">${x.loc}</div><div class="links"><a class="mini" target="_blank" href="${G(x.c)}">開啟位置</a></div></div><input type="checkbox" id="lid-${k}" data-lid="${k}" aria-label="標記${x.n}已完成"></div>`;
}
let sequence = 0;
days.forEach((d, idx) => {
  const n = idx + 1;
  const tab = document.createElement("button");
  tab.type = "button";
  tab.className = "tab";
  tab.dataset.day = String(n);
  tab.setAttribute("aria-pressed", "false");
  tabBox.appendChild(tab);
  let stops = "";
  d.stops.forEach((s) => {
    let body;
    if (s.lid) {
      sequence++;
      body =
        lidHTML(s.lid, sequence) +
        (s.m ? `<div class="meta">${s.m}</div>` : "");
    } else {
      const links = (s.links || [])
        .map(([a, u]) => `<a class="mini" target="_blank" href="${u}">${a}</a>`)
        .join("");
      body = `<div class="stop-title">${s.title}</div><div class="meta">${s.m || ""}</div>${links ? `<div class="links">${links}</div>` : ""}`;
    }
    stops += `<div class="stop${s.optional ? " optional" : ""}"><div class="dot"></div><div>${body}</div></div>`;
  });
  const p = document.createElement("section");
  p.className = "panel" + (n === 1 ? " active" : "");
  p.dataset.panel = String(n);
  p.innerHTML = `<aside class="card day-aside"><div class="day-no">${String(n).padStart(2, "0")}</div><div><div class="day-label">${d.t}</div><time class="night"></time>${d.night ? `<div class="night">住宿｜${d.night}</div>` : ""}</div></aside><article class="card day-main"><h3>${d.h}</h3><p class="subtitle">${d.sub}</p><div class="timeline">${stops}</div>${d.tip ? `<div class="tip">${d.tip}</div>` : ""}${d.field ? `<div class="field-note"><b>PTT實旅補充：</b>${d.field}</div>` : ""}${d.route ? `<a class="btn route-btn" target="_blank" href="${d.route}">開啟整日大眾運輸路線</a>` : ""}</article>`;
  panelBox.appendChild(p);
});
if (sequence !== 18) console.error("Poké Lid count mismatch", sequence);
const routeMap = createRouteMap((day) => showDay(day));

function showDay(value: string | number) {
  const parsed = Number(value);
  const n =
    value === "shops"
      ? value
      : Number.isInteger(parsed) && parsed >= 1 && parsed <= days.length
        ? String(parsed)
        : "all";
  document
    .querySelectorAll<HTMLButtonElement>(".tab")
    .forEach((x) =>
      x.setAttribute("aria-pressed", String(x.dataset.day === n)),
    );
  document
    .querySelectorAll<HTMLElement>(".panel")
    .forEach((x) =>
      x.classList.toggle("active", x.dataset.panel === String(n)),
    );
  localStorage.setItem("kagawa-day", n);
  panelBox.hidden = n === "all" || n === "shops";
  requiredElement("#itineraryHint").hidden = !panelBox.hidden;
  routeMap.setDay(n === "shops" ? n : n === "all" ? null : Number(n));
}
tabBox.addEventListener("click", (e) => {
  const b =
    e.target instanceof Element
      ? e.target.closest<HTMLButtonElement>(".tab")
      : null;
  if (b?.dataset.day) showDay(b.dataset.day);
});
// Restore one shared selection for both the map and the itinerary.
const initialDay = localStorage.getItem("kagawa-day");
showDay(initialDay || "all");
const gallery = requiredElement("#gallery");
Object.entries(lids).forEach(([id, x]) =>
  gallery.insertAdjacentHTML(
    "beforeend",
    `<article class="lid-card"><img loading="lazy" src="${imgBase + x.img}" alt="${x.n}寶可夢人孔蓋"><div class="lid-card-details"><b>${x.n}</b><span>${x.loc}</span><div class="links"><button type="button" class="mini gallery-map" data-map-lid="${id}">在地圖查看</button><a class="mini" target="_blank" rel="noopener noreferrer" href="${G(x.c)}">導航 ↗</a></div></div><label class="lid-card-check" for="gallery-lid-${id}"><input type="checkbox" id="gallery-lid-${id}" data-lid="${id}" aria-label="圖鑑：標記${x.n}已完成"><span>已收集</span></label></article>`,
  ),
);
gallery.addEventListener("click", (event) => {
  const button =
    event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>("[data-map-lid]")
      : null;
  const id = button?.dataset.mapLid;
  if (!id || !Object.hasOwn(lids, id)) return;
  routeMap.focusLid(id as LidId);
  requiredElement(".route-map-card").scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
    block: "start",
  });
});
const prep = requiredElement("#prep");
prepItems.forEach((parts, i) => {
  const label = document.createElement("label");
  label.className = "checkrow";
  const input = document.createElement("input");
  input.type = "checkbox";
  input.id = `prep-${i}`;
  const text = document.createElement("span");
  for (const part of parts) {
    if (typeof part === "string") text.append(part);
    else {
      const link = document.createElement("a");
      link.textContent = part.text;
      link.href = part.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.title = `${part.text}官方交通資訊（另開分頁）`;
      text.append(link);
    }
  }
  label.append(input, text);
  prep.append(label);
});
const checks = [
    ...document.querySelectorAll<HTMLInputElement>("input[type=checkbox]"),
  ],
  saved = loadChecks();
function checkStorageKey(check: HTMLInputElement) {
  return check.dataset.lid ? `lid-${check.dataset.lid}` : check.id;
}
checks.forEach((c) => {
  c.addEventListener("change", () => {
    saved[checkStorageKey(c)] = c.checked;
    localStorage.setItem("kagawa-checks-v2", JSON.stringify(saved));
    update();
  });
});
function update() {
  const collected = Object.keys(lids).filter(
    (id): id is LidId => Object.hasOwn(lids, id) && saved[`lid-${id}`] === true,
  );
  const n = collected.length;
  checks.forEach((check) => {
    check.checked = saved[checkStorageKey(check)] === true;
    check.closest(".lid, .lid-card")?.classList.toggle("done", check.checked);
  });
  requiredElement("#done").textContent = String(n);
  requiredElement("#bar").style.width = (n / 18) * 100 + "%";
  requiredElement(".track").setAttribute("aria-valuenow", String(n));
  routeMap.setCompleted(collected);
}
update();
const date = requiredElement("#tripDate", HTMLInputElement),
  dateNote = requiredElement("#dateNote");
const dateKey = `kagawa-date-${bookedTrip.departure}`;
const fullDate = new Intl.DateTimeFormat("zh-TW", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  weekday: "short",
  timeZone: "UTC",
});
const shortDate = new Intl.DateTimeFormat("zh-TW", {
  month: "numeric",
  day: "numeric",
  timeZone: "UTC",
});
const bookedDeparture = fullDate.format(new Date(bookedTrip.departure));
const bookedReturn = fullDate.format(new Date(bookedTrip.returnDate));
requiredElement("#bookedDates").textContent =
  `機票已訂｜${bookedDeparture} ${bookedTrip.arrivalTime} 抵達高松・${bookedReturn} ${bookedTrip.takeoffTime} 從高松起飛（日本時間）`;
date.value = localStorage.getItem(dateKey) || bookedTrip.departure;
function dateInfo() {
  date.value ||= bookedTrip.departure;
  localStorage.setItem(dateKey, date.value);
  const dayDate = new Date(date.value);
  days.forEach((day, index) => {
    const dayNumber = index + 1;
    const tab = requiredElement(`[data-day="${dayNumber}"]`);
    const time = requiredElement(
      `[data-panel="${dayNumber}"] time`,
      HTMLTimeElement,
    );
    time.dateTime = dayDate.toISOString().split("T")[0];
    time.textContent = fullDate.format(dayDate);
    tab.textContent = `D${dayNumber} · ${shortDate.format(dayDate)}`;
    tab.title = `${time.textContent}｜${day.t}`;
    dayDate.setUTCDate(dayDate.getUTCDate() + 1);
  });
  dayDate.setUTCDate(dayDate.getUTCDate() - 1);
  dateNote.textContent =
    date.value === bookedTrip.departure
      ? "機場巴士班次見 D1 和 D10。離島船班與美術館請以年末公告為準。"
      : `試排日期，預計於 ${fullDate.format(dayDate)}返程。`;
}
date.addEventListener("change", dateInfo);
dateInfo();
const toast = requiredElement("#toast");
function say(t: string) {
  toast.textContent = t;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}
requiredElement("#startBtn").addEventListener("click", () =>
  requiredElement(".day-head").scrollIntoView({ behavior: "smooth" }),
);
requiredElement("#shareBtn").addEventListener("click", async () => {
  const data = {
    title: document.title,
    text: `香川10天9夜尋找呆呆獸・${bookedTrip.departure} 至 ${bookedTrip.returnDate}`,
    url: location.href,
  };
  try {
    if (navigator.share) await navigator.share(data);
    else {
      await navigator.clipboard.writeText(location.href);
      say("網址已複製");
    }
  } catch (e) {
    if (!(e instanceof DOMException && e.name === "AbortError"))
      say("請使用瀏覽器分享功能");
  }
});
requiredElement("#printBtn").addEventListener("click", () => window.print());
