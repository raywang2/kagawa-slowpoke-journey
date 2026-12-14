import { createRouteMap } from "./route-map";
import { installNoodleList } from "./noodle-list";
import { getTransitSchedule } from "./transit-schedule";
import {
  describeWmoCode,
  fetchTripWeather,
  getDayWeatherLocation,
  getTempRangeBounds,
  JMA_KAGAWA_URL,
  renderOverviewWeatherChartSvg,
  renderWeatherIconSvg,
  type ChartDayPoint,
  type WeatherSnapshot,
} from "./weather";
import "./style.css";
import {
  bookedTrip,
  imgBase,
  G,
  getStopAttractionName,
  transitDirections,
  type LidId,
  type Stop,
} from "./data";
import {
  formatFullDate,
  formatShortDate,
  getLang,
  getLocalizedData,
  getLocalizedPhotoAttribution,
  onLangChange,
  setLang,
  syncDocumentLang,
  t,
  type Lang,
} from "./i18n";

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
  attractionDays = requiredElement("#attractionDays"),
  shrineList = requiredElement("#shrineList"),
  shrineCount = requiredElement("#shrineCount"),
  overviewWeatherChart = requiredElement("#overviewWeatherChart"),
  overviewWeatherGrid = requiredElement("#overviewWeatherGrid"),
  gallery = requiredElement("#gallery"),
  prep = requiredElement("#prep");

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
  const { lids } = getLocalizedData();
  const text = t();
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
    const credit = getLocalizedPhotoAttribution(photo, place?.website);
    attractionDialogPhotoCredit.innerHTML = `${text.itinerary.photoSource}<a href="${credit.url}" target="_blank" rel="noopener noreferrer">${credit.label} ↗</a>`;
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
    lidPill.textContent = text.badges.lid;
    attractionDialogMeta.append(lidPill);
  }
  if (place?.badge.className === "hotel-badge") {
    const hotelPill = document.createElement("span");
    hotelPill.className = "dialog-pill is-hotel";
    hotelPill.textContent = text.badges.hotel;
    attractionDialogMeta.append(hotelPill);
  }
  if (
    place?.badge.className === "transit-badge" &&
    (place.badge.label === "港" || place.badge.label === "Port")
  ) {
    const portPill = document.createElement("span");
    portPill.className = "dialog-pill is-port";
    portPill.textContent = text.badges.port;
    attractionDialogMeta.append(portPill);
  }
  if (stop.optional) {
    const backupPill = document.createElement("span");
    backupPill.className = "dialog-pill is-backup";
    backupPill.textContent = text.badges.backup;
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
  if (place?.website)
    addExtLink(text.map.officialInfo.replace(/\s*↗$/, ""), place.website);
  if (place?.ticket) addExtLink(place.ticket[0], place.ticket[1]);
  for (const [label, url] of stop.links ?? []) addExtLink(label, url);
  const navUrl =
    place?.mapUrl ??
    (place ? G(place.coordinates.join(",")) : lid ? G(lid.c) : undefined);
  if (navUrl) addExtLink(text.attractions.googleMapsNav, navUrl);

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

function applyStaticI18n() {
  syncDocumentLang();
  const s = t();
  const lang = getLang();

  // Language selector & theme toggle labels
  const langSelect = document.querySelector<HTMLSelectElement>("#langSelect");
  if (langSelect) {
    langSelect.setAttribute("aria-label", s.langSwitcherAriaLabel);
    langSelect.value = lang;
  }
  const toDark = document.getElementById("themeToDarkLabel");
  if (toDark) toDark.textContent = s.themeToDark;
  const toLight = document.getElementById("themeToLightLabel");
  if (toLight) toLight.textContent = s.themeToLight;

  // Hero
  const kicker = document.querySelector(".hero .kicker");
  if (kicker) kicker.textContent = s.kicker;
  const h1 = document.querySelector(".hero h1");
  if (h1) h1.innerHTML = s.heroTitleHtml;
  const stamp = document.querySelector(".hero .stamp");
  if (stamp) stamp.innerHTML = s.stampHtml;

  // Nav
  const nav = document.querySelector(".section-nav");
  if (nav) nav.setAttribute("aria-label", s.navAriaLabel);
  const navMap: Record<string, string> = s.nav;
  document
    .querySelectorAll<HTMLAnchorElement>(".section-nav [data-page-link]")
    .forEach((link) => {
      const key = link.dataset.pageLink;
      if (key && navMap[key]) link.textContent = navMap[key];
    });

  // Overview: Booked dates & Accommodation
  const bookedDeparture = formatFullDate(new Date(bookedTrip.departure));
  const bookedReturn = formatFullDate(new Date(bookedTrip.returnDate));
  requiredElement("#bookedDates").textContent = s.bookedDates(
    bookedDeparture,
    bookedTrip.arrivalTime,
    bookedReturn,
    bookedTrip.takeoffTime,
  );
  requiredElement("#overviewLeadRest").textContent = s.overview.leadRest;

  const overviewGrid = document.querySelector<HTMLElement>(
    'section.grid2[data-page="overview"]',
  );
  if (overviewGrid) {
    const lodgingCard = overviewGrid.querySelector("article.card");
    if (lodgingCard) {
      const h2 = lodgingCard.querySelector("h2");
      if (h2) h2.textContent = s.overview.lodgingHeading;
      const pills = lodgingCard.querySelectorAll(".route-pill");
      s.overview.routePills.forEach((label, i) => {
        if (pills[i]) pills[i].textContent = label;
      });
      const lodgingBold = lodgingCard.querySelectorAll("ul li b");
      s.overview.lodgingList.forEach((label, i) => {
        if (lodgingBold[i]) lodgingBold[i].textContent = label;
      });
      const metrics = lodgingCard.querySelectorAll(".metric");
      s.overview.metrics.forEach((m, i) => {
        const el = metrics[i];
        if (!el) return;
        const b = el.querySelector("b");
        const span = el.querySelector("span");
        if (b) b.textContent = m.value;
        if (span) span.textContent = m.label;
      });
    }
    const warningCard = overviewGrid.querySelector("aside.warning");
    if (warningCard) {
      const h2 = warningCard.querySelector("h2");
      if (h2) h2.textContent = s.overview.warningHeading;
      const lis = warningCard.querySelectorAll("ul li");
      s.overview.warningItemsHtml.forEach((html, i) => {
        if (lis[i]) lis[i].innerHTML = html;
      });
    }
  }

  // Overview: 10-day Weather
  requiredElement("#tripWeatherHeading").textContent =
    s.weather.overviewHeading;
  requiredElement("#tripWeatherNote").textContent = s.weather.overviewNote;
  requiredElement("#overviewWeatherRefresh").textContent = s.weather.refresh;
  requiredElement("#overviewWeatherJma").textContent = s.weather.jmaLink;

  // Airline Vouchers
  const vouchers = document.querySelector<HTMLElement>("#airlineVouchers");
  if (vouchers) {
    const h2 = vouchers.querySelector("h2");
    if (h2) h2.textContent = s.vouchers.heading;
    const p = vouchers.querySelector("p");
    if (p) p.textContent = s.vouchers.intro;
    const lis = vouchers.querySelectorAll("ul li");
    s.vouchers.itemsHtml.forEach((html, i) => {
      if (lis[i]) lis[i].innerHTML = html;
    });
    const links = vouchers.querySelectorAll(".links a");
    s.vouchers.links.forEach((label, i) => {
      if (links[i]) links[i].textContent = label;
    });
  }

  // Pass Guide
  const passGuide = document.querySelector<HTMLElement>("#passGuide");
  if (passGuide) {
    const h2 = passGuide.querySelector("h2");
    if (h2) h2.textContent = s.passGuide.heading;
    const ps = passGuide.querySelectorAll(":scope > p");
    if (ps[0]) ps[0].innerHTML = s.passGuide.summaryHtml;
    if (ps[1]) ps[1].textContent = s.passGuide.aquariumNote;
    const caption = passGuide.querySelector("caption");
    if (caption) caption.textContent = s.passGuide.tableCaption;
    const ths = passGuide.querySelectorAll("thead th");
    if (ths[0]) ths[0].textContent = s.passGuide.colPass;
    if (ths[1]) ths[1].textContent = s.passGuide.colUsage;
    const rows = passGuide.querySelectorAll("tbody tr");
    s.passGuide.rows.forEach((row, i) => {
      const tr = rows[i];
      if (!tr) return;
      const th = tr.querySelector("th");
      const td = tr.querySelector("td");
      if (th) th.textContent = row.pass;
      if (td) td.innerHTML = row.bodyHtml;
    });
    const links = passGuide.querySelectorAll(".links a");
    s.passGuide.links.forEach((label, i) => {
      if (links[i]) links[i].textContent = label;
    });
  }

  // Route Map static UI
  const mapCard = requiredElement("#routeMapCard");
  mapCard.setAttribute("aria-label", s.map.cardAriaLabel);
  requiredElement("#routeMap").setAttribute(
    "aria-label",
    s.map.canvasAriaLabel,
  );
  const dayLabel = document.querySelector('label[for="daySelect"]');
  if (dayLabel) dayLabel.textContent = s.map.dayLabel;
  requiredElement("#mapFit").textContent = s.map.resetView;
  const layersGroup = document.querySelector(".map-overlay-layers");
  if (layersGroup)
    layersGroup.setAttribute("aria-label", s.map.layersAriaLabel);
  requiredElement("#layerShopLabel").textContent = s.map.layerShop;
  requiredElement("#layerNoodleLabel").textContent = s.map.layerNoodle;
  requiredElement("#layerOptionalLabel").textContent = s.map.layerOptional;
  requiredElement("#mapTouchHint").textContent = s.map.touchHint;
  requiredElement("#mapStatusText").textContent = s.map.offlineStatus;
  requiredElement("#mapRetry").textContent = s.map.retryTiles;
  requiredElement("#mapCenterFocus").textContent = s.map.focusPokemonCenter;
  requiredElement("#mapStops").setAttribute("aria-label", s.map.stopsAriaLabel);
  const shopSummary = document.querySelector("#mapShopList summary");
  if (shopSummary) shopSummary.textContent = s.map.shopListSummary;
  requiredElement("#mapHint").innerHTML = s.map.hintHtml;

  // Itinerary header
  requiredElement("#itineraryHeading").textContent = s.itinerary.heading;
  requiredElement("#itineraryOptionalLabel").textContent =
    s.itinerary.showOptionalToggle;
  requiredElement("#attractionsOptionalLabel").textContent =
    s.itinerary.showOptionalToggle;
  requiredElement("#itineraryHint").textContent = s.itinerary.selectHint;

  // Attractions & Dialog
  requiredElement("#attractionsHeading").textContent = s.attractions.heading;
  attractionDialogClose.setAttribute(
    "aria-label",
    s.attractions.dialogCloseAria,
  );
  attractionDialogMapBtn.textContent = s.attractions.viewOnMap;

  // Shrines & Goshuin
  requiredElement("#shrinesHeading").textContent = s.shrines.heading;
  requiredElement("#shrinesLead").textContent = s.shrines.lead;
  const shrineFilterGroup = requiredElement("#shrineFilter");
  shrineFilterGroup.setAttribute("aria-label", s.shrines.filterAria);
  const filterLabels: Record<ShrineFilter, string> = {
    all: s.shrines.filterAll,
    core: s.shrines.filterCore,
    optional: s.shrines.filterOptional,
  };
  shrineFilterGroup
    .querySelectorAll<HTMLButtonElement>("[data-shrine-filter]")
    .forEach((btn) => {
      const f = btn.dataset.shrineFilter as ShrineFilter | undefined;
      if (f && filterLabels[f]) btn.textContent = filterLabels[f];
    });
  requiredElement("#shrinesHotokamiLink").textContent = s.shrines.hotokamiLink;
  requiredElement("#shrineGuideTitle").textContent = s.shrines.guideTitle;
  const guideItems = document.querySelectorAll("#shrineGuideList li");
  s.shrines.guideItemsHtml.forEach((html, i) => {
    if (guideItems[i]) guideItems[i].innerHTML = html;
  });

  // Noodles
  requiredElement("#noodleHeading").textContent = s.noodles.heading;
  const noodleLegend = document.querySelector("#noodleType legend");
  if (noodleLegend) noodleLegend.textContent = s.noodles.typeLegend;
  const udonSpan = document.querySelector(
    '#noodleType input[value="udon"] + span',
  );
  if (udonSpan) udonSpan.textContent = s.noodles.udon;
  const ramenSpan = document.querySelector(
    '#noodleType input[value="ramen"] + span',
  );
  if (ramenSpan) ramenSpan.textContent = s.noodles.ramen;
  requiredElement("#noodleRegionLabel").textContent = s.noodles.regionLabel;
  requiredElement("#noodleSearchLabel").textContent = s.noodles.searchLabel;
  requiredElement("#noodleSearch", HTMLInputElement).placeholder =
    s.noodles.searchPlaceholder;
  requiredElement("#noodleSource").textContent = s.noodles.sourceLink;
  const noodleNote = document.querySelector(".noodle-source-note");
  if (noodleNote) noodleNote.textContent = s.noodles.yearEndNote;

  // Collection
  requiredElement("#collectionHeading").textContent = s.collection.heading;
  requiredElement("#collectionCreditPrefix").textContent =
    s.collection.photoCreditPrefix;

  // Prep & Sources
  const prepHeading = document.querySelector("#prepSection .section-title");
  if (prepHeading) prepHeading.textContent = s.prep.heading;
  const sourcesCard = document.querySelector("article.sources");
  if (sourcesCard) {
    const h2 = sourcesCard.querySelector(".section-title");
    if (h2) h2.textContent = s.prep.sourcesHeading;
    const pttB = sourcesCard.querySelector("b");
    if (pttB) pttB.textContent = s.prep.pttHeading;
    const allLinks = [...sourcesCard.querySelectorAll<HTMLAnchorElement>("a")];
    const sourceCount = s.prep.sourcesLinks.length;
    s.prep.sourcesLinks.forEach((label, i) => {
      if (allLinks[i]) allLinks[i].textContent = label;
    });
    s.prep.pttLinks.forEach((label, i) => {
      const a = allLinks[sourceCount + i];
      if (a) a.textContent = label;
    });
  }

  // Footer & Progress
  const footer = document.querySelector("footer.footer");
  if (footer) footer.textContent = s.footer;
  const progressBold = document.querySelector(".progress b");
  if (progressBold) progressBold.textContent = s.progressLabel;
}

function lidHTML(k: LidId, i: number) {
  const { lids } = getLocalizedData();
  const it = t().itinerary;
  const x = lids[k];
  return `<div class="lid"><img loading="lazy" src="${imgBase + x.img}" alt="${it.lidAlt(x.n)}"><div><div class="lid-name">${x.n}<span class="pill">${i}/18</span></div><div class="meta">${x.loc}</div><div class="links"><button type="button" class="mini stop-map-focus" data-stop-lid="${k}">${it.locateOnMap}</button><a class="mini" target="_blank" rel="noopener noreferrer" href="${G(x.c)}">${it.openLocation}</a></div></div><input type="checkbox" id="lid-${k}" data-lid="${k}" aria-label="${it.markCollectedAria(x.n)}"></div>`;
}

function addAttractionDay(
  day: number,
  date: string,
  dateTime: string,
  stops: Stop[],
) {
  const { lids } = getLocalizedData();
  const badges = t().badges;
  const list = document.createElement("ul");
  for (const stop of stops) {
    const attractionName = getStopAttractionName(stop);
    const lid = stop.lid ? lids[stop.lid] : undefined;
    const name = attractionName ?? lid?.n;
    if (!name || (!stop.place && !lid)) continue;
    const item = document.createElement("li");
    if (stop.optional) item.className = "is-optional";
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
    const isPort =
      stop.place?.badge.className === "transit-badge" &&
      (stop.place.badge.label === "港" || stop.place.badge.label === "Port");
    if (lid || isHotel || isPort || stop.optional) {
      const tags = document.createElement("span");
      tags.className = "overview-tags";
      if (lid) {
        const badge = document.createElement("small");
        badge.className = "overview-lid-badge";
        badge.textContent = badges.lid;
        tags.append(badge);
      }
      if (isHotel) {
        const hotel = document.createElement("small");
        hotel.className = "overview-hotel-badge";
        hotel.textContent = badges.hotel;
        tags.append(hotel);
      }
      if (isPort) {
        const port = document.createElement("small");
        port.className = "overview-port-badge";
        port.textContent = badges.port;
        tags.append(port);
      }
      if (stop.optional) {
        const optional = document.createElement("small");
        optional.className = "overview-backup-badge";
        optional.textContent = badges.backup;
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
  const weather = document.createElement("div");
  weather.className = "attraction-day-weather";
  weather.dataset.weatherDay = String(day - 1);
  weather.dataset.weatherDate = dateTime;
  weather.setAttribute("aria-live", "polite");
  group.append(heading, weather, list);
  attractionDays.append(group);
}

const saved = loadChecks();
function checkStorageKey(check: HTMLInputElement) {
  return check.dataset.lid ? `lid-${check.dataset.lid}` : check.id;
}

function transitScheduleHTML(
  schedule: ReturnType<typeof getTransitSchedule>,
  anchor: string,
) {
  if (!schedule) return "";
  const lang = getLang();
  const {
    schedulePreferred,
    scheduleAlternatives,
    scheduleSource,
    scheduleDirections,
  } = t().itinerary;
  const legs = schedule.legs
    .filter((leg) => leg.before === anchor)
    .map(({ label, endpoints, options, sources }) => {
      const [preferred, ...alternatives] = options;
      const times = alternatives.map((time) => `<li>${time}</li>`).join("");
      const links = sources
        .map((url, index) => {
          const linkText =
            sources.length > 1
              ? `${scheduleSource} ${index + 1}`
              : scheduleSource;
          return `<a class="mini" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label[lang]} · ${linkText}">${linkText} ↗</a>`;
        })
        .join("");
      return `<div class="day-schedule"><details>
        <summary><span class="schedule-label">${label[lang]}</span><span class="schedule-overview"><strong>${schedulePreferred} · ${preferred}</strong><span>${scheduleAlternatives} (${alternatives.length})</span></span></summary>
        <div class="schedule-details"><ul class="schedule-options" aria-label="${scheduleAlternatives}">${times}</ul><div class="schedule-sources">${links}</div></div>
      </details><a class="mini schedule-directions" href="${transitDirections(...endpoints)}" target="_blank" rel="noopener noreferrer" aria-label="${scheduleDirections} · ${label[lang]}">${scheduleDirections} ↗</a></div>`;
    })
    .join("");
  const note =
    schedule.note?.before === anchor
      ? `<p class="schedule-note">${schedule.note.text[lang]}</p>`
      : "";
  return legs || note
    ? `<div class="timeline-transfer">${legs}${note}</div>`
    : "";
}

let weatherSnapshot: WeatherSnapshot | null = null;
let weatherStatus: "loading" | "ready" | "error" = "loading";

function renderTempBarHtml(
  tempMin: number,
  tempMax: number,
  bounds: { min: number; max: number },
) {
  const span = Math.max(1, bounds.max - bounds.min);
  const left = Math.max(
    0,
    Math.min(100, ((tempMin - bounds.min) / span) * 100),
  );
  const width = Math.max(
    12,
    Math.min(100 - left, ((tempMax - tempMin) / span) * 100),
  );
  return `<span class="wmeter-temp" aria-hidden="true"><span class="wmeter-temp-fill" style="left:${left.toFixed(1)}%;width:${width.toFixed(1)}%"></span></span>`;
}

function renderRainBarHtml(prob: number) {
  const clamped = Math.max(0, Math.min(100, prob));
  return `<span class="wmeter-rain" aria-hidden="true"><span class="wmeter-rain-fill" style="width:${clamped}%"></span></span>`;
}

function renderDayWeatherBlocks() {
  const lang = getLang();
  const wText = t().weather;
  const { days } = getLocalizedData();
  const chartPoints: ChartDayPoint[] = days.map((_, idx) => {
    const dayDate = new Date(bookedTrip.departure);
    dayDate.setUTCDate(dayDate.getUTCDate() + idx);
    const dateTime = dayDate.toISOString().split("T")[0];
    const loc = getDayWeatherLocation(idx);
    return {
      dayNum: idx + 1,
      shortDate: formatShortDate(dayDate),
      locationName: loc.name[lang],
      forecast: weatherSnapshot?.byLocation[loc.id]?.[dateTime],
    };
  });
  const tempBounds = getTempRangeBounds(chartPoints);

  document
    .querySelectorAll<HTMLElement>(".day-weather[data-weather-day]")
    .forEach((el) => {
      const dayIdx = Number(el.dataset.weatherDay);
      const dateTime = el.dataset.weatherDate ?? "";
      const loc = getDayWeatherLocation(dayIdx);
      const locName = loc.name[lang];
      const jmaLink = `<a class="mini" href="${JMA_KAGAWA_URL}" target="_blank" rel="noopener noreferrer">${wText.jmaLink}</a>`;
      const refreshBtn = `<button type="button" class="mini weather-refresh">${wText.refresh}</button>`;

      if (weatherStatus === "loading") {
        el.innerHTML = `<div class="weather-row"><span class="weather-title"><strong>${wText.heading}</strong> · ${locName}</span><span class="weather-meta">${wText.loading}</span></div>`;
        return;
      }
      if (weatherStatus === "error" || !weatherSnapshot) {
        el.innerHTML = `<div class="weather-row"><span class="weather-title"><strong>${wText.heading}</strong> · ${locName}</span><span class="weather-meta">${wText.error}</span><span class="weather-actions">${refreshBtn}${jmaLink}</span></div>`;
        return;
      }

      const forecast = weatherSnapshot.byLocation[loc.id]?.[dateTime];
      if (!forecast) {
        el.innerHTML = `<div class="weather-row"><span class="weather-title"><strong>${wText.heading}</strong> · ${locName}</span><span class="weather-meta">${wText.unavailable}</span><span class="weather-actions">${jmaLink}</span></div>`;
        return;
      }

      const cond = describeWmoCode(forecast.weatherCode, lang);
      const iconSvg = renderWeatherIconSvg(forecast.weatherCode, 28);
      const tempVisual = `<span class="weather-metric-item"><span class="weather-temp">${forecast.tempMin}°</span>${renderTempBarHtml(forecast.tempMin, forecast.tempMax, tempBounds)}<span class="weather-temp">${forecast.tempMax}°C</span></span>`;
      const feelsVisual =
        forecast.apparentMin !== null && forecast.apparentMax !== null
          ? `<span class="weather-feels">${wText.feelsLike(forecast.apparentMin, forecast.apparentMax)}</span>`
          : "";
      const rainVisual =
        forecast.precipProb !== null
          ? `<span class="weather-metric-item"><span>${wText.rain(forecast.precipProb)}</span>${renderRainBarHtml(forecast.precipProb)}</span>`
          : "";
      const windVisual =
        forecast.windMaxMs !== null
          ? `<span class="weather-metric-item"><span>${wText.wind(forecast.windMaxMs)}</span></span>`
          : "";
      const windWarn =
        forecast.windMaxMs !== null && forecast.windMaxMs >= 10
          ? `<span class="weather-wind-warn">⚠️ ${wText.highWind}</span>`
          : "";
      el.innerHTML = `<div class="weather-row"><span class="weather-main">${iconSvg}<span><strong>${locName}</strong> <span class="weather-cond-label">${cond.label}</span></span></span><span class="weather-metrics">${tempVisual}${feelsVisual}${rainVisual}${windVisual}${windWarn}</span><span class="weather-actions">${refreshBtn}${jmaLink}</span></div>`;
    });

  document
    .querySelectorAll<HTMLElement>(".attraction-day-weather[data-weather-day]")
    .forEach((el) => {
      const dayIdx = Number(el.dataset.weatherDay);
      const dateTime = el.dataset.weatherDate ?? "";
      const loc = getDayWeatherLocation(dayIdx);
      const locName = loc.name[lang];

      if (weatherStatus === "loading") {
        el.innerHTML = `<span class="weather-meta">${locName} · ${wText.loading}</span>`;
        return;
      }
      if (weatherStatus === "error" || !weatherSnapshot) {
        el.innerHTML = `<span class="weather-meta">${locName} · ${wText.error}</span><span class="attraction-weather-links"><button type="button" class="mini weather-refresh">${wText.refresh}</button><a class="mini" href="${JMA_KAGAWA_URL}" target="_blank" rel="noopener noreferrer">${wText.jmaLink}</a></span>`;
        return;
      }

      const forecast = weatherSnapshot.byLocation[loc.id]?.[dateTime];
      if (!forecast) {
        el.innerHTML = `<span class="weather-meta">${locName} · ${wText.unavailable}</span>`;
        return;
      }

      const cond = describeWmoCode(forecast.weatherCode, lang);
      const iconSvg = renderWeatherIconSvg(forecast.weatherCode, 22);
      const tempVisual = `<span class="weather-metric-item"><span class="weather-temp">${forecast.tempMin}°</span>${renderTempBarHtml(forecast.tempMin, forecast.tempMax, tempBounds)}<span class="weather-temp">${forecast.tempMax}°C</span></span>`;
      const extraParts: string[] = [];
      if (forecast.apparentMin !== null && forecast.apparentMax !== null) {
        extraParts.push(
          `<span class="weather-feels">${wText.feelsLike(forecast.apparentMin, forecast.apparentMax)}</span>`,
        );
      }
      if (forecast.precipProb !== null) {
        extraParts.push(
          `<span class="weather-metric-item"><span>${wText.rain(forecast.precipProb)}</span>${renderRainBarHtml(forecast.precipProb)}</span>`,
        );
      }
      if (forecast.windMaxMs !== null) {
        extraParts.push(`<span>${wText.wind(forecast.windMaxMs)}</span>`);
      }
      const windWarn =
        forecast.windMaxMs !== null && forecast.windMaxMs >= 10
          ? `<span class="weather-wind-warn">⚠️ ${wText.highWindShort}</span>`
          : "";
      el.innerHTML = `<div class="attraction-weather-top">${iconSvg}<strong>${locName}</strong><span>${cond.label}</span></div><div class="attraction-weather-metrics">${tempVisual}${extraParts.join("")}${windWarn}</div>`;
    });

  // Overview 10-day visual chart + grid
  if (weatherStatus === "ready" && weatherSnapshot) {
    overviewWeatherChart.innerHTML = renderOverviewWeatherChartSvg(
      chartPoints,
      {
        high: wText.chartHigh,
        low: wText.chartLow,
        rain: wText.chartRain,
        ariaLabel: wText.chartAria,
      },
    );
    overviewWeatherChart.hidden = !overviewWeatherChart.innerHTML;
  } else {
    overviewWeatherChart.replaceChildren();
    overviewWeatherChart.hidden = true;
  }

  overviewWeatherGrid.replaceChildren();
  days.forEach((d, idx) => {
    const point = chartPoints[idx];
    const n = idx + 1;
    const locName = point.locationName;

    const card = document.createElement("button");
    card.type = "button";
    card.className = "weather-day-card";
    card.dataset.weatherJumpDay = String(n);
    card.title = `${d.t}`;

    let bodyHtml: string;
    if (weatherStatus === "loading") {
      bodyHtml = `<span class="weather-meta">${wText.loading}</span>`;
    } else if (weatherStatus === "error" || !weatherSnapshot) {
      bodyHtml = `<span class="weather-meta">${wText.error}</span>`;
    } else if (!point.forecast) {
      bodyHtml = `<span class="weather-meta">${wText.unavailableShort}</span>`;
    } else {
      const f = point.forecast;
      const cond = describeWmoCode(f.weatherCode, lang);
      const iconSvg = renderWeatherIconSvg(f.weatherCode, 28);
      const tempRow = `<div class="weather-card-range"><span class="weather-temp">${f.tempMin}°</span>${renderTempBarHtml(f.tempMin, f.tempMax, tempBounds)}<span class="weather-temp">${f.tempMax}°C</span></div>`;
      const feelsRow =
        f.apparentMin !== null && f.apparentMax !== null
          ? `<div class="weather-feels">${wText.feelsLike(f.apparentMin, f.apparentMax)}</div>`
          : "";
      const rainRow =
        f.precipProb !== null
          ? `<div class="weather-card-bar-row"><span>${wText.rain(f.precipProb)}</span>${renderRainBarHtml(f.precipProb)}</div>`
          : "";
      const windText =
        f.windMaxMs !== null ? `<span>${wText.wind(f.windMaxMs)}</span>` : "";
      const windBadge =
        f.windMaxMs !== null && f.windMaxMs >= 10
          ? `<span class="weather-wind-warn">⚠️ ${wText.highWindShort}</span>`
          : "";
      bodyHtml = `<div class="weather-card-cond">${iconSvg}<span class="weather-card-label">${cond.label}</span></div>${tempRow}${feelsRow}${rainRow}<div class="weather-card-sub">${windText}${windBadge}</div>`;
    }

    card.innerHTML = `<div class="weather-card-head"><strong>D${n} · ${point.shortDate}</strong><span class="weather-card-loc">${locName}</span></div>${bodyHtml}`;
    overviewWeatherGrid.append(card);
  });
}

async function loadTripWeather(force = false) {
  weatherStatus = "loading";
  renderDayWeatherBlocks();
  try {
    weatherSnapshot = await fetchTripWeather(force);
    weatherStatus = "ready";
  } catch {
    weatherStatus = "error";
  }
  renderDayWeatherBlocks();
}

function renderDynamicContent() {
  const { days, lids, prepItems, savedAttractions } = getLocalizedData();
  const s = t();
  const it = s.itinerary;
  const badges = s.badges;
  const prevDay = daySelect.value || "all";

  daySelect.replaceChildren(new Option(s.map.allLidsOption, "all"));
  panelBox.replaceChildren();
  attractionDays.replaceChildren();

  let sequence = 0;
  days.forEach((d, idx) => {
    const n = idx + 1;
    const dayDate = new Date(bookedTrip.departure);
    dayDate.setUTCDate(dayDate.getUTCDate() + idx);
    const dateLabel = formatFullDate(dayDate);
    const dateTime = dayDate.toISOString().split("T")[0];
    const shortDateLabel = formatShortDate(dayDate);
    const option = new Option(`D${n} · ${shortDateLabel}｜${d.t}`, String(n));
    option.title = `${dateLabel}｜${d.t}`;
    daySelect.add(option);
    const schedule = getTransitSchedule(dateTime);
    let stops = "";
    d.stops.forEach((stop, stopIdx) => {
      let body;
      if (stop.lid) {
        sequence++;
        body =
          lidHTML(stop.lid, sequence) +
          (stop.m ? `<div class="meta">${stop.m}</div>` : "");
      } else {
        const mapBtn = stop.place
          ? `<button type="button" class="mini stop-map-focus" data-stop-day="${n}" data-stop-index="${stopIdx}">${it.locateOnMap}</button>`
          : "";
        const links = [
          ...(stop.place?.ticket ? [stop.place.ticket] : []),
          ...(stop.links ?? []),
        ]
          .map(
            ([a, u]) =>
              `<a class="mini" target="_blank" rel="noopener noreferrer" href="${u}">${a} ↗</a>`,
          )
          .join("");
        const allLinks = mapBtn + links;
        const hotelTag =
          stop.place?.badge.className === "hotel-badge"
            ? `<span class="stop-hotel-badge">${badges.hotel}</span>`
            : "";
        const portTag =
          stop.place?.badge.className === "transit-badge" &&
          (stop.place.badge.label === "港" || stop.place.badge.label === "Port")
            ? `<span class="stop-port-badge">${badges.port}</span>`
            : "";
        const backupTag = stop.optional
          ? `<span class="stop-backup-badge">${badges.backup}</span>`
          : "";
        const text = `<div class="stop-title">${stop.title}${hotelTag}${portTag}${backupTag}</div><div class="meta">${stop.m || ""}</div>${allLinks ? `<div class="links">${allLinks}</div>` : ""}`;
        if (stop.place?.photo) {
          const credit = getLocalizedPhotoAttribution(
            stop.place.photo,
            stop.place.website,
          );
          body = `<div class="stop-with-photo"><figure class="stop-thumb-figure"><img class="stop-thumb" loading="lazy" src="${stop.place.photo}" alt="${stop.place.name}"><figcaption class="photo-credit"><a href="${credit.url}" target="_blank" rel="noopener noreferrer" title="${it.photoSource}${credit.label}">${it.photoSourceShort}</a></figcaption></figure><div>${text}</div></div>`;
        } else {
          body = text;
        }
      }
      const hasMarker = Boolean(stop.lid || stop.place);
      const stopAttrs = hasMarker
        ? ` data-stop-day="${n}" data-stop-index="${stopIdx}"`
        : "";
      if (stop.transitAnchor) {
        stops += transitScheduleHTML(schedule, stop.transitAnchor);
      }
      stops += `<div class="stop${stop.optional ? " optional" : ""}"${stopAttrs}><div class="dot"></div><div>${body}</div></div>`;
    });
    const p = document.createElement("section");
    p.className = "panel" + (String(n) === prevDay ? " active" : "");
    p.dataset.panel = String(n);
    const transitHtml = d.transit?.length
      ? `<div class="transit-plan"><strong>${it.transitHeading}</strong><ul>${d.transit.map((line) => `<li>${line}</li>`).join("")}</ul></div>`
      : "";
    p.innerHTML = `<aside class="card day-aside"><div class="day-no">${String(n).padStart(2, "0")}</div><div><div class="day-label">${d.t}</div><time class="night" datetime="${dateTime}">${dateLabel}</time>${d.night ? `<div class="night">${it.lodgingPrefix}${d.night}</div>` : ""}</div></aside><article class="card day-main"><h3>${d.h}</h3><p class="subtitle">${d.sub}</p><div class="day-weather" data-weather-day="${idx}" data-weather-date="${dateTime}" aria-live="polite"></div><p class="bike-plan"><strong>${it.bikePrefix}</strong>${d.bike}</p>${transitHtml}${schedule ? `<p class="schedule-timezone">${it.scheduleHeading}</p>` : ""}<div class="timeline">${stops}</div>${d.tip ? `<div class="tip">${d.tip}</div>` : ""}${d.field ? `<div class="field-note"><b>${it.fieldNotePrefix}</b>${d.field}</div>` : ""}</article>`;
    panelBox.appendChild(p);
    addAttractionDay(n, shortDateLabel, dateTime, d.stops);
  });
  if (sequence !== 18) console.error("Poké Lid count mismatch", sequence);
  daySelect.value = prevDay;

  // Saved attractions (if present)
  const savedAttractionList =
    document.querySelector<HTMLElement>("#savedAttractions");
  if (savedAttractionList) {
    savedAttractionList.replaceChildren();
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

  // Gallery
  gallery.replaceChildren();
  Object.entries(lids).forEach(([id, x]) =>
    gallery.insertAdjacentHTML(
      "beforeend",
      `<article class="lid-card"><img loading="lazy" src="${imgBase + x.img}" alt="${it.lidAlt(x.n)}"><div class="lid-card-details"><b>${x.n}</b><span>${x.loc}</span><div class="links"><button type="button" class="mini gallery-map" data-map-lid="${id}">${it.locateOnMap}</button><a class="mini" target="_blank" rel="noopener noreferrer" href="${G(x.c)}">${it.navigate}</a></div></div><label class="lid-card-check" for="gallery-lid-${id}"><input type="checkbox" id="gallery-lid-${id}" data-lid="${id}" aria-label="${it.galleryMarkCollectedAria(x.n)}"><span>${it.collected}</span></label></article>`,
    ),
  );

  // Prep checklist
  prep.replaceChildren();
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
        link.title = s.prep.officialLinkTitle(part.text);
        text.append(link);
      }
    }
    label.append(input, text);
    prep.append(label);
  });
  renderShrines();
  renderDayWeatherBlocks();
}

type ShrineFilter = "all" | "core" | "optional";
let shrineFilter: ShrineFilter = "all";

function renderShrines() {
  const { days } = getLocalizedData();
  const s = t().shrines;
  interface ShrineEntry {
    key: string;
    name: string;
    address: string;
    location: string;
    description: string;
    photo?: string;
    website: string;
    mapUrl: string;
    kind: "shrine" | "temple";
    pilgrimage?: string;
    optional: boolean;
    firstDay: number;
    firstStop: Stop;
    dayTags: string[];
  }
  const map = new Map<string, ShrineEntry>();
  days.forEach((d, idx) => {
    const n = idx + 1;
    const dayDate = new Date(bookedTrip.departure);
    dayDate.setUTCDate(dayDate.getUTCDate() + idx);
    const dayTag = `D${String(n).padStart(2, "0")} · ${formatShortDate(dayDate)}`;
    for (const stop of d.stops) {
      const place = stop.place;
      if (!place?.goshuin) continue;
      const key = place.coordinates.join(",");
      const existing = map.get(key);
      if (existing) {
        if (!existing.dayTags.includes(dayTag)) existing.dayTags.push(dayTag);
        if (!stop.optional) existing.optional = false;
      } else {
        map.set(key, {
          key,
          name: place.name,
          address: place.address,
          location: place.location,
          description: place.description,
          photo: place.photo,
          website: place.website,
          mapUrl: place.mapUrl ?? G(place.coordinates.join(",")),
          kind: place.goshuin.kind,
          pilgrimage: place.goshuin.pilgrimage,
          optional: Boolean(stop.optional),
          firstDay: n,
          firstStop: stop,
          dayTags: [dayTag],
        });
      }
    }
  });

  const allEntries = [...map.values()];
  const filtered = allEntries.filter((entry) => {
    if (shrineFilter === "core") return !entry.optional;
    if (shrineFilter === "optional") return entry.optional;
    return true;
  });

  shrineCount.textContent = s.countLabel(filtered.length, allEntries.length);
  shrineList.replaceChildren();

  for (const entry of filtered) {
    const card = document.createElement("article");
    card.className = `shrine-card${entry.optional ? " is-optional" : ""}`;

    if (entry.photo) {
      const img = document.createElement("img");
      img.className = "shrine-photo";
      img.src = entry.photo;
      img.alt = entry.name;
      img.loading = "lazy";
      card.append(img);
    }

    const body = document.createElement("div");
    body.className = "shrine-card-body";

    const meta = document.createElement("div");
    meta.className = "shrine-card-meta";

    for (const tag of entry.dayTags) {
      const dayPill = document.createElement("span");
      dayPill.className = "shrine-day-pill";
      dayPill.textContent = tag;
      meta.append(dayPill);
    }

    const statusPill = document.createElement("span");
    statusPill.className = entry.optional
      ? "shrine-status-pill is-optional"
      : "shrine-status-pill is-core";
    statusPill.textContent = entry.optional ? s.optionalBadge : s.coreBadge;
    meta.append(statusPill);

    const kindPill = document.createElement("span");
    kindPill.className = `shrine-kind-pill is-${entry.kind}`;
    kindPill.textContent =
      entry.kind === "shrine" ? s.kindShrine : s.kindTemple;
    meta.append(kindPill);

    if (entry.pilgrimage) {
      const pilg = document.createElement("span");
      pilg.className = "shrine-pilgrimage-pill";
      pilg.textContent = entry.pilgrimage;
      meta.append(pilg);
    }

    const title = document.createElement("h3");
    title.className = "shrine-card-title";
    title.textContent = entry.name;

    const loc = document.createElement("p");
    loc.className = "shrine-card-loc";
    loc.textContent = `${entry.location}｜${entry.address}`;

    const desc = document.createElement("p");
    desc.className = "shrine-card-desc";
    desc.textContent = entry.description;

    const actions = document.createElement("div");
    actions.className = "shrine-card-actions";

    const mapBtn = document.createElement("button");
    mapBtn.type = "button";
    mapBtn.className = "mini shrine-map-btn";
    mapBtn.textContent = s.viewOnMap;
    mapBtn.addEventListener("click", () => {
      showPage("route", { scroll: false });
      routeMap.focusAttraction(entry.firstDay, entry.firstStop);
      scrollToRouteMap();
    });

    const siteLink = document.createElement("a");
    siteLink.className = "mini";
    siteLink.href = entry.website;
    siteLink.target = "_blank";
    siteLink.rel = "noopener noreferrer";
    siteLink.textContent = s.officialSite;

    const navLink = document.createElement("a");
    navLink.className = "mini";
    navLink.href = entry.mapUrl;
    navLink.target = "_blank";
    navLink.rel = "noopener noreferrer";
    navLink.textContent = s.directions;

    actions.append(mapBtn, siteLink, navLink);
    body.append(meta, title, loc, desc, actions);
    card.append(body);
    shrineList.append(card);
  }
}

applyStaticI18n();
renderDynamicContent();
void loadTripWeather();

const initialDay = localStorage.getItem("kagawa-day");
// Move an old shop-only selection to the overlay on the overview.
if (
  initialDay === "shops" &&
  localStorage.getItem("kagawa-shop-layer") === null
)
  localStorage.setItem("kagawa-shop-layer", "true");
const OPTIONAL_STORAGE_KEY = "kagawa-show-optional";
const optionalToggles = [
  requiredElement("#mapOptionalLayer", HTMLInputElement),
  requiredElement("#itineraryOptionalToggle", HTMLInputElement),
  requiredElement("#attractionsOptionalToggle", HTMLInputElement),
];

function getInitialShowOptional(): boolean {
  try {
    return localStorage.getItem(OPTIONAL_STORAGE_KEY) !== "false";
  } catch {
    return true;
  }
}

let showOptionalStops = getInitialShowOptional();

function syncOptionalUI(next: boolean) {
  showOptionalStops = next;
  document.body.classList.toggle("hide-optional", !next);
  for (const input of optionalToggles) {
    input.checked = next;
  }
  try {
    localStorage.setItem(OPTIONAL_STORAGE_KEY, String(next));
  } catch {
    // Ignore storage errors.
  }
}

syncOptionalUI(showOptionalStops);

const routeMap = createRouteMap(showDay, scrollToRouteMap, {
  initialShowOptional: showOptionalStops,
  onEnsureOptionalShown: () => syncOptionalUI(true),
});

for (const input of optionalToggles) {
  input.addEventListener("change", () => {
    const next = input.checked;
    syncOptionalUI(next);
    routeMap.setShowOptional(next);
  });
}

const splitLayoutMedia = matchMedia("(min-width: 980px)");
requiredElement("#overviewWeatherRefresh").addEventListener("click", () => {
  void loadTripWeather(true);
});
overviewWeatherGrid.addEventListener("click", (event) => {
  const card =
    event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>("[data-weather-jump-day]")
      : null;
  if (!card) return;
  const dayNum = Number(card.dataset.weatherJumpDay);
  if (!Number.isInteger(dayNum)) return;
  showPage("route", { scroll: false });
  showDay(dayNum);
  scrollToRouteMap();
});
attractionDays.addEventListener("click", (event) => {
  const refreshBtn =
    event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>(".weather-refresh")
      : null;
  if (refreshBtn) void loadTripWeather(true);
});
panelBox.addEventListener("click", (event) => {
  const refreshBtn =
    event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>(".weather-refresh")
      : null;
  if (refreshBtn) {
    void loadTripWeather(true);
    return;
  }
  const button =
    event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>(".stop-map-focus")
      : null;
  if (!button) return;
  const { lids, days } = getLocalizedData();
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
  const stop = getLocalizedData().days[dayNum - 1]?.stops[stopIdx];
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
  const { days } = getLocalizedData();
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
gallery.addEventListener("click", (event) => {
  const button =
    event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>("[data-map-lid]")
      : null;
  const id = button?.dataset.mapLid;
  const { lids } = getLocalizedData();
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

function getAllChecks() {
  return [
    ...document.querySelectorAll<HTMLInputElement>(
      "input[data-lid], #prep input[type=checkbox]",
    ),
  ];
}

document.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement)) return;
  if (!target.matches("input[data-lid], #prep input[type=checkbox]")) return;
  saved[checkStorageKey(target)] = target.checked;
  localStorage.setItem("kagawa-checks-v2", JSON.stringify(saved));
  update();
});

function update() {
  const { lids } = getLocalizedData();
  const collected = Object.keys(lids).filter(
    (id): id is LidId => Object.hasOwn(lids, id) && saved[`lid-${id}`] === true,
  );
  const n = collected.length;
  getAllChecks().forEach((check) => {
    check.checked = saved[checkStorageKey(check)] === true;
    check.closest(".lid, .lid-card")?.classList.toggle("done", check.checked);
  });
  requiredElement("#done").textContent = String(n);
  requiredElement("#bar").style.width = (n / 18) * 100 + "%";
  requiredElement(".track").setAttribute("aria-valuenow", String(n));
  routeMap.setCompleted(collected);
}
update();

// Wire language selector
const langSelectEl = document.querySelector<HTMLSelectElement>("#langSelect");
langSelectEl?.addEventListener("change", () => {
  setLang(langSelectEl.value as Lang);
});

// Two-state color-scheme toggle (System default + explicit opposite override)
const colorSchemeMeta = document.querySelector<HTMLMetaElement>(
  'meta[name="color-scheme"]',
);
const systemDarkQuery = matchMedia("(prefers-color-scheme: dark)");
const THEME_STORAGE_KEY = "color-scheme";

function getStoredColorScheme(): "light" | "dark" | null {
  try {
    const val = localStorage.getItem(THEME_STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function applyColorSchemeMeta(scheme: "light" | "dark" | null) {
  if (colorSchemeMeta) {
    colorSchemeMeta.content = scheme ?? "light dark";
  }
}

const themeToggle = document.getElementById("themeToggle");
themeToggle?.addEventListener("click", () => {
  const systemScheme: "light" | "dark" = systemDarkQuery.matches
    ? "dark"
    : "light";
  const currentRendered = getStoredColorScheme() ?? systemScheme;
  const target: "light" | "dark" =
    currentRendered === "dark" ? "light" : "dark";
  const nextStored = target === systemScheme ? null : target;
  try {
    if (nextStored) localStorage.setItem(THEME_STORAGE_KEY, nextStored);
    else localStorage.removeItem(THEME_STORAGE_KEY);
  } catch {
    // Still apply theme even when storage is blocked.
  }
  applyColorSchemeMeta(nextStored);
});

window.addEventListener("storage", (event) => {
  if (event.key === THEME_STORAGE_KEY) {
    applyColorSchemeMeta(getStoredColorScheme());
  }
});

onLangChange(() => {
  applyStaticI18n();
  renderDynamicContent();
  update();
  routeMap.refreshLanguage();
});

requiredElement("#shrineFilter").addEventListener("click", (event) => {
  const btn =
    event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>("[data-shrine-filter]")
      : null;
  if (!btn) return;
  const next = btn.dataset.shrineFilter as ShrineFilter | undefined;
  if (!next || next === shrineFilter) return;
  shrineFilter = next;
  requiredElement("#shrineFilter")
    .querySelectorAll<HTMLButtonElement>("[data-shrine-filter]")
    .forEach((b) => b.classList.toggle("is-active", b === btn));
  renderShrines();
});

const pageAliases: Record<string, PageId> = {
  overview: "overview",
  tripWeather: "overview",
  airlineVouchers: "overview",
  passGuide: "overview",
  route: "route",
  routeMapCard: "route",
  itinerary: "route",
  daySelect: "route",
  attractions: "attractions",
  shrines: "shrines",
  noodles: "noodles",
  collection: "collection",
  prep: "prep",
  prepSection: "prep",
};
type PageId =
  | "overview"
  | "route"
  | "attractions"
  | "shrines"
  | "noodles"
  | "collection"
  | "prep";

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
