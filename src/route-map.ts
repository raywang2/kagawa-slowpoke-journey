import L from "leaflet";
import { MarkerClusterGroup } from "leaflet.markercluster";
import { installFullscreen } from "./fullscreen";
import { mascotShops, mascotShopList } from "./mascot-shops";
import helloCycling from "./hello-cycling-stations.json";
import { noodleLabels, noodleShops } from "./noodle-shops";
import "leaflet/dist/leaflet.css";
import {
  shodoshimaNorthAndEastKm,
  shodoshimaSouthAndWestKm,
} from "./shodoshima-route";
import {
  days,
  lids,
  imgBase,
  pokemonCenter,
  savedAttractions,
  slowpokePost,
  shodoshimaGpx,
  G,
  getStopAttractionName,
  type LidId,
  type ItineraryPlace,
  type PlaceBadge,
  type Stop,
} from "./data";

const colors = [
  "#a63359",
  "#245b99",
  "#8b4d16",
  "#317351",
  "#7548a3",
  "#a23b29",
  "#0b747a",
  "#614cab",
  "#555564",
];

// Derive the order from the itinerary so the map and timeline stay in sync.
const routes = days.map((day, index) => ({
  day,
  number: index + 1,
  color: colors[index] ?? "#244b83",
  ids: day.stops.flatMap((stop) => (stop.lid ? [stop.lid] : [])),
}));
const numbered = routes.flatMap((route) =>
  route.ids.map((id, index) => ({ id, route, order: index + 1 })),
);
const transport = [
  "機場巴士（栗林公園前） → 市區步行",
  "JR 高德線 → 琴電志度線／長尾線 → 琴電琴平線（佛生山溫泉）",
  "高松港 ↔ 宮浦港一般渡輪（來回 ¥1,360） → 16:10 高松至土庄渡輪",
  `HELLO CYCLING 從土庄港經北岸與東岸到坂手（主線約 ${shodoshimaNorthAndEastKm} 公里）`,
  `HELLO CYCLING 經南岸與西岸回土庄（約 ${shodoshimaSouthAndWestKm} 公里） → 午餐後渡輪回高松 → JR 琴平`,
  "JR 琴平 → JR 詫間 → 社區巴士 → 粟島渡輪 → JR 觀音寺 → JR 琴平",
  "JR 琴平 → JR 善通寺 → JR 多度津 → JR 丸龜 → JR 琴平",
  "琴平往返滿濃計程車 → 琴電琴平線（綾川） → 金刀比羅宮（日間）",
  "JR 琴平 → JR 宇多津（四國水族館） → JR 坂出 → 金刀比羅宮跨年",
  "JR 琴平站前 → 琴空巴士（09:45–10:36） → 高松機場",
];

function coordinates(id: LidId): L.LatLngTuple {
  const [lat, lng] = lids[id].c.split(",").map(Number);
  if (!Number.isFinite(lat) || !Number.isFinite(lng))
    throw new Error(`Invalid coordinates: ${id}`);
  return [lat, lng];
}

const noodleRadiusKm = 2;
function formatNoodleDistance(meters: number) {
  return meters < 100
    ? `${Math.round(meters)} 公尺`
    : `${(meters / 1000).toFixed(1)} 公里`;
}
const routeAttractions = routes.flatMap(({ day, number }) =>
  day.stops.flatMap((stop, index) => {
    const lid = stop.lid ? lids[stop.lid] : undefined;
    const name = getStopAttractionName(stop) ?? lid?.n;
    const point =
      stop.place?.coordinates ?? (stop.lid && coordinates(stop.lid));
    return name && point
      ? [{ id: `D${number}-${index}`, day: number, stop, name, point }]
      : [];
  }),
);
const savedAttractionPoints = savedAttractions.map((place, index) => ({
  id: `saved-${index}`,
  day: null,
  stop: null,
  place,
  name: place.name,
  point: place.coordinates,
}));
const allAttractions = [...routeAttractions, ...savedAttractionPoints];

function requiredElement<T extends HTMLElement>(
  id: string,
  type: { new (): T },
): T {
  const element = document.getElementById(id);
  if (!(element instanceof type)) throw new Error(`Missing map element: ${id}`);
  return element;
}

export function createRouteMap(
  onSelectDay: (day: number | "all") => void,
  scrollToRouteMap: () => void,
) {
  const card = requiredElement("routeMapCard", HTMLElement);
  const container = requiredElement("routeMap", HTMLElement);
  const list = requiredElement("mapStops", HTMLElement);
  const title = requiredElement("mapTitle", HTMLElement);
  const summary = requiredElement("mapSummary", HTMLElement);
  const status = requiredElement("mapStatus", HTMLElement);
  const locateButton = requiredElement("mapLocate", HTMLButtonElement);
  const fitButton = requiredElement("mapFit", HTMLElement);
  const retryButton = requiredElement("mapRetry", HTMLElement);
  const centerButton = requiredElement("mapCenterFocus", HTMLButtonElement);
  const shopHint = requiredElement("mapShopHint", HTMLElement);
  const shopToggle = requiredElement("mapShopLayer", HTMLInputElement);
  const shopList = requiredElement("mapShopList", HTMLDetailsElement);
  const shopStops = requiredElement("mapShopStops", HTMLUListElement);
  const bikeToggle = requiredElement("mapBikeLayer", HTMLInputElement);
  const bikeHint = requiredElement("mapBikeHint", HTMLElement);
  const noodleToggle = requiredElement("mapNoodleLayer", HTMLInputElement);
  const noodleFilters = requiredElement("mapNoodleFilters", HTMLElement);
  const noodleAttraction = requiredElement(
    "mapNoodleAttraction",
    HTMLSelectElement,
  );
  const noodleResults = requiredElement("mapNoodleResults", HTMLElement);
  const noodleMatches = requiredElement("mapNoodleMatches", HTMLDetailsElement);
  const noodleStops = requiredElement("mapNoodleStops", HTMLUListElement);

  const map = L.map(container, {
    scrollWheelZoom: true,
    zoomControl: false,
  }).setView(pokemonCenter.coordinates, 10);
  const touchPrimary = matchMedia("(pointer: coarse)");
  function syncDragging() {
    if (touchPrimary.matches && !card.classList.contains("is-fullscreen")) {
      map.dragging.disable();
    } else {
      map.dragging.enable();
    }
  }
  syncDragging();
  touchPrimary.addEventListener("change", syncDragging);
  L.control
    .zoom({
      position: "bottomright",
      zoomInTitle: "放大地圖",
      zoomOutTitle: "縮小地圖",
    })
    .addTo(map);
  const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    maxZoom: 19,
  }).addTo(map);
  tiles.on("tileerror", () => {
    status.hidden = false;
  });
  retryButton.addEventListener("click", () => {
    status.hidden = true;
    tiles.redraw();
  });
  // Keep the overlay markers below itinerary markers and manhole pins.
  map.createPane("shopMarkers").style.zIndex = "590";
  map.createPane("mascotShopMarkers").style.zIndex = "585";
  map.createPane("bikeMarkers").style.zIndex = "580";
  map.createPane("noodleMarkers").style.zIndex = "575";
  const markers = L.layerGroup().addTo(map);
  const userLocationLayer = L.layerGroup().addTo(map);
  const markerById = new Map<LidId, L.Marker>();
  const markerByPlace = new Map<ItineraryPlace, L.Marker>();
  const lines = L.layerGroup().addTo(map);
  let selected: number | null = null;
  let completed = new Set<LidId>();
  let visiblePoints: L.LatLngTuple[] = [];
  let centerMarker: L.Marker | undefined;
  let highlightedMarker: L.Marker | undefined;

  function setHighlight(
    target: { lid?: LidId; place?: ItineraryPlace } | null,
  ) {
    if (highlightedMarker) {
      highlightedMarker.getElement()?.classList.remove("is-highlighted");
      highlightedMarker.setZIndexOffset(0);
      highlightedMarker = undefined;
    }
    if (!target) return;
    const marker = target.lid
      ? markerById.get(target.lid)
      : target.place === pokemonCenter
        ? centerMarker
        : target.place
          ? markerByPlace.get(target.place)
          : undefined;
    if (!marker) return;
    highlightedMarker = marker;
    marker.setZIndexOffset(1000);
    marker.getElement()?.classList.add("is-highlighted");
  }

  function addPokemonCenter() {
    const icon = L.divIcon({
      className: "pokemon-center-marker",
      html: '<span class="center-pin"><svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="#fff" stroke="#252433" stroke-width="2"/><path d="M3 16a13 13 0 0 1 26 0Z" fill="#d84454" stroke="#252433" stroke-width="2"/><path d="M3 16h26" stroke="#252433" stroke-width="2"/><circle cx="16" cy="16" r="5" fill="#fff" stroke="#252433" stroke-width="2"/></svg></span>',
      iconSize: [44, 44],
      iconAnchor: [22, 22],
      popupAnchor: [0, -24],
    });
    centerMarker = L.marker(pokemonCenter.coordinates, {
      icon,
      title: pokemonCenter.name,
      pane: "shopMarkers",
    }).addTo(markers);
    const popup = document.createElement("div");
    popup.className = "map-popup center-popup";
    if (pokemonCenter.photo) {
      const photo = document.createElement("img");
      photo.className = "map-popup-place-photo";
      photo.src = pokemonCenter.photo;
      photo.alt = pokemonCenter.name;
      photo.loading = "lazy";
      popup.append(photo);
    }
    const heading = document.createElement("strong");
    heading.textContent = pokemonCenter.name;
    const address = document.createElement("p");
    address.textContent = `${pokemonCenter.englishName}｜${pokemonCenter.address}`;
    const hours = document.createElement("p");
    hours.textContent = `營業時間 ${pokemonCenter.hours}；異動以官方公告為準。`;
    const official = document.createElement("a");
    official.href = pokemonCenter.website;
    official.textContent = "官方店舖資訊 ↗";
    const navigation = document.createElement("a");
    navigation.href = G(pokemonCenter.coordinates.join(","));
    navigation.textContent = "在 Google Maps 開啟位置 ↗";
    for (const link of [official, navigation]) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    popup.append(heading, address, hours, official, navigation);
    return centerMarker.bindPopup(popup);
  }

  function fit() {
    if (!visiblePoints.length) return;
    const nearby = noodleToggle.checked
      ? selectedNoodleAttraction()
      : undefined;
    const bounds = L.latLngBounds(nearby ? [nearby.point] : visiblePoints);
    if (selected === null && !nearby) {
      if (bikeToggle.checked) bounds.extend(bikeLayer.getBounds());
      if (shopToggle.checked) bounds.extend(shopLayer.getBounds());
    }
    if (noodleToggle.checked) bounds.extend(noodleLayer.getBounds());
    map.fitBounds(bounds, {
      padding: [36, 36],
      maxZoom: 14,
      animate: false,
    });
  }

  function externalLink(text: string, url: string) {
    const link = document.createElement("a");
    link.textContent = text;
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  const bikeIcon = L.divIcon({
    className: "bike-station-marker",
    html: `<span class="map-stop-number" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="5.5" cy="16.5" r="3.25"/>
        <circle cx="18.5" cy="16.5" r="3.25"/>
        <path d="M5.5 16.5 9 10.5h7.4l-5.15 6H5.5m5.75 0-3-8m-1.75 0H10m8.5 8L15 6.5h3"/>
      </svg>
    </span>`,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    popupAnchor: [0, -23],
  });
  function createClusterLayer(pane: string, className: string, label: string) {
    // The package declares its base class for Leaflet 2 and supports Leaflet 1.9 at runtime.
    return new MarkerClusterGroup({
      clusterPane: pane,
      maxClusterRadius: 44,
      animate: false,
      showCoverageOnHover: false,
      clusterLabel: (cluster) => `${cluster.getChildCount()} 個${label}`,
      iconCreateFunction: (cluster) =>
        L.divIcon({
          className,
          html: `<span class="map-stop-number" aria-hidden="true">${cluster.getChildCount()}</span>`,
          iconSize: [44, 44],
          iconAnchor: [22, 22],
        }),
    }) as MarkerClusterGroup & L.FeatureGroup;
  }
  const bikeLayer = createClusterLayer(
    "bikeMarkers",
    "bike-cluster-marker",
    "單車站點",
  );
  const stations = Object.entries(helloCycling.municipalities).flatMap(
    ([municipality, ports]) =>
      ports.map((port) => {
        const marker = L.marker([port.latitude, port.longitude], {
          icon: bikeIcon,
          pane: "bikeMarkers",
          title: `HELLO CYCLING｜${port.name}`,
        });
        marker.on("add", () =>
          marker
            .getElement()
            ?.setAttribute("aria-label", marker.options.title ?? port.name),
        );
        const popup = document.createElement("div");
        popup.className = "map-popup";
        const name = document.createElement("strong");
        name.textContent = port.name;
        const address = document.createElement("p");
        address.textContent = port.address;
        popup.append(
          name,
          address,
          externalLink(
            "HELLO CYCLING 官方站點 ↗",
            helloCycling.source + encodeURIComponent(municipality),
          ),
          externalLink(
            "在 Google Maps 開啟位置 ↗",
            G(`${port.latitude},${port.longitude}`),
          ),
        );
        return marker.bindPopup(popup);
      }),
  );
  bikeLayer.addLayers(stations);
  bikeHint.append(
    `單車圖示表示租借站，數字表示附近站點數。共 ${stations.length} 站（${helloCycling.checkedOn} 核對），即時車輛、電量與還車空位請查 App。 `,
    externalLink("HELLO CYCLING 香川站點 ↗", helloCycling.source),
  );
  function connectOverlay(
    toggle: HTMLInputElement,
    layer: L.Layer,
    storageKey: string,
    ...details: HTMLElement[]
  ) {
    function update() {
      if (toggle.checked) layer.addTo(map);
      else layer.remove();
      for (const element of details) element.hidden = !toggle.checked;
    }
    function handleChange() {
      localStorage.setItem(storageKey, String(toggle.checked));
      update();
      if (selected === null && toggle.checked) fit();
    }
    const saved = localStorage.getItem(storageKey);
    toggle.checked = saved === null ? toggle.defaultChecked : saved === "true";
    toggle.addEventListener("change", handleChange);
    update();
    return () => toggle.removeEventListener("change", handleChange);
  }

  function addPlaceToList(
    marker: L.Marker,
    name: string,
    detail: string,
    badge: PlaceBadge,
    target = list,
    openPopup: () => void = () => marker.openPopup(),
  ) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-stop";
    button.innerHTML =
      '<span class="map-stop-number" aria-hidden="true"></span><span><b></b><small></small></span><span aria-hidden="true">📍</span>';
    const icon = button.querySelector(".map-stop-number")!;
    icon.classList.add(badge.className);
    icon.textContent = badge.label;
    button.querySelector("b")!.textContent = name;
    button.querySelector("small")!.textContent = detail;
    button.addEventListener("click", () => {
      map.setView(marker.getLatLng(), 17, { animate: false });
      openPopup();
      container.focus({ preventScroll: true });
      scrollToRouteMap();
    });
    item.append(button);
    target.append(item);
  }

  function addItineraryPlace(place: ItineraryPlace) {
    const { badge } = place;
    visiblePoints.push(place.coordinates);
    if (place === pokemonCenter) return addPokemonCenter();
    const marker = L.marker(place.coordinates, {
      title: place.name,
      pane: "shopMarkers",
      riseOnHover: true,
      icon: L.divIcon({
        className: "itinerary-place-marker",
        html: `<span class="map-stop-number ${badge.className}" aria-hidden="true">${badge.label}</span>`,
        iconSize: [44, 44],
        iconAnchor: [22, 22],
        popupAnchor: [0, -23],
      }),
    }).addTo(markers);
    marker.getElement()?.setAttribute("aria-label", place.name);
    const popup = document.createElement("div");
    popup.className = "map-popup";
    if (place.photo) {
      const photo = document.createElement("img");
      photo.className = "map-popup-place-photo";
      photo.src = place.photo;
      photo.alt = place.name;
      photo.loading = "lazy";
      popup.append(photo);
    }
    const heading = document.createElement("strong");
    heading.textContent = place.name;
    const address = document.createElement("p");
    address.textContent = `${place.location}｜${place.address}`;
    const note = document.createElement("p");
    note.textContent = place.description;
    popup.append(heading, address, note);
    if (place.ticket?.[1] !== place.website)
      popup.append(externalLink("官方資訊 ↗", place.website));
    if (place.ticket) {
      const [label, url] = place.ticket;
      popup.append(externalLink(`${label} ↗`, url));
    }
    popup.append(
      externalLink(
        "在 Google Maps 開啟位置 ↗",
        place.mapUrl ?? G(place.coordinates.join(",")),
      ),
    );
    return marker.bindPopup(popup);
  }

  const shopLayer = createClusterLayer(
    "mascotShopMarkers",
    "mascot-shop-cluster",
    "娃娃販售點",
  );
  function populateShopLayer() {
    shopHint.append(
      `購物袋圖示為娃娃販售點，綠色數字表示附近店家數。共 ${mascotShops.length} 個地點。庫存及年末年初營業時間請向各店確認。 `,
      externalLink("三英貿易販售名單（2026/8/28）↗", mascotShopList),
    );
    const icon = L.divIcon({
      className: "mascot-shop-marker",
      html: `<span class="map-stop-number mascot-shop-badge" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5.5 8.5h13l1.25 12H4.25l1.25-12Z M9 11V6a3 3 0 0 1 6 0v5"/>
        </svg>
      </span>`,
      iconSize: [44, 44],
      iconAnchor: [22, 22],
      popupAnchor: [0, -23],
    });

    for (const shop of mascotShops) {
      const marker = L.marker(shop.coordinates, {
        icon,
        title: shop.name,
        pane: "mascotShopMarkers",
        riseOnHover: true,
      });
      marker.on("add", () =>
        marker.getElement()?.setAttribute("aria-label", shop.name),
      );
      const popup = document.createElement("div");
      popup.className = "map-popup";
      const heading = document.createElement("strong");
      heading.textContent = shop.name;
      const address = document.createElement("p");
      address.textContent = shop.address;
      popup.append(heading, address);
      if (shop.note) {
        const note = document.createElement("p");
        note.textContent = shop.note;
        popup.append(note);
      }
      if (shop.website)
        popup.append(externalLink("店舖與交通資訊 ↗", shop.website));
      popup.append(
        externalLink(
          "在 Google Maps 開啟位置 ↗",
          G(shop.coordinates.join(",")),
        ),
      );
      shopLayer.addLayer(marker.bindPopup(popup));
      addPlaceToList(
        marker,
        shop.name,
        shop.area,
        { label: "買", className: "mascot-shop-badge" },
        shopStops,
        () => shopLayer.zoomToShowLayer(marker, () => marker.openPopup()),
      );
    }
  }
  populateShopLayer();
  const noodleLayer = createClusterLayer(
    "noodleMarkers",
    "noodle-cluster-marker",
    "麵店",
  );
  const noodleMarkers = noodleShops.map((shop) => {
    const marker = L.marker(shop.coordinates, {
      title: `${noodleLabels[shop.kind]}｜${shop.name}`,
      icon: L.divIcon({
        className: `noodle-shop-marker noodle-${shop.kind}-marker`,
        html: `<span class="map-stop-number" aria-hidden="true">${shop.kind === "udon" ? "烏" : "拉"}</span>`,
        iconSize: [44, 44],
        iconAnchor: [22, 22],
        popupAnchor: [0, -23],
      }),
      pane: "noodleMarkers",
    });
    marker.on("add", () =>
      marker.getElement()?.setAttribute("aria-label", marker.options.title!),
    );
    const popup = document.createElement("div");
    popup.className = "map-popup";
    const name = document.createElement("strong");
    name.textContent = shop.name;
    const address = document.createElement("p");
    address.textContent = `${noodleLabels[shop.kind]}｜${shop.address}`;
    const distance = document.createElement("p");
    distance.className = "map-popup-position";
    const hours = document.createElement("p");
    hours.textContent = shop.hours
      ? `營業時間 ${shop.hours}`
      : "營業時間請查看店家資料。";
    popup.append(name, address, distance, hours);
    if (shop.closed) {
      const closed = document.createElement("p");
      closed.textContent = `公休 ${shop.closed}`;
      popup.append(closed);
    }
    popup.append(
      externalLink("店家資料 ↗", shop.source),
      externalLink("在 Google Maps 開啟位置 ↗", G(shop.coordinates.join(","))),
    );
    return { shop, marker: marker.bindPopup(popup), distance };
  });
  let noodleAttractions = allAttractions;
  let locatedNoodle: string | undefined;
  function selectedNoodleAttraction() {
    return noodleAttractions.find(
      (point) => point.id === noodleAttraction.value,
    );
  }

  function updateNearbyNoodles() {
    const active = selectedNoodleAttraction();
    const points = active ? [active] : noodleAttractions;
    const matches: { shop: (typeof noodleShops)[number]; meters: number }[] =
      [];
    let showingLocated = false;
    for (const { shop, marker, distance } of noodleMarkers) {
      const position = marker.getLatLng();
      let nearest: (typeof points)[number] | undefined;
      let meters = Infinity;
      for (const point of points) {
        const separation = position.distanceTo(point.point);
        if (separation >= meters) continue;
        meters = separation;
        nearest = point;
      }
      const nearby = meters <= noodleRadiusKm * 1000;
      const located = shop.id === locatedNoodle;
      if (nearby) matches.push({ shop, meters });
      else if (located) showingLocated = true;
      if (nearby || located) {
        distance.hidden = !nearest;
        if (nearest) {
          distance.textContent = `距${nearest.name} ${formatNoodleDistance(meters)}（直線）`;
        }
        if (!noodleLayer.hasLayer(marker)) noodleLayer.addLayer(marker);
      } else if (noodleLayer.hasLayer(marker)) {
        noodleLayer.removeLayer(marker);
      }
    }
    matches.sort((a, b) => a.meters - b.meters);
    noodleStops.replaceChildren(
      ...matches.map(({ shop, meters }) => {
        const item = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("aria-controls", "routeMap");
        const name = document.createElement("span");
        name.textContent = shop.name;
        const info = document.createElement("small");
        info.className = "overview-location";
        info.textContent = `${noodleLabels[shop.kind]}・${formatNoodleDistance(meters)}`;
        name.append(info);
        button.append(name);
        button.addEventListener("click", () => {
          focusNoodle(shop.id);
          scrollToRouteMap();
        });
        item.append(button);
        return item;
      }),
    );
    if (!matches.length) {
      const empty = document.createElement("li");
      empty.textContent = "暫無符合距離的店家。";
      noodleStops.append(empty);
    }
    const results = matches.length
      ? `${matches.length} 家麵店`
      : "暫無收錄麵店";
    const extra = showingLocated ? "。另顯示手動定位的店家" : "";
    noodleResults.textContent = `直線 ${noodleRadiusKm} 公里內${results}${extra}｜烏＝烏龍麵、拉＝拉麵`;
  }

  function setNoodleAttractions(day: number | null) {
    noodleAttractions =
      day === null
        ? allAttractions
        : routeAttractions.filter((point) => point.day === day);
    noodleAttraction.replaceChildren(
      new Option(day === null ? "全行程景點" : "當日景點", ""),
      ...noodleAttractions.map(
        (point) =>
          new Option(
            day === null
              ? `${point.day === null ? "備選" : `D${point.day}`}｜${point.name}`
              : point.name,
            point.id,
          ),
      ),
    );
    locatedNoodle = undefined;
    updateNearbyNoodles();
  }
  setNoodleAttractions(selected);

  function changeNearbyAttraction() {
    const point = selectedNoodleAttraction();
    if (point && point.day !== null && selected === null) {
      onSelectDay(point.day);
      noodleAttraction.value = point.id;
    }
    locatedNoodle = undefined;
    updateNearbyNoodles();
    fit();
  }
  function refitNoodleOverlay() {
    if (selected !== null && noodleToggle.checked) fit();
  }
  noodleAttraction.addEventListener("change", changeNearbyAttraction);
  const cleanupNoodleOverlay = connectOverlay(
    noodleToggle,
    noodleLayer,
    "kagawa-noodle-layer",
    noodleFilters,
    noodleMatches,
  );
  noodleToggle.addEventListener("change", refitNoodleOverlay);
  const cleanupBikeOverlay = connectOverlay(
    bikeToggle,
    bikeLayer,
    "kagawa-bike-layer",
    bikeHint,
  );
  const cleanupShopOverlay = connectOverlay(
    shopToggle,
    shopLayer,
    "kagawa-shop-layer",
    shopHint,
    shopList,
  );

  function render(refit = true) {
    markers.clearLayers();
    centerMarker = undefined;
    highlightedMarker = undefined;
    markerById.clear();
    markerByPlace.clear();
    lines.clearLayers();
    list.replaceChildren();
    const route = selected === null ? undefined : routes[selected - 1];
    const returnDay = selected === days.length;
    const cyclingTrack = route?.day.cyclingTrack;
    const visible =
      selected === null
        ? numbered
        : numbered.filter((point) => point.route.number === selected);
    const visibleById = new Map(visible.map((point) => [point.id, point]));
    visiblePoints = visible.map((point) => coordinates(point.id));
    if (cyclingTrack) visiblePoints.push(...cyclingTrack);
    if (selected === null) {
      addItineraryPlace(pokemonCenter);
      addItineraryPlace(slowpokePost);
      for (const place of savedAttractions) {
        markerByPlace.set(place, addItineraryPlace(place));
      }
    }

    title.textContent = route
      ? `D${route.number}｜${route.day.t}`
      : "18 面井蓋，一張地圖看懂";
    summary.textContent = route
      ? transport[route.number - 1]
      : "以高松為住宿基地，沿鐵路向東西延伸，再分日搭船前往三座離島。點選每日卡片，查看當天行程。";

    if (cyclingTrack && route) {
      L.polyline(cyclingTrack, {
        color: route.color,
        weight: 4,
        opacity: 0.9,
        interactive: false,
      }).addTo(lines);
    } else {
      for (const item of routes.filter(
        (r) => selected === null || r.number === selected,
      )) {
        const linePoints =
          item.ids.length >= 2
            ? item.ids.map(coordinates)
            : selected === item.number
              ? item.day.stops.flatMap((stop) =>
                  stop.place ? [stop.place.coordinates] : [],
                )
              : [];
        if (linePoints.length < 2) continue;
        L.polyline(linePoints, {
          color: item.color,
          weight: selected === null ? 3 : 4,
          dashArray: "7 8",
          opacity: 0.8,
          interactive: false,
        }).addTo(lines);
      }
    }

    function addLidMarker(point: (typeof numbered)[number]) {
      const lid = lids[point.id];
      const done = completed.has(point.id);
      const label =
        selected === null ? numbered.indexOf(point) + 1 : point.order;
      const marker = L.marker(coordinates(point.id), {
        icon: L.divIcon({
          className: "route-marker",
          html: `<span class="map-pin${done ? " is-done" : ""}" style="--route-color:${point.route.color}"><img src="${imgBase + lid.img}" alt="" loading="lazy"><span class="map-pin-number">${label}</span>${done ? '<i aria-hidden="true">✓</i>' : ""}</span>`,
          iconSize: [44, 44],
          iconAnchor: [22, 22],
          popupAnchor: [0, -25],
        }),
        title: `D${point.route.number} 第${point.order}站 ${lid.n}${done ? "（已收集）" : ""}`,
        alt: `${lid.n}，${lid.loc}`,
        riseOnHover: true,
      }).addTo(markers);
      const popup = document.createElement("div");
      popup.className = "map-popup";
      const photo = document.createElement("img");
      photo.className = "map-popup-photo";
      photo.src = imgBase + lid.img;
      photo.alt = `${lid.n}寶可夢人孔蓋`;
      photo.width = 140;
      photo.height = 140;
      const heading = document.createElement("strong");
      heading.textContent = lid.n;
      const description = document.createElement("p");
      description.textContent = `D${point.route.number} · 第${point.order}站｜${lid.loc}${done ? "｜已收集 ✓" : ""}`;
      const link = document.createElement("a");
      link.href = G(lid.c);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "在 Google Maps 開啟位置 ↗";
      const dayButton = document.createElement("button");
      dayButton.type = "button";
      dayButton.textContent = `查看 D${point.route.number} 行程`;
      dayButton.addEventListener("click", () =>
        onSelectDay(point.route.number),
      );
      const position = document.createElement("p");
      position.className = "map-popup-position";
      position.textContent = `人孔蓋座標：${lid.c}`;
      popup.append(photo, heading, description, position, link, dayButton);
      marker.bindPopup(popup);
      markerById.set(point.id, marker);
      return { marker, lid, done, label };
    }

    if (route) {
      for (const stop of route.day.stops) {
        if (stop.lid) {
          const point = visibleById.get(stop.lid);
          if (!point) continue;
          const { marker, lid, done, label } = addLidMarker(point);
          const item = document.createElement("li");
          const button = document.createElement("button");
          button.type = "button";
          button.className = "map-stop";
          button.innerHTML = `<span class="map-stop-number" style="--route-color:${point.route.color}">${label}</span><span><b>${lid.n}${done ? " ✓" : ""}</b><small>${lid.loc}</small></span><span aria-hidden="true">📍</span>`;
          button.addEventListener("click", () => {
            map.setView(coordinates(point.id), 15, { animate: false });
            marker.openPopup();
            marker.getElement()?.focus({ preventScroll: true });
            scrollToRouteMap();
          });
          item.append(button);
          list.append(item);
        } else if (stop.place) {
          const marker = addItineraryPlace(stop.place);
          markerByPlace.set(stop.place, marker);
          addPlaceToList(
            marker,
            stop.place.name,
            stop.place.location,
            stop.place.badge,
          );
        }
      }
    } else {
      for (const point of visible) addLidMarker(point);
      for (const item of routes) {
        const li = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "map-day";
        const description = item.ids.length
          ? item.ids.map((id) => lids[id].n).join(" → ")
          : transport[item.number - 1];
        button.innerHTML = `<span class="map-day-number" style="--route-color:${item.color}">D${item.number}</span><span><b>${item.day.t}</b><small>${description}</small></span><span class="map-day-count">${item.ids.length ? `${item.ids.length} 面` : item.day.cyclingTrack ? "單車" : "機場"}</span>`;
        button.addEventListener("click", () => {
          onSelectDay(item.number);
          container.focus({ preventScroll: true });
          scrollToRouteMap();
        });
        li.append(button);
        list.append(li);
      }
    }
    if (!visiblePoints.length)
      visiblePoints = numbered.map((point) => coordinates(point.id));
    if (selected !== null && (cyclingTrack || returnDay)) {
      const item = document.createElement("li");
      item.className = "map-empty";
      if (cyclingTrack) {
        const link = document.createElement("a");
        link.textContent = "下載完整 KG-2 GPX ↗";
        link.href = shodoshimaGpx;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        item.append(link);
      } else {
        item.textContent = "接駁資訊與機場巴士時刻表連結請看下方 D10 行程。";
      }
      list.append(item);
    }
    if (refit) fit();
  }

  fitButton.addEventListener("click", fit);
  let locationWatchId: number | null = null;
  let userLocationMarker: L.Marker | undefined;
  let userLocationCircle: L.Circle | undefined;

  function stopLocationWatch(label = "目前位置") {
    if (locationWatchId !== null && "geolocation" in navigator) {
      navigator.geolocation.clearWatch(locationWatchId);
      locationWatchId = null;
    }
    userLocationLayer.clearLayers();
    userLocationMarker = undefined;
    userLocationCircle = undefined;
    locateButton.setAttribute("aria-pressed", "false");
    locateButton.textContent = label;
  }

  locateButton.addEventListener("click", () => {
    if (locationWatchId !== null) {
      stopLocationWatch();
      return;
    }
    if (!("geolocation" in navigator)) {
      locateButton.textContent = "不支援定位";
      setTimeout(() => {
        if (locationWatchId === null) locateButton.textContent = "目前位置";
      }, 2500);
      return;
    }
    locateButton.setAttribute("aria-pressed", "true");
    locateButton.textContent = "定位中…";
    let centered = false;
    locationWatchId = navigator.geolocation.watchPosition(
      (position) => {
        const latlng: L.LatLngTuple = [
          position.coords.latitude,
          position.coords.longitude,
        ];
        const accuracy = Math.min(position.coords.accuracy, 2000);
        if (!userLocationCircle) {
          userLocationCircle = L.circle(latlng, {
            radius: accuracy,
            color: "#1d6fe2",
            fillColor: "#3b82f6",
            fillOpacity: 0.14,
            weight: 1,
            interactive: false,
          }).addTo(userLocationLayer);
        } else {
          userLocationCircle.setLatLng(latlng);
          userLocationCircle.setRadius(accuracy);
        }
        if (!userLocationMarker) {
          userLocationMarker = L.marker(latlng, {
            title: "目前位置",
            zIndexOffset: 900,
            icon: L.divIcon({
              className: "user-location-marker",
              html: '<span class="user-location-dot" aria-hidden="true"></span>',
              iconSize: [22, 22],
              iconAnchor: [11, 11],
            }),
          })
            .bindPopup("<strong>目前位置</strong>")
            .addTo(userLocationLayer);
        } else {
          userLocationMarker.setLatLng(latlng);
        }
        locateButton.textContent = "目前位置 ●";
        if (!centered) {
          centered = true;
          map.setView(latlng, Math.max(map.getZoom(), 15), { animate: true });
        }
      },
      (error) => {
        const msg =
          error.code === error.PERMISSION_DENIED ? "未授權定位" : "定位失敗";
        stopLocationWatch(msg);
        setTimeout(() => {
          if (locationWatchId === null) locateButton.textContent = "目前位置";
        }, 2500);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 10000 },
    );
  });
  centerButton.addEventListener("click", () => {
    onSelectDay(1);
    map.setView(pokemonCenter.coordinates, 16, { animate: false });
    centerMarker?.openPopup();
    centerMarker?.getElement()?.focus({ preventScroll: true });
    scrollToRouteMap();
  });
  // Keep bounds correct when switching between desktop and mobile layouts.
  const observer = new ResizeObserver(() => {
    map.invalidateSize({ pan: false });
    fit();
  });
  observer.observe(container);
  render();
  const cleanupFullscreen = installFullscreen(
    card,
    requiredElement("mapFullscreen", HTMLButtonElement),
    () => {
      syncDragging();
      map.invalidateSize({ pan: false });
      fit();
    },
  );

  if (import.meta.hot)
    import.meta.hot.dispose(() => {
      cleanupBikeOverlay();
      cleanupShopOverlay();
      cleanupNoodleOverlay();
      noodleAttraction.removeEventListener("change", changeNearbyAttraction);
      noodleToggle.removeEventListener("change", refitNoodleOverlay);
      cleanupFullscreen();
      touchPrimary.removeEventListener("change", syncDragging);
      observer.disconnect();
      map.remove();
    });

  function openAttraction(
    marker: L.Marker,
    point?: (typeof allAttractions)[number],
  ) {
    if (point && noodleToggle.checked) {
      noodleAttraction.value = point.id;
      changeNearbyAttraction();
    } else {
      map.setView(marker.getLatLng(), 16, { animate: false });
    }
    marker.openPopup();
    marker.getElement()?.focus({ preventScroll: true });
  }

  function focusNoodle(id: string) {
    const entry = noodleMarkers.find(({ shop }) => shop.id === id);
    if (!entry) return;
    const { marker } = entry;
    if (!noodleLayer.hasLayer(marker) || locatedNoodle) {
      locatedNoodle = id;
      updateNearbyNoodles();
    }
    if (!noodleToggle.checked) {
      noodleToggle.checked = true;
      noodleToggle.dispatchEvent(new Event("change"));
    }
    map.setView(marker.getLatLng(), 17, { animate: false });
    noodleLayer.zoomToShowLayer(marker, () => {
      marker.openPopup();
      marker.getElement()?.focus({ preventScroll: true });
    });
  }

  return {
    focusNoodle,
    focusAttraction(day: number, stop: Stop) {
      onSelectDay(day);
      const marker = stop.place
        ? markerByPlace.get(stop.place)
        : stop.lid
          ? markerById.get(stop.lid)
          : undefined;
      if (!marker) return;
      const point = noodleAttractions.find((point) => point.stop === stop);
      openAttraction(marker, point);
    },
    focusSavedAttraction(place: ItineraryPlace) {
      if (selected !== null) onSelectDay("all");
      const marker = markerByPlace.get(place);
      if (!marker) return;
      const point = savedAttractionPoints.find(
        (point) => point.place === place,
      );
      openAttraction(marker, point);
    },
    focusLid(id: LidId) {
      const point = numbered.find((item) => item.id === id);
      if (!point) return;
      onSelectDay(point.route.number);
      map.setView(coordinates(id), 16, { animate: false });
      markerById.get(id)?.openPopup();
    },
    setDay(day: number | null) {
      selected = day;
      setNoodleAttractions(day);
      render();
    },
    setHighlight,
    invalidate(refit = false) {
      map.invalidateSize({ animate: false });
      if (refit) fit();
    },
    setCompleted(ids: LidId[]) {
      completed = new Set(ids);
      render(false);
    },
  };
}
