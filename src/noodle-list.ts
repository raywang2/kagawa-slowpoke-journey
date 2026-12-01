import rankings from "./noodle-rankings.json";

export type NoodleEntry =
  (typeof rankings.udon)[number] | (typeof rankings.ramen)[number];

export const noodleLabels = { udon: "烏龍麵", ramen: "拉麵" };
const sources = {
  udon: "https://udondb.supleks.jp/rank?page=1&state=kagawa",
  ramen: "https://okinawa-ramendb.supleks.jp/rank?state=kagawa",
};
const pageSize = 24;

function link(label: string, href: string) {
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.textContent = label;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  return anchor;
}

function createNoodleCard(
  entry: NoodleEntry,
  onLocate: (entry: NoodleEntry) => void,
) {
  const card = document.createElement("article");
  card.className = "noodle-card";
  if (entry.photo) {
    const image = document.createElement("img");
    image.src = `${import.meta.env.BASE_URL}noodles/${entry.photo}`;
    image.alt = `${entry.name}的店家相關照片`;
    image.loading = "lazy";
    image.width = 420;
    image.height = 268;
    card.append(image);
  }
  const content = document.createElement("div");
  content.className = "noodle-content";
  const rank = document.createElement("p");
  rank.className = "noodle-rank";
  rank.textContent = `第 ${entry.rank} 名 · ${entry.score} 分 · ${entry.region}`;
  const heading = document.createElement("h3");
  heading.textContent = entry.name;
  const recommendation = document.createElement("p");
  recommendation.className = "noodle-dish";
  recommendation.append(
    "推薦品項 ",
    link(entry.dish, entry.dishUrl),
    `（${entry.dishBasis}）`,
  );
  const address = document.createElement("p");
  address.textContent = entry.address;
  const hours = document.createElement("p");
  hours.textContent = `營業 ${entry.hours}｜定休 ${entry.closed}`;
  content.append(rank, heading, recommendation, address, hours);
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = "分類與備註";
  const tags = document.createElement("p");
  tags.textContent = `分類 ${entry.tags}`;
  details.append(summary, tags);
  if (entry.note) {
    const note = document.createElement("p");
    note.textContent = entry.note;
    details.append(note);
  }
  content.append(details);
  const actions = document.createElement("div");
  actions.className = "links";
  const locate = document.createElement("button");
  locate.type = "button";
  locate.className = "mini";
  locate.textContent = "在地圖查看";
  locate.addEventListener("click", () => onLocate(entry));
  const navigation = link("導航 ↗", entry.maps);
  navigation.className = "mini";
  const source = link("榜單店頁 ↗", entry.source);
  source.className = "mini";
  actions.append(locate, navigation, source);
  if (entry.photoSource) {
    const credit = link("照片來源 ↗", entry.photoSource);
    credit.className = "mini";
    actions.append(credit);
  }
  content.append(actions);
  card.append(content);
  return card;
}

export function installNoodleList(onLocate: (entry: NoodleEntry) => void) {
  const type = document.querySelector<HTMLSelectElement>("#noodleType")!;
  const region = document.querySelector<HTMLSelectElement>("#noodleRegion")!;
  const search = document.querySelector<HTMLInputElement>("#noodleSearch")!;
  const list = document.getElementById("noodleList")!;
  const summary = document.getElementById("noodleResults")!;
  const more = document.querySelector<HTMLButtonElement>("#noodleMore")!;
  const source = document.querySelector<HTMLAnchorElement>("#noodleSource")!;
  const category = () => (type.value === "ramen" ? "ramen" : "udon");
  let matching: NoodleEntry[] = [];

  function appendPage() {
    const from = list.childElementCount;
    for (const entry of matching.slice(from, from + pageSize))
      list.append(createNoodleCard(entry, onLocate));
    const shown = list.childElementCount;
    more.hidden = shown === matching.length;
    summary.textContent = matching.length
      ? `共 ${matching.length} 筆，顯示 ${shown} 筆`
      : "找不到符合條件的店家。";
  }

  function applyFilters() {
    const query = search.value.trim().normalize("NFKC").toLowerCase();
    matching = rankings[category()].filter(
      (entry) =>
        (!region.value || region.value === entry.region) &&
        `${entry.name} ${entry.address} ${entry.dish}`
          .normalize("NFKC")
          .toLowerCase()
          .includes(query),
    );
    list.replaceChildren();
    appendPage();
  }

  function selectCategory() {
    const kind = category();
    const previous = region.value;
    const regions = [
      ...new Set(rankings[kind].map((entry) => entry.region)),
    ].sort((left, right) => left.localeCompare(right, "ja"));
    region.replaceChildren(
      new Option("全部地區", ""),
      ...regions.map((name) => new Option(name, name)),
    );
    if (regions.includes(previous)) region.value = previous;
    source.href = sources[kind];
    applyFilters();
  }

  type.addEventListener("change", selectCategory);
  region.addEventListener("change", applyFilters);
  search.addEventListener("input", applyFilters);
  more.addEventListener("click", appendPage);
  selectCategory();
}
