import { createRouteMap } from "./route-map";
import { installNoodleList } from "./noodle-list";
import "./style.css";
import {
  bookedTrip,
  days,
  lids,
  imgBase,
  G,
  getPhotoAttribution,
  getStopAttractionName,
  prepItems,
  savedAttractions,
  type LidId,
  type Stop,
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

const daySelect = requiredElement("#daySelect", HTMLSelectElement),
  panelBox = requiredElement("#panels"),
  attractionDays = requiredElement("#attractionDays");
const weekdays = ["日", "一", "二", "三", "四", "五", "六"] as const;
function formatFullDate(date: Date) {
  return `${date.getUTCFullYear()}/${date.getUTCMonth() + 1}/${date.getUTCDate()}（${weekdays[date.getUTCDay()]}）`;
}
function formatShortDate(date: Date) {
  return `${date.getUTCMonth() + 1}/${date.getUTCDate()}（${weekdays[date.getUTCDay()]}）`;
}
const bookedDeparture = formatFullDate(new Date(bookedTrip.departure));
const bookedReturn = formatFullDate(new Date(bookedTrip.returnDate));
requiredElement("#bookedDates").textContent =
  `機票已訂｜${bookedDeparture} ${bookedTrip.arrivalTime} 抵達高松・${bookedReturn} ${bookedTrip.takeoffTime} 從高松起飛（日本時間）`;

const attractionDialog = requiredElement(
  "#attractionDialog",
  HTMLDialogElement,
);
const attractionDialogClose = requiredElement(
  "#attractionDialogClose",
  HTMLButtonElement,
);
const attractionDialogPhoto = requiredElement(
  "#attractionDialogPhoto",
  HTMLImageElement,
);
const attractionDialogPhotoCredit = requiredElement(
  "#attractionDialogPhotoCredit",
);
const attractionDialogMeta = requiredElement("#attractionDialogMeta");
const attractionDialogTitle = requiredElement("#attractionDialogTitle");
const attractionDialogAddress = requiredElement("#attractionDialogAddress");
const attractionDialogDesc = requiredElement("#attractionDialogDesc");
const attractionDialogMapBtn = requiredElement(
  "#attractionDialogMapBtn",
  HTMLButtonElement,
);
const attractionDialogLinks = requiredElement("#attractionDialogLinks");
let dialogTarget: { day: number; stop: Stop } | null = null;

function openAttractionDialog(day: number, date: string, stop: Stop) {
  const attractionName = getStopAttractionName(stop);
  const lid = stop.lid ? lids[stop.lid] : undefined;
  const place = stop.place;
  const name = attractionName ?? lid?.n ?? stop.title ?? "";
  const photo = place?.photo ?? (lid ? imgBase + lid.img : undefined);

  dialogTarget = { day, stop };
  if (photo) {
    attractionDialogPhoto.src = photo;
    attractionDialogPhoto.alt = name;
    attractionDialogPhoto.classList.toggle(
      "is-lid-photo",
      !place?.photo && Boolean(lid),
    );
    attractionDialogPhoto.hidden = false;
    const credit = getPhotoAttribution(photo, place?.website);
    attractionDialogPhotoCredit.innerHTML = `圖片來源：<a href="${credit.url}" target="_blank" rel="noopener noreferrer">${credit.label} ↗</a>`;
    attractionDialogPhotoCredit.hidden = false;
  } else {
    attractionDialogPhoto.hidden = true;
    attractionDialogPhoto.removeAttribute("src");
    attractionDialogPhotoCredit.hidden = true;
    attractionDialogPhotoCredit.replaceChildren();
  }

  attractionDialogMeta.replaceChildren();
  const dayPill = document.createElement("span");
  dayPill.className = "dialog-pill";
  dayPill.textContent = `D${day} · ${date}`;
  attractionDialogMeta.append(dayPill);
  if (lid) {
    const lidPill = document.createElement("span");
    lidPill.className = "dialog-pill is-lid";
    lidPill.textContent = "人孔蓋";
    attractionDialogMeta.append(lidPill);
  }
  if (place?.badge.className === "hotel-badge") {
    const hotelPill = document.createElement("span");
    hotelPill.className = "dialog-pill is-hotel";
    hotelPill.textContent = "飯店";
    attractionDialogMeta.append(hotelPill);
  }
  if (place?.badge.label === "港") {
    const portPill = document.createElement("span");
    portPill.className = "dialog-pill is-port";
    portPill.textContent = "港口";
    attractionDialogMeta.append(portPill);
  }
  if (stop.optional) {
    const backupPill = document.createElement("span");
    backupPill.className = "dialog-pill is-backup";
    backupPill.textContent = "備選";
    attractionDialogMeta.append(backupPill);
  }

  attractionDialogTitle.textContent = name;
  const addressParts = [place?.location ?? lid?.loc, place?.address].filter(
    Boolean,
  );
  attractionDialogAddress.textContent = addressParts.join("｜");
  attractionDialogAddress.hidden = !addressParts.length;

  const desc =
    stop.m && place?.description && stop.m !== place.description
      ? `${stop.m}\n${place.description}`
      : stop.m || place?.description || "";
  attractionDialogDesc.textContent = desc;
  attractionDialogDesc.hidden = !desc;

  attractionDialogLinks.replaceChildren();
  const seenUrls = new Set<string>();
  const addExtLink = (label: string, url: string) => {
    if (seenUrls.has(url)) return;
    seenUrls.add(url);
    const a = document.createElement("a");
    a.className = "mini";
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = `${label} ↗`;
    attractionDialogLinks.append(a);
  };
  if (place?.website) addExtLink("官方資訊", place.website);
  if (place?.ticket) addExtLink(place.ticket[0], place.ticket[1]);
  for (const [label, url] of stop.links ?? []) addExtLink(label, url);
  const navUrl =
    place?.mapUrl ??
    (place ? G(place.coordinates.join(",")) : lid ? G(lid.c) : undefined);
  if (navUrl) addExtLink("Google Maps 導航", navUrl);

  attractionDialog.showModal();
}

attractionDialogClose.addEventListener("click", () => attractionDialog.close());
attractionDialog.addEventListener("click", (event) => {
  if (event.target === attractionDialog) attractionDialog.close();
});
attractionDialogMapBtn.addEventListener("click", () => {
  if (!dialogTarget) return;
  const { day, stop } = dialogTarget;
  attractionDialog.close();
  showPage("route", { scroll: false });
  routeMap.focusAttraction(day, stop);
  scrollToRouteMap();
});

function lidHTML(k: LidId, i: number) {
  const x = lids[k];
  return `<div class="lid"><img loading="lazy" src="${imgBase + x.img}" alt="${x.n}寶可夢人孔蓋"><div><div class="lid-name">${x.n}<span class="pill">${i}/18</span></div><div class="meta">${x.loc}</div><div class="links"><button type="button" class="mini stop-map-focus" data-stop-lid="${k}">在地圖定位 📍</button><a class="mini" target="_blank" rel="noopener noreferrer" href="${G(x.c)}">開啟位置 ↗</a></div></div><input type="checkbox" id="lid-${k}" data-lid="${k}" aria-label="標記${x.n}已完成"></div>`;
}
function addAttractionDay(day: number, date: string, stops: Stop[]) {
  const list = document.createElement("ul");
  for (const stop of stops) {
    const attractionName = getStopAttractionName(stop);
    const lid = stop.lid ? lids[stop.lid] : undefined;
    const name = attractionName ?? lid?.n;
    if (!name || (!stop.place && !lid)) continue;
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-controls", "routeMap");
    const photo = stop.place?.photo ?? (lid ? imgBase + lid.img : undefined);
    if (photo) {
      const thumb = document.createElement("img");
      thumb.className = "overview-thumb";
      thumb.src = photo;
      thumb.alt = "";
      thumb.loading = "lazy";
      thumb.width = 44;
      thumb.height = 44;
      button.append(thumb);
    }
    const label = document.createElement("span");
    label.textContent = name;
    if (lid && !attractionName) {
      const location = document.createElement("small");
      location.className = "overview-location";
      location.textContent = lid.loc;
      label.append(location);
    }
    const isHotel = stop.place?.badge.className === "hotel-badge";
    const isPort = stop.place?.badge.label === "港";
    if (lid || isHotel || isPort || stop.optional) {
      const tags = document.createElement("span");
      tags.className = "overview-tags";
      if (lid) {
        const badge = document.createElement("small");
        badge.className = "overview-lid-badge";
        badge.textContent = "人孔蓋";
        tags.append(badge);
      }
      if (isHotel) {
        const hotel = document.createElement("small");
        hotel.className = "overview-hotel-badge";
        hotel.textContent = "飯店";
        tags.append(hotel);
      }
      if (isPort) {
        const port = document.createElement("small");
        port.className = "overview-port-badge";
        port.textContent = "港口";
        tags.append(port);
      }
      if (stop.optional) {
        const optional = document.createElement("small");
        optional.className = "overview-backup-badge";
        optional.textContent = "備選";
        tags.append(optional);
      }
      label.append(tags);
    }
    button.append(label);
    button.addEventListener("click", () => {
      openAttractionDialog(day, date, stop);
    });
    item.append(button);
    list.append(item);
  }
  if (!list.childElementCount) return;
  const group = document.createElement("section");
  const heading = document.createElement("h3");
  heading.textContent = `D${day} · ${date}`;
  group.append(heading, list);
  attractionDays.append(group);
}
let sequence = 0;
days.forEach((d, idx) => {
  const n = idx + 1;
  const dayDate = new Date(bookedTrip.departure);
  dayDate.setUTCDate(dayDate.getUTCDate() + idx);
  const dateLabel = formatFullDate(dayDate);
  const dateTime = dayDate.toISOString().split("T")[0];
  const shortDateLabel = formatShortDate(dayDate);
  const option = new Option(`D${n} · ${shortDateLabel}`, String(n));
  option.title = `${dateLabel}｜${d.t}`;
  daySelect.add(option);
  let stops = "";
  d.stops.forEach((s, stopIdx) => {
    let body;
    if (s.lid) {
      sequence++;
      body =
        lidHTML(s.lid, sequence) +
        (s.m ? `<div class="meta">${s.m}</div>` : "");
    } else {
      const mapBtn = s.place
        ? `<button type="button" class="mini stop-map-focus" data-stop-day="${n}" data-stop-index="${stopIdx}">在地圖定位 📍</button>`
        : "";
      const links = [
        ...(s.place?.ticket ? [s.place.ticket] : []),
        ...(s.links ?? []),
      ]
        .map(
          ([a, u]) =>
            `<a class="mini" target="_blank" rel="noopener noreferrer" href="${u}">${a} ↗</a>`,
        )
        .join("");
      const allLinks = mapBtn + links;
      const hotelTag =
        s.place?.badge.className === "hotel-badge"
          ? `<span class="stop-hotel-badge">飯店</span>`
          : "";
      const portTag =
        s.place?.badge.label === "港"
          ? `<span class="stop-port-badge">港口</span>`
          : "";
      const backupTag = s.optional
        ? `<span class="stop-backup-badge">備選</span>`
        : "";
      const text = `<div class="stop-title">${s.title}${hotelTag}${portTag}${backupTag}</div><div class="meta">${s.m || ""}</div>${allLinks ? `<div class="links">${allLinks}</div>` : ""}`;
      if (s.place?.photo) {
        const credit = getPhotoAttribution(s.place.photo, s.place.website);
        body = `<div class="stop-with-photo"><figure class="stop-thumb-figure"><img class="stop-thumb" loading="lazy" src="${s.place.photo}" alt="${s.place.name}"><figcaption class="photo-credit"><a href="${credit.url}" target="_blank" rel="noopener noreferrer" title="圖片來源：${credit.label}">圖源 ↗</a></figcaption></figure><div>${text}</div></div>`;
      } else {
        body = text;
      }
    }
    const hasMarker = Boolean(s.lid || s.place);
    const stopAttrs = hasMarker
      ? ` data-stop-day="${n}" data-stop-index="${stopIdx}"`
      : "";
    stops += `<div class="stop${s.optional ? " optional" : ""}"${stopAttrs}><div class="dot"></div><div>${body}</div></div>`;
  });
  const p = document.createElement("section");
  p.className = "panel" + (n === 1 ? " active" : "");
  p.dataset.panel = String(n);
  const transitHtml = d.transit?.length
    ? `<div class="transit-plan"><strong>建議交通與時間軸</strong><ul>${d.transit.map((line) => `<li>${line}</li>`).join("")}</ul></div>`
    : "";
  p.innerHTML = `<aside class="card day-aside"><div class="day-no">${String(n).padStart(2, "0")}</div><div><div class="day-label">${d.t}</div><time class="night" datetime="${dateTime}">${dateLabel}</time>${d.night ? `<div class="night">住宿｜${d.night}</div>` : ""}</div></aside><article class="card day-main"><h3>${d.h}</h3><p class="subtitle">${d.sub}</p><p class="bike-plan"><strong>單車｜</strong>${d.bike}</p>${transitHtml}<div class="timeline">${stops}</div>${d.tip ? `<div class="tip">${d.tip}</div>` : ""}${d.field ? `<div class="field-note"><b>PTT實旅補充：</b>${d.field}</div>` : ""}${d.route ? `<a class="btn route-btn" target="_blank" rel="noopener noreferrer" href="${d.route}">開啟整日大眾運輸路線 ↗</a>` : ""}</article>`;
  panelBox.appendChild(p);
  addAttractionDay(n, shortDateLabel, d.stops);
});
if (sequence !== 18) console.error("Poké Lid count mismatch", sequence);
const initialDay = localStorage.getItem("kagawa-day");
// Move an old shop-only selection to the overlay on the overview.
if (
  initialDay === "shops" &&
  localStorage.getItem("kagawa-shop-layer") === null
)
  localStorage.setItem("kagawa-shop-layer", "true");
const routeMap = createRouteMap(showDay, scrollToRouteMap);

const splitLayoutMedia = matchMedia("(min-width: 980px)");
panelBox.addEventListener("click", (event) => {
  const button =
    event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>(".stop-map-focus")
      : null;
  if (!button) return;
  const lidId = button.dataset.stopLid;
  if (lidId && Object.hasOwn(lids, lidId)) {
    routeMap.focusLid(lidId as LidId);
  } else {
    const dayNum = Number(button.dataset.stopDay);
    const stopIdx = Number(button.dataset.stopIndex);
    const stop = days[dayNum - 1]?.stops[stopIdx];
    if (!stop) return;
    routeMap.focusAttraction(dayNum, stop);
  }
  if (!splitLayoutMedia.matches) scrollToRouteMap();
});
let hoveredStopEl: HTMLElement | null = null;
function syncStopHover(target: EventTarget | null) {
  const stopEl =
    target instanceof Element
      ? target.closest<HTMLElement>(".stop[data-stop-day][data-stop-index]")
      : null;
  if (stopEl === hoveredStopEl) return;
  hoveredStopEl = stopEl;
  if (!stopEl) {
    routeMap.setHighlight(null);
    return;
  }
  const dayNum = Number(stopEl.dataset.stopDay);
  const stopIdx = Number(stopEl.dataset.stopIndex);
  const stop = days[dayNum - 1]?.stops[stopIdx];
  routeMap.setHighlight(stop ? { lid: stop.lid, place: stop.place } : null);
}
panelBox.addEventListener("pointerover", (event) =>
  syncStopHover(event.target),
);
panelBox.addEventListener("pointerleave", () => syncStopHover(null));
panelBox.addEventListener("focusin", (event) => syncStopHover(event.target));
panelBox.addEventListener("focusout", (event) =>
  syncStopHover(event.relatedTarget),
);
function showDay(value: string | number) {
  const parsed = Number(value);
  const n =
    Number.isInteger(parsed) && parsed >= 1 && parsed <= days.length
      ? String(parsed)
      : "all";
  const prevMode = document.documentElement.dataset.routeDayMode;
  const nextMode = n === "all" ? "all" : "single";
  document.documentElement.dataset.routeDayMode = nextMode;
  daySelect.value = n;
  document
    .querySelectorAll<HTMLElement>(".panel")
    .forEach((x) =>
      x.classList.toggle("active", x.dataset.panel === String(n)),
    );
  localStorage.setItem("kagawa-day", n);
  panelBox.hidden = n === "all";
  requiredElement("#itineraryHint").hidden = !panelBox.hidden;
  routeMap.setDay(n === "all" ? null : Number(n));
  if (prevMode !== nextMode) {
    requestAnimationFrame(() => routeMap.invalidate(true));
  }
}
daySelect.addEventListener("change", () => showDay(daySelect.value));
// Restore one shared selection for both the map and the itinerary.
showDay(initialDay || "all");
installNoodleList((entry) => {
  showPage("route", { scroll: false });
  routeMap.focusNoodle(entry.id);
  scrollToRouteMap();
});
const savedAttractionList =
  document.querySelector<HTMLElement>("#savedAttractions");
if (savedAttractionList) {
  for (const place of savedAttractions) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-controls", "routeMap");
    if (place.photo) {
      const thumb = document.createElement("img");
      thumb.className = "overview-thumb";
      thumb.src = place.photo;
      thumb.alt = "";
      thumb.loading = "lazy";
      thumb.width = 44;
      thumb.height = 44;
      button.append(thumb);
    }
    const label = document.createElement("span");
    label.textContent = place.name;
    const location = document.createElement("small");
    location.className = "overview-location";
    location.textContent = place.location;
    label.append(location);
    button.append(label);
    button.addEventListener("click", () => {
      showPage("route", { scroll: false });
      routeMap.focusSavedAttraction(place);
      scrollToRouteMap();
    });
    item.append(button);
    savedAttractionList.append(item);
  }
}
const gallery = requiredElement("#gallery");
Object.entries(lids).forEach(([id, x]) =>
  gallery.insertAdjacentHTML(
    "beforeend",
    `<article class="lid-card"><img loading="lazy" src="${imgBase + x.img}" alt="${x.n}寶可夢人孔蓋"><div class="lid-card-details"><b>${x.n}</b><span>${x.loc}</span><div class="links"><button type="button" class="mini gallery-map" data-map-lid="${id}">在地圖定位 📍</button><a class="mini" target="_blank" rel="noopener noreferrer" href="${G(x.c)}">導航 ↗</a></div></div><label class="lid-card-check" for="gallery-lid-${id}"><input type="checkbox" id="gallery-lid-${id}" data-lid="${id}" aria-label="圖鑑：標記${x.n}已完成"><span>已收集</span></label></article>`,
  ),
);
gallery.addEventListener("click", (event) => {
  const button =
    event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>("[data-map-lid]")
      : null;
  const id = button?.dataset.mapLid;
  if (!id || !Object.hasOwn(lids, id)) return;
  showPage("route", { scroll: false });
  routeMap.focusLid(id as LidId);
  scrollToRouteMap();
});
function scrollToRouteMap() {
  requiredElement(".route-map-card").scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
    block: "start",
  });
}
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
      link.textContent = `${part.text} ↗`;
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
    ...document.querySelectorAll<HTMLInputElement>(
      "input[data-lid], #prep input[type=checkbox]",
    ),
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

const pageAliases: Record<string, PageId> = {
  overview: "overview",
  airlineVouchers: "overview",
  passGuide: "overview",
  route: "route",
  routeMapCard: "route",
  itinerary: "route",
  daySelect: "route",
  attractions: "attractions",
  noodles: "noodles",
  collection: "collection",
  prep: "prep",
  prepSection: "prep",
};
type PageId =
  "overview" | "route" | "attractions" | "noodles" | "collection" | "prep";

const pageSections = [...document.querySelectorAll<HTMLElement>("[data-page]")];
const pageLinks = [
  ...document.querySelectorAll<HTMLAnchorElement>("[data-page-link]"),
];
let currentPage: PageId | null = null;
let routeMapOpened = false;

function resolvePage(raw: string | null | undefined): PageId {
  const key = (raw || "").replace(/^#/, "");
  return pageAliases[key] ?? "route";
}

function showPage(
  page: PageId,
  options: { scroll?: boolean; updateHash?: boolean } = {},
) {
  const { scroll = true, updateHash = true } = options;
  const changed = currentPage !== page;
  currentPage = page;
  for (const section of pageSections) {
    section.hidden = section.dataset.page !== page;
  }
  for (const link of pageLinks) {
    const active = link.dataset.pageLink === page;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  localStorage.setItem("kagawa-page", page);
  if (updateHash && location.hash !== `#${page}`) {
    history.replaceState(null, "", `#${page}`);
  }
  if (page === "route") {
    routeMap.invalidate(!routeMapOpened);
    routeMapOpened = true;
  }
  if (changed && scroll) {
    const plan = requiredElement("#plan");
    const top = Math.max(0, plan.offsetTop - navWrap.offsetHeight - 8);
    window.scrollTo({
      top,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
}

for (const link of pageLinks) {
  link.addEventListener("click", (event) => {
    const target = link.dataset.pageLink as PageId | undefined;
    if (!target) return;
    event.preventDefault();
    showPage(target);
  });
}

window.addEventListener("hashchange", () => {
  showPage(resolvePage(location.hash), { updateHash: false });
});

const navWrap = requiredElement(".nav-wrap");
const hero = document.querySelector<HTMLElement>(".hero");
showPage(
  resolvePage(location.hash || localStorage.getItem("kagawa-page") || "route"),
  { scroll: false, updateHash: false },
);
let lastScrollY = window.scrollY;
let navTicking = false;
window.addEventListener(
  "scroll",
  () => {
    if (navTicking) return;
    navTicking = true;
    requestAnimationFrame(() => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollY;
      const threshold = (hero?.offsetHeight ?? 0) + navWrap.offsetHeight;
      if (currentY <= threshold) {
        navWrap.classList.remove("is-hidden");
        document.body.classList.remove("nav-is-hidden");
        lastScrollY = currentY;
      } else if (Math.abs(delta) >= 6) {
        const hidden = delta > 0;
        navWrap.classList.toggle("is-hidden", hidden);
        document.body.classList.toggle("nav-is-hidden", hidden);
        lastScrollY = currentY;
      }
      navTicking = false;
    });
  },
  { passive: true },
);

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    const swUrl = `${import.meta.env.BASE_URL}sw.js`;
    navigator.serviceWorker
      .register(swUrl, { scope: import.meta.env.BASE_URL })
      .catch(() => {
        // Ignore registration failure on unsupported or restricted contexts.
      });
  });
}
