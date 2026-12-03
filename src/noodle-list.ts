import { G } from "./data";
import { noodleShops, type NoodleShop } from "./noodle-shops";

const sources = {
  udon: "https://udondb.supleks.jp/rank?page=1&state=kagawa",
  ramen: "https://okinawa-ramendb.supleks.jp/rank?state=kagawa",
};
const sortedShops = [...noodleShops].sort(
  (left, right) =>
    left.region.localeCompare(right.region, "ja") ||
    left.name.localeCompare(right.name, "ja"),
);

function link(label: string, href: string) {
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.textContent = label;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  return anchor;
}

function createNoodleCard(
  entry: NoodleShop,
  onLocate: (entry: NoodleShop) => void,
) {
  const card = document.createElement("article");
  card.className = "noodle-card";
  const content = document.createElement("div");
  content.className = "noodle-content";
  const region = document.createElement("p");
  region.className = "noodle-region";
  region.textContent = entry.region;
  const heading = document.createElement("h3");
  heading.textContent = entry.name;
  const address = document.createElement("p");
  address.className = "noodle-address";
  address.textContent = entry.address;
  const locate = document.createElement("button");
  locate.type = "button";
  locate.className = "noodle-locate";
  locate.textContent = "在地圖定位 📍";
  locate.addEventListener("click", () => onLocate(entry));
  const quickActions = document.createElement("div");
  quickActions.className = "noodle-card-actions";
  quickActions.append(address, locate);
  content.append(region, heading, quickActions);
  const details = document.createElement("details");
  details.className = "noodle-details";
  const summary = document.createElement("summary");
  summary.textContent = "營業資訊與導航";
  const info = document.createElement("div");
  info.className = "noodle-info";
  const hours = document.createElement("p");
  hours.textContent = entry.hours
    ? `營業時間 ${entry.hours}`
    : "營業時間請查看店家資料。";
  info.append(hours);
  if (entry.closed) {
    const closed = document.createElement("p");
    closed.textContent = `公休 ${entry.closed}`;
    info.append(closed);
  }
  const actions = document.createElement("div");
  actions.className = "noodle-info-links";
  actions.append(
    link("Google Maps ↗", G(entry.coordinates.join(","))),
    link("店家資料 ↗", entry.source),
  );
  info.append(actions);
  details.append(summary, info);
  card.append(content, details);
  return card;
}

export function installNoodleList(onLocate: (entry: NoodleShop) => void) {
  const type = document.querySelector<HTMLFieldSetElement>("#noodleType")!;
  const region = document.querySelector<HTMLSelectElement>("#noodleRegion")!;
  const search = document.querySelector<HTMLInputElement>("#noodleSearch")!;
  const list = document.getElementById("noodleList")!;
  const summary = document.getElementById("noodleResults")!;
  const source = document.querySelector<HTMLAnchorElement>("#noodleSource")!;
  const category = () =>
    type.querySelector<HTMLInputElement>("input:checked")?.value === "ramen"
      ? "ramen"
      : "udon";
  function applyFilters() {
    const query = search.value.trim().normalize("NFKC").toLowerCase();
    const kind = category();
    const matching = sortedShops.filter(
      (entry) =>
        entry.kind === kind &&
        (!region.value || region.value === entry.region) &&
        `${entry.name} ${entry.address}`
          .normalize("NFKC")
          .toLowerCase()
          .includes(query),
    );
    list.replaceChildren(
      ...matching.map((entry) => createNoodleCard(entry, onLocate)),
    );
    summary.textContent = matching.length
      ? `${matching.length} 家店`
      : "找不到符合條件的店家。";
  }

  function selectCategory() {
    const kind = category();
    const previous = region.value;
    const regions = [
      ...new Set(
        sortedShops
          .filter((entry) => entry.kind === kind)
          .map((entry) => entry.region),
      ),
    ];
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
  selectCategory();
}
