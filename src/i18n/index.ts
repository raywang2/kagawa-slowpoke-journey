import {
  days as zhDays,
  getPhotoAttribution as getBasePhotoAttribution,
  lids as zhLids,
  pokemonCenter as zhPokemonCenter,
  prepItems as zhPrepItems,
  savedAttractions as zhSavedAttractions,
  slowpokePost as zhSlowpokePost,
  type Day,
  type ItineraryPlace,
  type LidId,
  type PrepPart,
  type Stop,
} from "../data";
import { mascotShops as zhMascotShops } from "../mascot-shops";
import type { NoodleShop } from "../noodle-shops";
import {
  shodoshimaNorthAndEastKm,
  shodoshimaSouthAndWestKm,
} from "../shodoshima-route";
import { dataEn } from "./data-en";
import { dataJa } from "./data-ja";
import type { DataTranslationBundle, Lang, PlaceTranslation } from "./types";
import { uiStrings, type UIStrings } from "./ui";

export type { Lang, UIStrings };

const STORAGE_KEY = "kagawa-lang";
const VALID_LANGS: readonly Lang[] = ["zh", "ja", "en"];

function isLang(value: string | null | undefined): value is Lang {
  return value === "zh" || value === "ja" || value === "en";
}

function detectInitialLang(): Lang {
  const params = new URLSearchParams(location.search);
  const queryLang = params.get("lang");
  if (isLang(queryLang)) return queryLang;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLang(stored)) return stored;
  } catch {
    // Ignore storage errors.
  }
  return "zh";
}

let currentLang: Lang = detectInitialLang();
const listeners = new Set<(lang: Lang) => void>();

export function getLang(): Lang {
  return currentLang;
}

export function setLang(next: Lang) {
  if (!VALID_LANGS.includes(next) || next === currentLang) return;
  currentLang = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage errors.
  }
  const url = new URL(location.href);
  if (url.searchParams.has("lang")) {
    url.searchParams.set("lang", next);
    history.replaceState(null, "", url.toString());
  }
  syncDocumentLang();
  for (const listener of listeners) listener(next);
}

export function onLangChange(listener: (lang: Lang) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function syncDocumentLang() {
  const strings = uiStrings[currentLang];
  document.documentElement.lang = strings.htmlLang;
  document.title = strings.pageTitle;
}

export function t(): UIStrings {
  return uiStrings[currentLang];
}

const zhWeekdays = ["日", "一", "二", "三", "四", "五", "六"] as const;
const jaWeekdays = ["日", "月", "火", "水", "木", "金", "土"] as const;
const enWeekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const enMonths = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function formatFullDate(date: Date, lang: Lang = currentLang): string {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth();
  const d = date.getUTCDate();
  const w = date.getUTCDay();
  if (lang === "en") return `${enMonths[m]} ${d}, ${y} (${enWeekdays[w]})`;
  if (lang === "ja") return `${y}/${m + 1}/${d}（${jaWeekdays[w]}）`;
  return `${y}/${m + 1}/${d}（${zhWeekdays[w]}）`;
}

export function formatShortDate(date: Date, lang: Lang = currentLang): string {
  const m = date.getUTCMonth();
  const d = date.getUTCDate();
  const w = date.getUTCDay();
  if (lang === "en") return `${enMonths[m]} ${d} (${enWeekdays[w]})`;
  if (lang === "ja") return `${m + 1}/${d}（${jaWeekdays[w]}）`;
  return `${m + 1}/${d}（${zhWeekdays[w]}）`;
}

export function getLocalizedPhotoAttribution(
  photoUrl: string,
  fallbackWebsite?: string,
): { label: string; url: string } {
  const base = getBasePhotoAttribution(photoUrl, fallbackWebsite);
  if (base.label === "官方網站") {
    return { label: t().itinerary.officialWebsite, url: base.url };
  }
  return base;
}

const zhTransport = [
  "機場巴士（栗林公園前） → 市區步行",
  "JR 高德線 → 琴電志度線／長尾線 → 琴電琴平線（佛生山溫泉）",
  "高松港 ↔ 宮浦港一般渡輪（來回 ¥1,360） → 16:10 高松至土庄渡輪",
  `HELLO CYCLING 從坂手／古江逆時針經東岸與北岸到土庄港（主線約 ${shodoshimaNorthAndEastKm} 公里） → 接駁回飯店`,
  `HELLO CYCLING 經南岸與西岸回土庄（約 ${shodoshimaSouthAndWestKm} 公里） → 午餐後渡輪回高松 → JR 琴平`,
  "JR 琴平 → JR 詫間 → 社區巴士 → 粟島渡輪 → JR 觀音寺 → JR 琴平 → 計程車經かりんの丘公園至國營公園 → 接駁回琴平",
  "JR 琴平 → JR 善通寺 → JR 多度津 → JR 丸龜 → JR 琴平",
  "琴電琴平線（綾川、瀧宮） → 金刀比羅宮（日間）",
  "JR 琴平 → JR 宇多津（四國水族館） → JR 坂出 → 金刀比羅宮跨年",
  "JR 琴平站前 → 琴空巴士（09:45–10:36） → 高松機場",
];

function mergePlace(
  base: ItineraryPlace,
  tr?: PlaceTranslation,
): ItineraryPlace {
  if (!tr) return base;
  return {
    ...base,
    name: tr.name ?? base.name,
    location: tr.location ?? base.location,
    address: tr.address ?? base.address,
    description: tr.description ?? base.description,
    ticket:
      base.ticket && tr.ticketLabel
        ? [tr.ticketLabel, base.ticket[1]]
        : base.ticket,
    badge: tr.badgeLabel ? { ...base.badge, label: tr.badgeLabel } : base.badge,
  };
}

export interface LocalizedData {
  lids: Record<LidId, { n: string; loc: string; c: string; img: string }>;
  pokemonCenter: typeof zhPokemonCenter;
  slowpokePost: ItineraryPlace;
  savedAttractions: ItineraryPlace[];
  days: Day[];
  prepItems: PrepPart[][];
  mascotShops: typeof zhMascotShops;
  transport: string[];
}

function buildLocalizedData(bundle: DataTranslationBundle): LocalizedData {
  const lids = Object.fromEntries(
    (Object.keys(zhLids) as LidId[]).map((id) => [
      id,
      {
        ...zhLids[id],
        n: bundle.lids[id]?.n ?? zhLids[id].n,
        loc: bundle.lids[id]?.loc ?? zhLids[id].loc,
      },
    ]),
  ) as LocalizedData["lids"];

  const pokemonCenter: typeof zhPokemonCenter = {
    ...zhPokemonCenter,
    name: bundle.pokemonCenter.name,
    address: bundle.pokemonCenter.address,
    location: bundle.pokemonCenter.location,
    description: bundle.pokemonCenter.description,
    badge: {
      ...zhPokemonCenter.badge,
      label: bundle.pokemonCenter.badgeLabel,
    },
  };

  const slowpokePost = mergePlace(zhSlowpokePost, bundle.slowpokePost);
  const savedAttractions = zhSavedAttractions.map((place, idx) =>
    mergePlace(place, bundle.savedAttractions[idx]),
  );

  const days: Day[] = zhDays.map((day, dayIdx) => {
    const trDay = bundle.days[dayIdx];
    if (!trDay) return day;
    const stops: Stop[] = day.stops.map((stop, stopIdx) => {
      const trStop = trDay.stops[stopIdx];
      if (!trStop) return stop;
      return {
        ...stop,
        title: trStop.title ?? stop.title,
        m: trStop.m ?? stop.m,
        attraction:
          typeof stop.attraction === "string" && trStop.attraction
            ? trStop.attraction
            : stop.attraction,
        links:
          stop.links && trStop.linkLabels
            ? stop.links.map(([label, url], i) => [
                trStop.linkLabels?.[i] ?? label,
                url,
              ])
            : stop.links,
        place: stop.place ? mergePlace(stop.place, trStop.place) : undefined,
      };
    });
    return {
      ...day,
      t: trDay.t,
      bike: trDay.bike,
      night: trDay.night,
      h: trDay.h,
      sub: trDay.sub,
      transit: trDay.transit ?? day.transit,
      tip: trDay.tip ?? day.tip,
      field: trDay.field ?? day.field,
      stops,
    };
  });

  const mascotShops = zhMascotShops.map((shop, idx) => {
    const trShop = bundle.mascotShops[idx];
    if (!trShop) return shop;
    return {
      ...shop,
      area: trShop.area,
      note: trShop.note ?? shop.note,
    };
  });

  return {
    lids,
    pokemonCenter,
    slowpokePost,
    savedAttractions,
    days,
    prepItems: bundle.prepItems,
    mascotShops,
    transport: bundle.transport,
  };
}

const zhLocalizedData: LocalizedData = {
  lids: zhLids,
  pokemonCenter: zhPokemonCenter,
  slowpokePost: zhSlowpokePost,
  savedAttractions: zhSavedAttractions,
  days: zhDays,
  prepItems: zhPrepItems,
  mascotShops: zhMascotShops,
  transport: zhTransport,
};

const cache: Partial<Record<Lang, LocalizedData>> = {
  zh: zhLocalizedData,
};

export function getLocalizedData(lang: Lang = currentLang): LocalizedData {
  if (cache[lang]) return cache[lang]!;
  const built = buildLocalizedData(lang === "ja" ? dataJa : dataEn);
  cache[lang] = built;
  return built;
}

const regionEnMap: Record<string, string> = {
  高松市: "Takamatsu",
  丸亀市: "Marugame",
  坂出市: "Sakaide",
  善通寺市: "Zentsuji",
  観音寺市: "Kanonji",
  さぬき市: "Sanuki",
  東かがわ市: "Higashikagawa",
  三豊市: "Mitoyo",
  土庄町: "Tonosho (Shodoshima)",
  小豆島町: "Shodoshima",
  三木町: "Miki",
  直島町: "Naoshima",
  宇多津町: "Utazu",
  綾川町: "Ayagawa",
  琴平町: "Kotohira",
  多度津町: "Tadotsu",
  まんのう町: "Manno",
};

export function localizeRegion(
  region: string,
  lang: Lang = currentLang,
): string {
  if (lang === "en") return regionEnMap[region] ?? region;
  return region;
}

const curatedNoodleTranslations: Record<
  string,
  Partial<Record<"ja" | "en", { hours?: string; closed?: string }>>
> = {
  matsushita: {
    ja: { hours: "07:00–15:00（玉切れ次第終了）", closed: "日曜" },
    en: { hours: "07:00–15:00 (closes early if sold out)", closed: "Sun" },
  },
  "ayagawa-noodle-station": {
    ja: {
      hours: "09:00–15:00（日曜は15:30まで）",
      closed: "火曜（祝日は営業）",
    },
    en: {
      hours: "09:00–15:00 (until 15:30 Sun)",
      closed: "Tue (open on holidays)",
    },
  },
  "nagata-kanoka": {
    ja: { hours: "09:00–15:00", closed: "水曜・木曜" },
    en: { hours: "09:00–15:00", closed: "Wed & Thu" },
  },
  okasen: {
    ja: { hours: "11:00開店、19:00 L.O.", closed: "月曜・火曜（祝日は営業）" },
    en: {
      hours: "Opens 11:00, L.O. 19:00",
      closed: "Mon & Tue (open on holidays)",
    },
  },
  "meguru-kitchen": {
    ja: {
      hours: "08:00–10:00 朝ラー／10:00–21:00 通常営業（20:30 L.O.）",
    },
    en: {
      hours: "08:00–10:00 Morning Ramen; 10:00–21:00 Regular (L.O. 20:30)",
    },
  },
  "ippudo-matsushima": {
    ja: { hours: "11:00–21:00（20:30 L.O.）" },
    en: { hours: "11:00–21:00 (L.O. 20:30)" },
  },
  "hamando-mitoyo": {
    ja: { hours: "11:00–15:00", closed: "水曜" },
    en: { hours: "11:00–15:00", closed: "Wed" },
  },
};

export function localizeNoodleShop(
  shop: NoodleShop,
  lang: Lang = currentLang,
): NoodleShop {
  if (lang === "zh") return shop;
  const override = curatedNoodleTranslations[shop.id]?.[lang];
  if (!override) return shop;
  return {
    ...shop,
    hours: override.hours ?? shop.hours,
    closed: override.closed ?? shop.closed,
  };
}
