import type { Lang } from "./i18n/types";

export type WeatherLocationId =
  "takamatsu" | "naoshima" | "shodoshima" | "kanonji" | "kotohira";

interface WeatherLocation {
  id: WeatherLocationId;
  lat: number;
  lon: number;
  name: Record<Lang, string>;
}

const WEATHER_LOCATIONS: readonly WeatherLocation[] = [
  {
    id: "takamatsu",
    lat: 34.3428,
    lon: 134.0466,
    name: { zh: "高松", ja: "高松", en: "Takamatsu" },
  },
  {
    id: "naoshima",
    lat: 34.4563,
    lon: 133.9752,
    name: { zh: "直島", ja: "直島", en: "Naoshima" },
  },
  {
    id: "shodoshima",
    lat: 34.4858,
    lon: 134.25,
    name: { zh: "小豆島", ja: "小豆島", en: "Shodoshima" },
  },
  {
    id: "kanonji",
    lat: 34.18,
    lon: 133.655,
    name: { zh: "三豐・觀音寺", ja: "三豊・観音寺", en: "Mitoyo & Kanonji" },
  },
  {
    id: "kotohira",
    lat: 34.1875,
    lon: 133.8193,
    name: { zh: "琴平・中讚", ja: "琴平・中讃", en: "Kotohira" },
  },
];

// Primary weather location for D01–D10 (0-indexed).
const DAY_LOCATION_IDS: readonly WeatherLocationId[] = [
  "takamatsu", // D01 12/23 Takamatsu
  "takamatsu", // D02 12/24 East Sanuki & Takamatsu
  "naoshima", // D03 12/25 Naoshima → Shodoshima
  "shodoshima", // D04 12/26 Shodoshima
  "shodoshima", // D05 12/27 Shodoshima → Kotohira
  "kanonji", // D06 12/28 Awashima, Kanonji & Manno
  "kotohira", // D07 12/29 Zentsuji, Tadotsu & Marugame
  "kotohira", // D08 12/30 Ayagawa & Kotohira
  "kotohira", // D09 12/31 Utazu, Sakaide & Kotohira
  "kotohira", // D10 01/01 Kotohira → Takamatsu Airport
];

export const JMA_KAGAWA_URL =
  "https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=370000";

export interface DailyForecast {
  date: string;
  locationId: WeatherLocationId;
  weatherCode: number;
  tempMin: number;
  tempMax: number;
  apparentMin: number | null;
  apparentMax: number | null;
  precipProb: number | null;
  windMaxMs: number | null;
}

export interface WeatherSnapshot {
  fetchedAt: number;
  byLocation: Record<WeatherLocationId, Record<string, DailyForecast>>;
}

interface OpenMeteoDailyBlock {
  time: string[];
  weather_code: (number | null)[];
  temperature_2m_max: (number | null)[];
  temperature_2m_min: (number | null)[];
  apparent_temperature_max?: (number | null)[];
  apparent_temperature_min?: (number | null)[];
  precipitation_probability_max?: (number | null)[];
  wind_speed_10m_max?: (number | null)[];
}

interface OpenMeteoLocationResponse {
  daily?: OpenMeteoDailyBlock;
}

const CACHE_KEY = "kagawa-weather-v2";
const CACHE_TTL_MS = 30 * 60 * 1000;

let memoryCache: WeatherSnapshot | null = null;
let inflight: Promise<WeatherSnapshot> | null = null;

export function getDayWeatherLocation(dayIndex: number): WeatherLocation {
  const id = DAY_LOCATION_IDS[dayIndex] ?? "takamatsu";
  return WEATHER_LOCATIONS.find((loc) => loc.id === id) ?? WEATHER_LOCATIONS[0];
}

export function describeWmoCode(
  code: number,
  lang: Lang,
): { icon: string; label: string } {
  const pick = (zh: string, ja: string, en: string) =>
    lang === "ja" ? ja : lang === "en" ? en : zh;
  if (code === 0) return { icon: "☀️", label: pick("晴朗", "快晴", "Clear") };
  if (code === 1)
    return { icon: "🌤️", label: pick("大致晴朗", "晴れ", "Mainly clear") };
  if (code === 2)
    return {
      icon: "⛅",
      label: pick("多雲時晴", "晴れ時々曇り", "Partly cloudy"),
    };
  if (code === 3)
    return { icon: "☁️", label: pick("陰天", "曇り", "Overcast") };
  if (code === 45 || code === 48)
    return { icon: "🌫️", label: pick("起霧", "霧", "Fog") };
  if (code >= 51 && code <= 57)
    return { icon: "🌦️", label: pick("毛毛雨", "霧雨", "Drizzle") };
  if (code >= 61 && code <= 65)
    return { icon: "🌧️", label: pick("下雨", "雨", "Rain") };
  if (code === 66 || code === 67)
    return { icon: "🌧️", label: pick("凍雨", "着氷性の雨", "Freezing rain") };
  if (code >= 71 && code <= 77)
    return { icon: "❄️", label: pick("降雪", "雪", "Snow") };
  if (code >= 80 && code <= 82)
    return { icon: "🌦️", label: pick("陣雨", "にわか雨", "Rain showers") };
  if (code === 85 || code === 86)
    return { icon: "🌨️", label: pick("陣雪", "にわか雪", "Snow showers") };
  if (code >= 95)
    return { icon: "⛈️", label: pick("雷雨", "雷雨", "Thunderstorm") };
  return { icon: "🌡️", label: pick("天氣變化", "天気変化", "Mixed") };
}

type WeatherVisualKind =
  "clear" | "partly" | "cloudy" | "fog" | "rain" | "snow" | "storm";

function getWeatherKind(code: number): WeatherVisualKind {
  if (code === 0) return "clear";
  if (code === 1 || code === 2) return "partly";
  if (code === 45 || code === 48) return "fog";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return "rain";
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 95) return "storm";
  return "cloudy";
}

export function renderWeatherIconSvg(code: number, size = 24): string {
  const kind = getWeatherKind(code);
  const cloud =
    '<path d="M7.5 18.5h9.2a3.3 3.3 0 0 0 .4-6.58A4.8 4.8 0 0 0 7.7 10.6a3.5 3.5 0 0 0-.2 7.9Z" fill="var(--w-cloud, #dce5f2)" stroke="var(--w-cloud-stroke, #6b7d99)" stroke-width="1.4" stroke-linejoin="round"/>';
  const sunRays =
    '<circle cx="12" cy="12" r="4.2" fill="#f59e0b"/><g stroke="#f59e0b" stroke-width="1.8" stroke-linecap="round"><path d="M12 3.2v2.1M12 18.7v2.1M3.2 12h2.1M18.7 12h2.1M5.8 5.8l1.5 1.5M16.7 16.7l1.5 1.5M18.2 5.8l-1.5 1.5M7.3 16.7l-1.5 1.5"/></g>';
  let inner: string;
  switch (kind) {
    case "clear":
      inner = sunRays;
      break;
    case "partly":
      inner = `<g transform="translate(-2,-2) scale(0.76)">${sunRays}</g>${cloud}`;
      break;
    case "fog":
      inner = `<g transform="translate(0,-2)">${cloud}</g><g stroke="#8a99ad" stroke-width="1.6" stroke-linecap="round"><path d="M5.5 18.5h13M7 21h10"/></g>`;
      break;
    case "rain":
      inner = `<g transform="translate(0,-2.5)">${cloud}</g><g stroke="#2b7fff" stroke-width="1.7" stroke-linecap="round"><path d="M8.5 18l-1 3M12.5 18l-1 3M16.5 18l-1 3"/></g>`;
      break;
    case "snow":
      inner = `<g transform="translate(0,-2.5)">${cloud}</g><g fill="#38bdf8"><circle cx="8.5" cy="19.5" r="1.3"/><circle cx="12.5" cy="20.5" r="1.3"/><circle cx="16.5" cy="19.5" r="1.3"/></g>`;
      break;
    case "storm":
      inner = `<g transform="translate(0,-2.5)">${cloud}</g><path d="M13 15.2 9.8 19.3h2.7l-1 3.3 3.7-4.5h-2.7l.5-2.9Z" fill="#f59e0b"/>`;
      break;
    default:
      inner = cloud;
      break;
  }
  return `<svg class="weather-svg" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${inner}</svg>`;
}

export interface ChartDayPoint {
  dayNum: number;
  shortDate: string;
  locationName: string;
  forecast?: DailyForecast;
}

export function getTempRangeBounds(points: readonly ChartDayPoint[]): {
  min: number;
  max: number;
} {
  let min = Infinity;
  let max = -Infinity;
  for (const p of points) {
    if (!p.forecast) continue;
    if (p.forecast.tempMin < min) min = p.forecast.tempMin;
    if (p.forecast.tempMax > max) max = p.forecast.tempMax;
  }
  if (!Number.isFinite(min) || !Number.isFinite(max))
    return { min: 0, max: 15 };
  if (min === max) return { min: min - 2, max: max + 2 };
  return { min, max };
}

export function renderOverviewWeatherChartSvg(
  points: readonly ChartDayPoint[],
  labels: { high: string; low: string; rain: string; ariaLabel: string },
): string {
  const valid = points.filter((p) => p.forecast);
  if (!valid.length) return "";

  const W = 760;
  const H = 204;
  const padL = 38;
  const padR = 20;
  const padT = 36;
  const padB = 46;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const { min: rawMin, max: rawMax } = getTempRangeBounds(points);
  const tMin = Math.floor(rawMin - 2);
  const tMax = Math.ceil(rawMax + 2);
  const tSpan = Math.max(4, tMax - tMin);

  const stepX = plotW / Math.max(1, points.length);
  const xAt = (i: number) => padL + stepX * (i + 0.5);
  const yTemp = (t: number) => padT + ((tMax - t) / tSpan) * plotH;

  const midTemp = Math.round((tMin + tMax) / 2);
  const gridTemps = [tMax, midTemp, tMin];
  const gridLines = gridTemps
    .map((t) => {
      const y = yTemp(t).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" class="wchart-grid"/><text x="${padL - 8}" y="${(Number(y) + 4).toFixed(1)}" text-anchor="end" class="wchart-axis">${t}°</text>`;
    })
    .join("");

  const rainBars = points
    .map((p, i) => {
      const prob = p.forecast?.precipProb;
      if (prob == null || prob <= 0) return "";
      const barH = Math.max(3, (prob / 100) * (plotH * 0.45));
      const barW = Math.min(26, stepX * 0.42);
      const x = (xAt(i) - barW / 2).toFixed(1);
      const y = (padT + plotH - barH).toFixed(1);
      return `<rect x="${x}" y="${y}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="3" class="wchart-rain-bar"/>`;
    })
    .join("");

  const highPts: { x: number; y: number; val: number }[] = [];
  const lowPts: { x: number; y: number; val: number }[] = [];
  points.forEach((p, i) => {
    if (!p.forecast) return;
    highPts.push({
      x: xAt(i),
      y: yTemp(p.forecast.tempMax),
      val: p.forecast.tempMax,
    });
    lowPts.push({
      x: xAt(i),
      y: yTemp(p.forecast.tempMin),
      val: p.forecast.tempMin,
    });
  });

  const toPolyline = (pts: { x: number; y: number }[]) =>
    pts.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");

  const areaPath =
    highPts.length >= 2
      ? `<polygon points="${toPolyline(highPts)} ${toPolyline([...lowPts].reverse())}" class="wchart-band"/>`
      : "";
  const highLine =
    highPts.length >= 2
      ? `<polyline points="${toPolyline(highPts)}" class="wchart-line-high"/>`
      : "";
  const lowLine =
    lowPts.length >= 2
      ? `<polyline points="${toPolyline(lowPts)}" class="wchart-line-low"/>`
      : "";

  const dots = highPts
    .map((hp, k) => {
      const lp = lowPts[k];
      return (
        `<circle cx="${hp.x.toFixed(1)}" cy="${hp.y.toFixed(1)}" r="4" class="wchart-dot-high"/>` +
        `<text x="${hp.x.toFixed(1)}" y="${(hp.y - 8).toFixed(1)}" text-anchor="middle" class="wchart-val-high">${hp.val}°</text>` +
        `<circle cx="${lp.x.toFixed(1)}" cy="${lp.y.toFixed(1)}" r="3.6" class="wchart-dot-low"/>` +
        `<text x="${lp.x.toFixed(1)}" y="${(lp.y + 14).toFixed(1)}" text-anchor="middle" class="wchart-val-low">${lp.val}°</text>`
      );
    })
    .join("");

  const xLabels = points
    .map((p, i) => {
      const cx = xAt(i);
      const topIcon = p.forecast
        ? `<g transform="translate(${(cx - 10).toFixed(1)}, 4)">${renderWeatherIconSvg(p.forecast.weatherCode, 20)}</g>`
        : `<text x="${cx.toFixed(1)}" y="18" text-anchor="middle" class="wchart-na">—</text>`;
      const shortDay = p.shortDate.replace(/（.*）|\s*\(.*\)/, "");
      const rainLabel =
        p.forecast?.precipProb != null ? `${p.forecast.precipProb}%` : "";
      return (
        topIcon +
        `<text x="${cx.toFixed(1)}" y="${H - 24}" text-anchor="middle" class="wchart-day">D${p.dayNum}</text>` +
        `<text x="${cx.toFixed(1)}" y="${H - 11}" text-anchor="middle" class="wchart-date">${shortDay}</text>` +
        (rainLabel
          ? `<text x="${cx.toFixed(1)}" y="${(padT + plotH - 4).toFixed(1)}" text-anchor="middle" class="wchart-rain-txt">${rainLabel}</text>`
          : "")
      );
    })
    .join("");

  return `<div class="weather-chart-wrap"><div class="weather-chart-legend"><span><i class="wlegend-high"></i>${labels.high}</span><span><i class="wlegend-low"></i>${labels.low}</span><span><i class="wlegend-rain"></i>${labels.rain}</span></div><svg class="weather-chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${labels.ariaLabel}">${gridLines}${rainBars}${areaPath}${highLine}${lowLine}${dots}${xLabels}</svg></div>`;
}

function readStoredCache(): WeatherSnapshot | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as WeatherSnapshot;
    if (
      typeof parsed?.fetchedAt === "number" &&
      Date.now() - parsed.fetchedAt < CACHE_TTL_MS &&
      parsed.byLocation
    ) {
      return parsed;
    }
  } catch {
    // Ignore storage errors.
  }
  return null;
}

function writeStoredCache(snapshot: WeatherSnapshot) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage errors.
  }
}

export async function fetchTripWeather(
  force = false,
): Promise<WeatherSnapshot> {
  if (!force) {
    if (memoryCache && Date.now() - memoryCache.fetchedAt < CACHE_TTL_MS) {
      return memoryCache;
    }
    const stored = readStoredCache();
    if (stored) {
      memoryCache = stored;
      return stored;
    }
    if (inflight) return inflight;
  }

  const lats = WEATHER_LOCATIONS.map((l) => l.lat).join(",");
  const lons = WEATHER_LOCATIONS.map((l) => l.lon).join(",");
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${lats}&longitude=${lons}` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,precipitation_probability_max,wind_speed_10m_max` +
    `&wind_speed_unit=ms&forecast_days=16&timezone=Asia%2FTokyo`;

  const request = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`Weather API HTTP ${res.status}`);
      const json: unknown = await res.json();
      const list: OpenMeteoLocationResponse[] = Array.isArray(json)
        ? json
        : [json as OpenMeteoLocationResponse];

      const byLocation = {} as Record<
        WeatherLocationId,
        Record<string, DailyForecast>
      >;
      WEATHER_LOCATIONS.forEach((loc, idx) => {
        const map: Record<string, DailyForecast> = {};
        const daily = list[idx]?.daily;
        if (daily?.time) {
          for (let i = 0; i < daily.time.length; i++) {
            const date = daily.time[i];
            const code = daily.weather_code?.[i];
            const tMax = daily.temperature_2m_max?.[i];
            const tMin = daily.temperature_2m_min?.[i];
            if (
              !date ||
              typeof code !== "number" ||
              typeof tMax !== "number" ||
              typeof tMin !== "number"
            ) {
              continue;
            }
            const appMax = daily.apparent_temperature_max?.[i];
            const appMin = daily.apparent_temperature_min?.[i];
            const precip = daily.precipitation_probability_max?.[i];
            const wind = daily.wind_speed_10m_max?.[i];
            map[date] = {
              date,
              locationId: loc.id,
              weatherCode: code,
              tempMin: Math.round(tMin),
              tempMax: Math.round(tMax),
              apparentMin:
                typeof appMin === "number" ? Math.round(appMin) : null,
              apparentMax:
                typeof appMax === "number" ? Math.round(appMax) : null,
              precipProb:
                typeof precip === "number" ? Math.round(precip) : null,
              windMaxMs:
                typeof wind === "number" ? Math.round(wind * 10) / 10 : null,
            };
          }
        }
        byLocation[loc.id] = map;
      });

      const snapshot: WeatherSnapshot = {
        fetchedAt: Date.now(),
        byLocation,
      };
      memoryCache = snapshot;
      writeStoredCache(snapshot);
      return snapshot;
    } finally {
      clearTimeout(timer);
      inflight = null;
    }
  })();

  inflight = request;
  return request;
}
