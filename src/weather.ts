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
  precipitation_probability_max?: (number | null)[];
  wind_speed_10m_max?: (number | null)[];
}

interface OpenMeteoLocationResponse {
  daily?: OpenMeteoDailyBlock;
}

const CACHE_KEY = "kagawa-weather-v1";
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
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max` +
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
            const precip = daily.precipitation_probability_max?.[i];
            const wind = daily.wind_speed_10m_max?.[i];
            map[date] = {
              date,
              locationId: loc.id,
              weatherCode: code,
              tempMin: Math.round(tMin),
              tempMax: Math.round(tMax),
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
