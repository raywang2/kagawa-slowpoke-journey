import { G, getTripDate, placeKey, type PilgrimageId, type Stop } from "./data";
import { getLocalizedData, t } from "./i18n";

export type ShrineFilter = "all" | "core" | "optional";

interface ShrinesPageOptions {
  headingEl: HTMLElement;
  leadEl: HTMLElement;
  filterGroupEl: HTMLElement;
  hotokamiLinkEl: HTMLElement;
  guideTitleEl: HTMLElement;
  guideListItems: NodeListOf<Element>;
  countEl: HTMLElement;
  listEl: HTMLElement;
  formatShortDate: (date: Date) => string;
  onFocusOnMap: (day: number, stop: Stop) => void;
}

export function createShrinesPage(options: ShrinesPageOptions) {
  const {
    headingEl,
    leadEl,
    filterGroupEl,
    hotokamiLinkEl,
    guideTitleEl,
    guideListItems,
    countEl,
    listEl,
    formatShortDate,
    onFocusOnMap,
  } = options;

  let activeFilter: ShrineFilter = "all";

  const filterButtons: { el: HTMLButtonElement; filter: ShrineFilter }[] = [];
  filterGroupEl
    .querySelectorAll<HTMLButtonElement>("[data-shrine-filter]")
    .forEach((el) => {
      const f = el.dataset.shrineFilter;
      if (f === "all" || f === "core" || f === "optional") {
        filterButtons.push({ el, filter: f });
      }
    });

  filterGroupEl.addEventListener("click", (event) => {
    const target =
      event.target instanceof Element
        ? event.target.closest<HTMLButtonElement>("[data-shrine-filter]")
        : null;
    if (!target) return;
    const match = filterButtons.find((item) => item.el === target);
    if (!match || match.filter === activeFilter) return;
    activeFilter = match.filter;
    for (const item of filterButtons) {
      item.el.classList.toggle("is-active", item.filter === activeFilter);
    }
    render();
  });

  function applyI18n() {
    const s = t().shrines;
    headingEl.textContent = s.heading;
    leadEl.textContent = s.lead;
    filterGroupEl.setAttribute("aria-label", s.filterAria);
    const labels: Record<ShrineFilter, string> = {
      all: s.filterAll,
      core: s.filterCore,
      optional: s.filterOptional,
    };
    for (const item of filterButtons) {
      item.el.textContent = labels[item.filter];
    }
    hotokamiLinkEl.textContent = s.hotokamiLink;
    guideTitleEl.textContent = s.guideTitle;
    s.guideItemsHtml.forEach((html, i) => {
      if (guideListItems[i]) guideListItems[i].innerHTML = html;
    });
  }

  function render() {
    const { days } = getLocalizedData();
    const s = t().shrines;
    interface ShrineEntry {
      name: string;
      address: string;
      location: string;
      description: string;
      photo?: string;
      website: string;
      mapUrl: string;
      kind: "shrine" | "temple";
      pilgrimage?: PilgrimageId;
      optional: boolean;
      firstDay: number;
      firstStop: Stop;
      dayTags: string[];
    }
    const entriesByKey = new Map<string, ShrineEntry>();
    days.forEach((d, idx) => {
      const n = idx + 1;
      const dayTag = `D${String(n).padStart(2, "0")} · ${formatShortDate(getTripDate(idx))}`;
      for (const stop of d.stops) {
        const place = stop.place;
        if (!place?.goshuin) continue;
        const key = placeKey(place);
        const existing = entriesByKey.get(key);
        if (existing) {
          if (!existing.dayTags.includes(dayTag)) existing.dayTags.push(dayTag);
          if (!stop.optional) existing.optional = false;
        } else {
          entriesByKey.set(key, {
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

    const allEntries = [...entriesByKey.values()];
    const filtered = allEntries.filter((entry) => {
      if (activeFilter === "core") return !entry.optional;
      if (activeFilter === "optional") return entry.optional;
      return true;
    });

    countEl.textContent = s.countLabel(filtered.length, allEntries.length);
    listEl.replaceChildren();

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
        pilg.textContent = s.pilgrimages[entry.pilgrimage];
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
        onFocusOnMap(entry.firstDay, entry.firstStop);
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
      listEl.append(card);
    }
  }

  return { applyI18n, render };
}
