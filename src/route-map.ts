import L from "leaflet";
import { MarkerClusterGroup } from "leaflet.markercluster";
import { installFullscreen } from "./fullscreen";
import { dayPhysicalRoutes } from "./day-routes";
import { mascotShopList } from "./mascot-shops";
import helloCycling from "./hello-cycling-stations.json";
import { foodLocations } from "./food-guide";
import { noodleShops } from "./noodle-shops";
import "leaflet/dist/leaflet.css";
import {
  days as baseDays,
  lids as baseLids,
  imgBase,
  placeKey,
  pokemonCenter as basePokemonCenter,
  shodoshimaGpx,
  G,
  type LidId,
  type ItineraryPlace,
  type PlaceBadge,
  type Stop,
} from "./data";
import type { OptionalStopsStore } from "./optional-stops";
import {
  getLang,
  getLocalizedData,
  getLocalizedPhotoAttribution,
  localizeNoodleShop,
  t,
} from "./i18n";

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
const baseRoutes = baseDays.map((day, index) => ({
  number: index + 1,
  color: colors[index] ?? "#244b83",
  ids: day.stops.flatMap((stop) => (stop.lid ? [stop.lid] : [])),
}));
const numbered = baseRoutes.flatMap((route) =>
  route.ids.map((id, index) => ({ id, route, order: index + 1 })),
);

function coordinates(id: LidId): L.LatLngTuple {
  const [lat, lng] = baseLids[id].c.split(",").map(Number);
  if (!Number.isFinite(lat) || !Number.isFinite(lng))
    throw new Error(`Invalid coordinates: ${id}`);
  return [lat, lng];
}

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
  optionalStops: OptionalStopsStore,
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
  const foodToggle = requiredElement("mapFoodLayer", HTMLInputElement);
  const noodleToggle = requiredElement("mapNoodleLayer", HTMLInputElement);

  const map = L.map(container, {
    scrollWheelZoom: true,
    zoomControl: false,
  }).setView(basePokemonCenter.coordinates, 10);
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
  const zoomControl = L.control
    .zoom({
      position: "bottomright",
      zoomInTitle: t().map.zoomIn,
      zoomOutTitle: t().map.zoomOut,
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
  // Food pins sit above their host venue with a separate click target.
  map.createPane("foodMarkers").style.zIndex = "605";
  const markers = L.layerGroup().addTo(map);
  const userLocationLayer = L.layerGroup().addTo(map);
  const markerById = new Map<LidId, L.Marker>();
  const markerByPlaceKey = new Map<string, L.Marker>();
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
    const pc = getLocalizedData().pokemonCenter;
    const marker = target.lid
      ? markerById.get(target.lid)
      : target.place && placeKey(target.place) === placeKey(pc)
        ? centerMarker
        : target.place
          ? markerByPlaceKey.get(placeKey(target.place))
          : undefined;
    if (!marker) return;
    highlightedMarker = marker;
    marker.setZIndexOffset(1000);
    marker.getElement()?.classList.add("is-highlighted");
    const latlng = marker.getLatLng();
    if (!map.getBounds().pad(-0.12).contains(latlng)) {
      map.panTo(latlng, { animate: true, duration: 0.35 });
    }
  }

  function addPokemonCenter() {
    const pokemonCenter = getLocalizedData().pokemonCenter;
    const mapText = t().map;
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
      popup.append(
        photo,
        createPhotoCredit(pokemonCenter.photo, pokemonCenter.website),
      );
    }
    const heading = document.createElement("strong");
    heading.textContent = pokemonCenter.name;
    const address = document.createElement("p");
    address.textContent = `${pokemonCenter.englishName}｜${pokemonCenter.address}`;
    const hours = document.createElement("p");
    hours.textContent = mapText.pokemonCenterHours(pokemonCenter.hours);
    const official = document.createElement("a");
    official.href = pokemonCenter.website;
    official.textContent = mapText.officialShopInfo;
    const navigation = document.createElement("a");
    navigation.href = G(pokemonCenter.coordinates.join(","));
    navigation.textContent = mapText.openInGoogleMaps;
    for (const link of [official, navigation]) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    popup.append(heading, address, hours, official, navigation);
    return centerMarker.bindPopup(popup);
  }

  function fit() {
    if (!visiblePoints.length) return;
    const bounds = L.latLngBounds(visiblePoints);
    if (foodToggle.checked) bounds.extend(foodLayer.getBounds());
    if (selected === null) {
      if (bikeToggle.checked) bounds.extend(bikeLayer.getBounds());
      if (shopToggle.checked) bounds.extend(shopLayer.getBounds());
      if (noodleToggle.checked) bounds.extend(noodleLayer.getBounds());
    }
    map.fitBounds(bounds, {
      paddingTopLeft: [36, foodToggle.checked ? 68 : 36],
      paddingBottomRight: [36, 36],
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

  function createPhotoCredit(photoUrl: string, fallbackWebsite?: string) {
    const credit = getLocalizedPhotoAttribution(photoUrl, fallbackWebsite);
    const p = document.createElement("p");
    p.className = "photo-credit";
    p.append(
      t().itinerary.photoSource,
      externalLink(`${credit.label} ↗`, credit.url),
    );
    return p;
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
  function createClusterLayer(
    pane: string,
    className: string,
    getLabel: () => string,
  ) {
    // The package declares its base class for Leaflet 2 and supports Leaflet 1.9 at runtime.
    return new MarkerClusterGroup({
      clusterPane: pane,
      maxClusterRadius: 44,
      animate: false,
      showCoverageOnHover: false,
      clusterLabel: (cluster) =>
        t().map.clusterLabel(cluster.getChildCount(), getLabel()),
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
    () => t().map.bikeStationLabel,
  );
  function populateBikeLayer() {
    bikeLayer.clearLayers();
    bikeHint.replaceChildren();
    const mapText = t().map;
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
              "HELLO CYCLING ↗",
              helloCycling.source + encodeURIComponent(municipality),
            ),
            externalLink(
              mapText.openInGoogleMaps,
              G(`${port.latitude},${port.longitude}`),
            ),
          );
          return marker.bindPopup(popup);
        }),
    );
    bikeLayer.addLayers(stations);
    bikeHint.append(
      mapText.bikeHint(stations.length, helloCycling.checkedOn),
      externalLink(mapText.bikeOfficialLink, helloCycling.source),
    );
  }
  populateBikeLayer();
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
      if ((selected === null || toggle === foodToggle) && toggle.checked) fit();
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
    optional = false,
  ) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = optional ? "map-stop is-optional" : "map-stop";
    button.innerHTML =
      '<span class="map-stop-number" aria-hidden="true"></span><span><b></b><small></small></span><span aria-hidden="true">📍</span>';
    const icon = button.querySelector(".map-stop-number")!;
    icon.classList.add(badge.className);
    if (optional) icon.classList.add("is-optional");
    icon.textContent = badge.label;
    const titleEl = button.querySelector("b")!;
    titleEl.textContent = name;
    if (optional) {
      const tag = document.createElement("span");
      tag.className = "stop-backup-badge";
      tag.textContent = t().badges.backup;
      titleEl.append(" ", tag);
    }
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

  function addItineraryPlace(place: ItineraryPlace, optional = false) {
    const { badge } = place;
    const pc = getLocalizedData().pokemonCenter;
    const mapText = t().map;
    visiblePoints.push(place.coordinates);
    if (placeKey(place) === placeKey(pc)) return addPokemonCenter();
    const marker = L.marker(place.coordinates, {
      title: optional ? `${place.name}（${t().badges.backup}）` : place.name,
      pane: "shopMarkers",
      riseOnHover: true,
      icon: L.divIcon({
        className: optional
          ? "itinerary-place-marker is-optional-marker"
          : "itinerary-place-marker",
        html: `<span class="map-stop-number ${badge.className}${optional ? " is-optional" : ""}" aria-hidden="true">${badge.label}</span>`,
        iconSize: [44, 44],
        iconAnchor: [22, 22],
        popupAnchor: [0, -23],
      }),
    }).addTo(markers);
    marker
      .getElement()
      ?.setAttribute(
        "aria-label",
        optional ? `${place.name} (${t().badges.backup})` : place.name,
      );
    const popup = document.createElement("div");
    popup.className = "map-popup";
    if (place.photo) {
      const photo = document.createElement("img");
      photo.className = "map-popup-place-photo";
      photo.src = place.photo;
      photo.alt = place.name;
      photo.loading = "lazy";
      popup.append(photo, createPhotoCredit(place.photo, place.website));
    }
    const heading = document.createElement("strong");
    heading.textContent = place.name;
    if (optional) {
      const tag = document.createElement("span");
      tag.className = "stop-backup-badge";
      tag.textContent = t().badges.backup;
      heading.append(" ", tag);
    }
    const address = document.createElement("p");
    address.textContent = `${place.location}｜${place.address}`;
    const note = document.createElement("p");
    note.textContent = place.description;
    popup.append(heading, address, note);
    if (place.ticket?.[1] !== place.website)
      popup.append(externalLink(mapText.officialInfo, place.website));
    if (place.ticket) {
      const [label, url] = place.ticket;
      popup.append(externalLink(`${label} ↗`, url));
    }
    popup.append(
      externalLink(
        mapText.openInGoogleMaps,
        place.mapUrl ?? G(place.coordinates.join(",")),
      ),
    );
    return marker.bindPopup(popup);
  }

  const shopLayer = createClusterLayer(
    "mascotShopMarkers",
    "mascot-shop-cluster",
    () => t().map.shopLabel,
  );
  function populateShopLayer() {
    shopLayer.clearLayers();
    shopHint.replaceChildren();
    shopStops.replaceChildren();
    const mapText = t().map;
    const mascotShops = getLocalizedData().mascotShops;
    shopHint.append(
      mapText.shopHint(mascotShops.length),
      externalLink(mapText.shopOfficialLink, mascotShopList),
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
        popup.append(externalLink(mapText.shopAndAccessInfo, shop.website));
      popup.append(
        externalLink(mapText.openInGoogleMaps, G(shop.coordinates.join(","))),
      );
      shopLayer.addLayer(marker.bindPopup(popup));
      addPlaceToList(
        marker,
        shop.name,
        shop.area,
        { label: mapText.mascotBadge, className: "mascot-shop-badge" },
        shopStops,
        () => shopLayer.zoomToShowLayer(marker, () => marker.openPopup()),
      );
    }
  }
  populateShopLayer();
  const noodleLayer = createClusterLayer(
    "noodleMarkers",
    "noodle-cluster-marker",
    () => t().map.noodleLabel,
  );
  let noodleMarkers: {
    shop: (typeof noodleShops)[number];
    marker: L.Marker;
  }[] = [];
  function populateNoodleLayer() {
    noodleLayer.clearLayers();
    const mapText = t().map;
    const noodleText = t().noodles;
    noodleMarkers = noodleShops.map((rawShop) => {
      const shop = localizeNoodleShop(rawShop);
      const kindLabel =
        shop.kind === "udon" ? noodleText.udon : noodleText.ramen;
      const marker = L.marker(shop.coordinates, {
        title: `${kindLabel}｜${shop.name}`,
        icon: L.divIcon({
          className: `noodle-shop-marker noodle-${shop.kind}-marker`,
          html: `<span class="map-stop-number" aria-hidden="true">${shop.kind === "udon" ? mapText.udonBadge : mapText.ramenBadge}</span>`,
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
      address.textContent = `${kindLabel}｜${shop.address}`;
      const hours = document.createElement("p");
      hours.textContent = shop.hours
        ? `${noodleText.hoursPrefix}${shop.hours}`
        : noodleText.hoursFallback;
      popup.append(name, address, hours);
      if (shop.closed) {
        const closed = document.createElement("p");
        closed.textContent = `${noodleText.closedPrefix}${shop.closed}`;
        popup.append(closed);
      }
      popup.append(
        externalLink(noodleText.shopInfoLink, shop.source),
        externalLink(mapText.openInGoogleMaps, G(shop.coordinates.join(","))),
      );
      const bound = marker.bindPopup(popup);
      noodleLayer.addLayer(bound);
      return { shop: rawShop, marker: bound };
    });
  }
  populateNoodleLayer();

  const foodLayer = createClusterLayer(
    "foodMarkers",
    "food-cluster",
    () => t().map.layerFood,
  );
  const cleanupFoodOverlay = connectOverlay(
    foodToggle,
    foodLayer,
    "kagawa-food-layer",
  );

  function populateFoodLayer() {
    foodLayer.clearLayers();
    for (const {
      position,
      title,
      heading: caption,
      description,
      query,
    } of foodLocations(selected, getLang())) {
      const marker = L.marker(position, {
        title,
        pane: "foodMarkers",
        icon: L.divIcon({
          className: "food-marker",
          html: '<span aria-hidden="true">🍴</span>',
          iconSize: [36, 36],
          iconAnchor: [18, 58],
          popupAnchor: [0, -58],
        }),
      });
      marker.on("add", () =>
        marker.getElement()?.setAttribute("aria-label", title),
      );
      const popup = document.createElement("div");
      popup.className = "map-popup food-popup";
      const heading = document.createElement("strong");
      heading.textContent = caption;
      popup.append(heading);
      popup.insertAdjacentHTML("beforeend", description);
      popup.append(
        externalLink(t().map.openInGoogleMaps, G(encodeURIComponent(query))),
      );
      foodLayer.addLayer(marker.bindPopup(popup, { maxHeight: 215 }));
    }
  }

  const cleanupNoodleOverlay = connectOverlay(
    noodleToggle,
    noodleLayer,
    "kagawa-noodle-layer",
  );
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
    const data = getLocalizedData();
    const mapText = t().map;
    const itText = t().itinerary;
    const routes = baseRoutes.map((r, i) => ({ ...r, day: data.days[i] }));
    markers.clearLayers();
    populateFoodLayer();
    centerMarker = undefined;
    highlightedMarker = undefined;
    markerById.clear();
    markerByPlaceKey.clear();
    lines.clearLayers();
    list.replaceChildren();
    const route = selected === null ? undefined : routes[selected - 1];
    const returnDay = selected === data.days.length;
    const cyclingTrack = route?.day.cyclingTrack;
    const visible =
      selected === null
        ? numbered
        : numbered.filter((point) => point.route.number === selected);
    const visibleById = new Map(visible.map((point) => [point.id, point]));
    visiblePoints = visible.map((point) => coordinates(point.id));
    if (cyclingTrack) visiblePoints.push(...cyclingTrack);
    if (selected === null) {
      addItineraryPlace(data.pokemonCenter);
      addItineraryPlace(data.slowpokePost);
      for (const place of data.savedAttractions) {
        markerByPlaceKey.set(placeKey(place), addItineraryPlace(place));
      }
    }

    title.textContent = route
      ? `D${route.number}｜${route.day.t}`
      : mapText.overviewTitle;
    summary.textContent = route
      ? data.transport[route.number - 1]
      : mapText.overviewSummary;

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
        const physical = dayPhysicalRoutes[item.number - 1];
        if (physical?.length) {
          for (const seg of physical) {
            if (seg.points.length < 2) continue;
            if (selected === item.number) visiblePoints.push(...seg.points);
            const isSea = seg.kind === "ferry";
            const isRopeway = seg.kind === "ropeway";
            L.polyline(seg.points, {
              color: item.color,
              weight:
                selected === null ? (isSea ? 2.5 : 3) : isRopeway ? 4.5 : 4,
              dashArray: isSea ? "6 7" : isRopeway ? "3 5" : undefined,
              opacity: selected === null ? 0.72 : 0.88,
              lineCap: "round",
              lineJoin: "round",
              interactive: false,
            }).addTo(lines);
          }
          continue;
        }
        const linePoints =
          item.ids.length >= 2
            ? item.ids.map(coordinates)
            : selected === item.number
              ? item.day.stops.flatMap((stop) => {
                  if (stop.optional) return [];
                  if (stop.lid) return [coordinates(stop.lid)];
                  return stop.place ? [stop.place.coordinates] : [];
                })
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
      const lid = data.lids[point.id];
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
        title: mapText.lidTooltip(point.route.number, point.order, lid.n, done),
        alt: `${lid.n}, ${lid.loc}`,
        riseOnHover: true,
      }).addTo(markers);
      const popup = document.createElement("div");
      popup.className = "map-popup";
      const photo = document.createElement("img");
      photo.className = "map-popup-photo";
      photo.src = imgBase + lid.img;
      photo.alt = itText.lidAlt(lid.n);
      photo.width = 140;
      photo.height = 140;
      const heading = document.createElement("strong");
      heading.textContent = lid.n;
      const description = document.createElement("p");
      description.textContent = mapText.lidPopupDesc(
        point.route.number,
        point.order,
        lid.loc,
        done,
      );
      const link = document.createElement("a");
      link.href = G(lid.c);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = mapText.openInGoogleMaps;
      const dayButton = document.createElement("button");
      dayButton.type = "button";
      dayButton.textContent = mapText.viewDayItinerary(point.route.number);
      dayButton.addEventListener("click", () =>
        onSelectDay(point.route.number),
      );
      const position = document.createElement("p");
      position.className = "map-popup-position";
      position.textContent = mapText.lidCoords(lid.c);
      popup.append(
        photo,
        createPhotoCredit(imgBase + lid.img),
        heading,
        description,
        position,
        link,
        dayButton,
      );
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
          const isOptional = Boolean(stop.optional);
          if (isOptional && !optionalStops.isShown()) continue;
          const marker = addItineraryPlace(stop.place, isOptional);
          markerByPlaceKey.set(placeKey(stop.place), marker);
          addPlaceToList(
            marker,
            stop.place.name,
            stop.place.location,
            stop.place.badge,
            list,
            undefined,
            isOptional,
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
          ? item.ids.map((id) => data.lids[id].n).join(" → ")
          : data.transport[item.number - 1];
        button.innerHTML = `<span class="map-day-number" style="--route-color:${item.color}">D${item.number}</span><span><b>${item.day.t}</b><small>${description}</small></span><span class="map-day-count">${item.ids.length ? mapText.dayStopCount(item.ids.length) : item.day.cyclingTrack ? mapText.dayBikeTag : mapText.dayAirportTag}</span>`;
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
        link.textContent = mapText.downloadGpx;
        link.href = shodoshimaGpx;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        item.append(link);
      } else {
        item.textContent = mapText.d10BusNote;
      }
      list.append(item);
    }
    if (refit) fit();
  }

  fitButton.addEventListener("click", fit);
  let locationWatchId: number | null = null;
  let userLocationMarker: L.Marker | undefined;
  let userLocationCircle: L.Circle | undefined;

  function stopLocationWatch(label = t().map.locate) {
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
      locateButton.textContent = t().map.locateUnsupported;
      setTimeout(() => {
        if (locationWatchId === null) locateButton.textContent = t().map.locate;
      }, 2500);
      return;
    }
    locateButton.setAttribute("aria-pressed", "true");
    locateButton.textContent = t().map.locating;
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
            title: t().map.currentLocation,
            zIndexOffset: 900,
            icon: L.divIcon({
              className: "user-location-marker",
              html: '<span class="user-location-dot" aria-hidden="true"></span>',
              iconSize: [22, 22],
              iconAnchor: [11, 11],
            }),
          })
            .bindPopup(`<strong>${t().map.currentLocation}</strong>`)
            .addTo(userLocationLayer);
        } else {
          userLocationMarker.setLatLng(latlng);
        }
        locateButton.textContent = t().map.locateActive;
        if (!centered) {
          centered = true;
          map.setView(latlng, Math.max(map.getZoom(), 15), { animate: true });
        }
      },
      (error) => {
        const msg =
          error.code === error.PERMISSION_DENIED
            ? t().map.locateDenied
            : t().map.locateFailed;
        stopLocationWatch(msg);
        setTimeout(() => {
          if (locationWatchId === null)
            locateButton.textContent = t().map.locate;
        }, 2500);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 10000 },
    );
  });
  centerButton.addEventListener("click", () => {
    onSelectDay(1);
    map.setView(basePokemonCenter.coordinates, 16, { animate: false });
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

  const unsubscribeOptional = optionalStops.subscribe(() => render(false));

  if (import.meta.hot)
    import.meta.hot.dispose(() => {
      unsubscribeOptional();
      cleanupBikeOverlay();
      cleanupShopOverlay();
      cleanupNoodleOverlay();
      cleanupFoodOverlay();
      cleanupFullscreen();
      touchPrimary.removeEventListener("change", syncDragging);
      observer.disconnect();
      map.remove();
    });

  function openAttraction(marker: L.Marker) {
    map.setView(marker.getLatLng(), 16, { animate: false });
    marker.openPopup();
    marker.getElement()?.focus({ preventScroll: true });
  }

  function focusNoodle(id: string) {
    const entry = noodleMarkers.find(({ shop }) => shop.id === id);
    if (!entry) return;
    const { marker } = entry;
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

  function refreshLanguage() {
    const zoomContainer = zoomControl.getContainer();
    const zoomIn = zoomContainer?.querySelector<HTMLAnchorElement>(
      ".leaflet-control-zoom-in",
    );
    const zoomOut = zoomContainer?.querySelector<HTMLAnchorElement>(
      ".leaflet-control-zoom-out",
    );
    if (zoomIn) {
      zoomIn.title = t().map.zoomIn;
      zoomIn.setAttribute("aria-label", t().map.zoomIn);
    }
    if (zoomOut) {
      zoomOut.title = t().map.zoomOut;
      zoomOut.setAttribute("aria-label", t().map.zoomOut);
    }
    if (locationWatchId === null) {
      locateButton.textContent = t().map.locate;
    } else {
      locateButton.textContent = t().map.locateActive;
    }
    populateBikeLayer();
    populateShopLayer();
    populateNoodleLayer();
    render(false);
  }

  return {
    focusNoodle,
    focusAttraction(day: number, stop: Stop) {
      if (stop.optional && !optionalStops.isShown()) {
        optionalStops.set(true);
      }
      onSelectDay(day);
      const marker = stop.place
        ? markerByPlaceKey.get(placeKey(stop.place))
        : stop.lid
          ? markerById.get(stop.lid)
          : undefined;
      if (!marker) return;
      openAttraction(marker);
    },
    focusSavedAttraction(place: ItineraryPlace) {
      if (selected !== null) onSelectDay("all");
      const marker = markerByPlaceKey.get(placeKey(place));
      if (!marker) return;
      openAttraction(marker);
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
    refreshLanguage,
  };
}
