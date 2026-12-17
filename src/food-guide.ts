import guide from "./food-guide.json";
import { getTripDate } from "./data";
import type { Lang } from "./i18n/types";

export const intro = {
  zh: {
    title: "香川跨年 10 天｜順路美食與小吃",
    picks:
      "如果只挑四樣，推薦白味噌紅豆年糕湯、三本松的釜揚烏龍、小豆島手延素麵和丸龜骨付鳥。",
    note: "時間為日本時間（JST），價格為日圓。年末年初營業時間可能調整，出發前請再確認店家公告。",
  },
  ja: {
    title: "香川で年越し｜10日間のご当地グルメ",
    picks:
      "四つ選ぶなら、白味噌のあん餅雑煮、三本松の釜揚げうどん、小豆島の手延べそうめん、丸亀の骨付鳥。",
    note: "時刻は日本時間（JST）、価格は円。年末年始の営業は出発前に各店のお知らせをご確認ください。",
  },
  en: {
    title: "10 days of local food in Kagawa",
    picks:
      "Four to try this New Year trip are white miso soup with red bean mochi, Sanbonmatsu kama-age udon, hand-stretched Shodoshima somen and Marugame bone-in chicken.",
    note: "All times are JST and prices are in yen. Check holiday hours with each shop before visiting.",
  },
};

function link(url: string, label: string) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
}

export function meals(group: (typeof guide.days)[number], lang: Lang) {
  const rows = group.items.map(({ name, url, text, ref }) => {
    const title = url ? link(url, name[lang]) : name[lang];
    // Brackets mark the linked phrase in each translation.
    const body = ref
      ? text[lang].replace(/\[([^\]]+)\]/, (_, label) => link(ref, label))
      : text[lang];
    return `<li><strong>${title}</strong>${body}</li>`;
  });
  return `<ul class="food-list">${rows.join("")}</ul>`;
}

export function extraFood(lang: Lang) {
  return `<h3>${guide.extra.area[lang]}</h3>${meals(guide.extra, lang)}`;
}

export function dailyFood(index: number, lang: Lang, label: string) {
  const group = guide.days[index];
  if (!group) return "";
  return `<details class="daily-food"><summary>${label} · ${group.area[lang]}</summary>${meals(group, lang)}</details>`;
}

export function renderFoodGuide(
  container: HTMLElement,
  lang: Lang,
  formatDate: (date: Date) => string,
) {
  const { title, picks, note } = intro[lang];
  const cards = guide.days.map((group, index) => {
    const date = getTripDate(index);
    return `<article class="card pad">
      <time datetime="${date.toISOString().slice(0, 10)}">D${index + 1} · ${formatDate(date)}</time>
      <h3>${group.area[lang]}</h3>${meals(group, lang)}
    </article>`;
  });
  container.innerHTML = `<header class="card pad"><h2 id="foodHeading">${title}</h2>
    <strong>${picks}</strong><p>${note}</p></header>
    <div class="food-grid">${cards.join("")}</div>
    <article class="card pad">${extraFood(lang)}</article>`;
}
