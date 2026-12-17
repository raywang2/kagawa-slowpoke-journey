import type { PilgrimageId } from "../data";
import type { Lang } from "./types";

export interface UIStrings {
  htmlLang: string;
  pageTitle: string;
  kicker: string;
  heroTitleHtml: string;
  stampHtml: string;
  navAriaLabel: string;
  langSwitcherAriaLabel: string;
  themeToDark: string;
  themeToLight: string;
  nav: {
    overview: string;
    route: string;
    attractions: string;
    shrines: string;
    food: string;
    noodles: string;
    collection: string;
    prep: string;
  };
  bookedDates: (
    departure: string,
    arrivalTime: string,
    returnDate: string,
    takeoffTime: string,
  ) => string;
  overview: {
    lodgingHeading: string;
    leadRest: string;
    routePills: [string, string, string];
    lodgingList: [string, string, string];
    metrics: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
    ];
    warningHeading: string;
    warningItemsHtml: string[];
  };
  vouchers: {
    heading: string;
    intro: string;
    itemsHtml: string[];
    links: [string, string, string];
  };
  passGuide: {
    heading: string;
    summaryHtml: string;
    tableCaption: string;
    colPass: string;
    colUsage: string;
    rows: [
      { pass: string; bodyHtml: string },
      { pass: string; bodyHtml: string },
      { pass: string; bodyHtml: string },
    ];
    aquariumNote: string;
    links: [string, string, string, string];
  };
  map: {
    cardAriaLabel: string;
    canvasAriaLabel: string;
    dayLabel: string;
    allLidsOption: string;
    locate: string;
    locating: string;
    locateActive: string;
    locateUnsupported: string;
    locateDenied: string;
    locateFailed: string;
    resetView: string;
    fullscreen: string;
    exitFullscreen: string;
    layersAriaLabel: string;
    layerBike: string;
    layerShop: string;
    layerFood: string;
    layerNoodle: string;
    layerOptional: string;
    touchHint: string;
    offlineStatus: string;
    retryTiles: string;
    focusPokemonCenter: string;
    stopsAriaLabel: string;
    shopListSummary: string;
    hintHtml: string;
    zoomIn: string;
    zoomOut: string;
    overviewTitle: string;
    overviewSummary: string;
    dayStopCount: (count: number) => string;
    dayBikeTag: string;
    dayAirportTag: string;
    downloadGpx: string;
    d10BusNote: string;
    clusterLabel: (count: number, label: string) => string;
    bikeStationLabel: string;
    shopLabel: string;
    noodleLabel: string;
    bikeHint: (count: number, checkedOn: string) => string;
    bikeOfficialLink: string;
    shopHint: (count: number) => string;
    shopOfficialLink: string;
    pokemonCenterHours: (hours: string) => string;
    officialShopInfo: string;
    shopAndAccessInfo: string;
    openInGoogleMaps: string;
    officialInfo: string;
    viewDayItinerary: (day: number) => string;
    lidCoords: (coords: string) => string;
    lidTooltip: (
      day: number,
      order: number,
      name: string,
      done: boolean,
    ) => string;
    lidPopupDesc: (
      day: number,
      order: number,
      loc: string,
      done: boolean,
    ) => string;
    currentLocation: string;
    mascotBadge: string;
    udonBadge: string;
    ramenBadge: string;
  };
  itinerary: {
    heading: string;
    showOptionalToggle: string;
    selectHint: string;
    lodgingPrefix: string;
    bikePrefix: string;
    transitHeading: string;
    scheduleHeading: string;
    schedulePreferred: string;
    scheduleAlternatives: string;
    scheduleSource: string;
    fieldNotePrefix: string;
    scheduleDirections: string;
    locateOnMap: string;
    openLocation: string;
    navigate: string;
    photoSource: string;
    photoSourceShort: string;
    officialWebsite: string;
    lidAlt: (name: string) => string;
    markCollectedAria: (name: string) => string;
    galleryMarkCollectedAria: (name: string) => string;
    collected: string;
  };
  weather: {
    heading: string;
    overviewHeading: string;
    overviewNote: string;
    loading: string;
    unavailable: string;
    unavailableShort: string;
    error: string;
    refresh: string;
    feelsLike: (min: number, max: number) => string;
    rain: (pct: number) => string;
    wind: (ms: number) => string;
    highWind: string;
    highWindShort: string;
    chartHigh: string;
    chartLow: string;
    chartRain: string;
    chartAria: string;
    jmaLink: string;
  };
  badges: {
    lid: string;
    hotel: string;
    port: string;
    backup: string;
  };
  attractions: {
    heading: string;
    dialogCloseAria: string;
    viewOnMap: string;
    googleMapsNav: string;
  };
  shrines: {
    heading: string;
    lead: string;
    filterAria: string;
    filterAll: string;
    filterCore: string;
    filterOptional: string;
    hotokamiLink: string;
    guideTitle: string;
    guideItemsHtml: [string, string, string];
    countLabel: (shown: number, total: number) => string;
    kindShrine: string;
    kindTemple: string;
    coreBadge: string;
    optionalBadge: string;
    viewOnMap: string;
    officialSite: string;
    directions: string;
    pilgrimages: Record<PilgrimageId, string>;
  };
  noodles: {
    heading: string;
    typeLegend: string;
    udon: string;
    ramen: string;
    regionLabel: string;
    allRegions: string;
    searchLabel: string;
    searchPlaceholder: string;
    sourceLink: string;
    yearEndNote: string;
    shopCount: (count: number) => string;
    noResults: string;
    hoursSummary: string;
    hoursPrefix: string;
    hoursFallback: string;
    closedPrefix: string;
    shopInfoLink: string;
  };
  collection: {
    heading: string;
    photoCreditPrefix: string;
  };
  prep: {
    heading: string;
    officialLinkTitle: (text: string) => string;
    sourcesHeading: string;
    sourcesLinks: string[];
    pttHeading: string;
    pttLinks: string[];
  };
  footer: string;
  progressLabel: string;
}

export const uiStrings: Record<Lang, UIStrings> = {
  zh: {
    htmlLang: "zh-Hant",
    pageTitle: "香川尋找呆呆獸｜10天9夜・不自駕版",
    kicker: "Kagawa Slowpoke Quest · Public Transit Edition",
    heroTitleHtml: "香川・尋找<span>呆呆獸之旅</span>",
    stampHtml: "<div><strong>18</strong>面全制霸</div>",
    navAriaLabel: "功能頁面",
    langSwitcherAriaLabel: "切換語言",
    themeToDark: "切換深色模式",
    themeToLight: "切換淺色模式",
    nav: {
      overview: "總覽＆票券",
      route: "地圖＆行程",
      attractions: "景點總覽",
      shrines: "寺社御朱印",
      food: "順路美食",
      noodles: "麵店地圖",
      collection: "人孔蓋圖鑑",
      prep: "行前清單",
    },
    bookedDates: (dep, arr, ret, depTime) =>
      `機票已訂｜${dep} ${arr} 抵達高松・${ret} ${depTime} 從高松起飛（日本時間）`,
    overview: {
      lodgingHeading: "住宿安排",
      leadRest:
        "10 天 9 夜、全程不自駕，用鐵道、巴士、渡輪與纜車分區收集香川全部 18 面「ポケふた」。",
      routePills: [
        "高松 2 晚（已訂）",
        "小豆島 2 晚（已訂）",
        "琴平 5 晚（已訂）",
      ],
      lodgingList: [
        "12/23–25 高松（2 晚・已訂）：",
        "12/25–27 小豆島（2 晚・已訂）：",
        "12/27–1/1 琴平（5 晚・已訂）：",
      ],
      metrics: [
        { value: "18面", label: "17市町全收集" },
        { value: "2天", label: "小豆島公車＆寒霞溪" },
        { value: "1段", label: "建議搭計程車" },
      ],
      warningHeading: "先知道",
      warningItemsHtml: [
        "<b>12/25 直島＋小豆島（暫定）：</b>地中美術館以 10:30～11:00 為目標；12/24 18:00 前向飯店確認 17:10 抵土庄能否接上 17:15 接駁。",
        "<b>12/26–27 小豆島冬季改搭公車：</b>寒霞溪纜車冬季 08:30–16:30（強風停駛改走室內備案）；坂手線不直達ふるさと村，須於池田港轉三都西線或短程計程車。",
        "<b>12/28 粟島＋滿濃町：</b>搭 09:10 早船；傍晚搭計程車先收かりんの丘公園井蓋，再到國營公園看燈海。",
        "<b>12/30 綾川＋琴平：</b>上午走綾川與瀧宮，下午趁天亮參拜金刀比羅宮。",
        "<b>12/27–31 連住 JR 琴平站附近：</b>元旦從 JR 琴平站前搭琴空巴士直達高松機場。",
      ],
    },
    vouchers: {
      heading: "星宇台中—高松贈券",
      intro:
        "持台灣護照及台中—高松來回個人機票的旅客，可在 JX300 出發前 3 小時於台中國際機場星宇報到櫃檯用手機領取。使用期限至 2027/3/31，使用時出示手機上的電子票券。",
      itemsHtml: [
        "<b>機場巴士來回票：</b>可用在 12/23 的琴電巴士（可於栗林公園前下車）與 1/1 的琴空巴士適用路線。領券時先確認同一張券能否去回分搭這兩家業者。",
        "<b>小豆島渡輪來回票：</b>用於 12/25 高松到土庄、12/27 土庄回高松的一般渡輪（原價單程 ¥700）。小豆島段全程搭公車與接駁巴士，直接搭一般渡輪即可。",
        "<b>栗林公園入園券：</b>安排在 12/23（D1）抵達栗林公園附近放行李後就近入園（若入境較晚可改 12/24 一早）。",
      ],
      links: [
        "星宇台中—高松贈券活動辦法 ↗",
        "贈券適用路線與項目圖 ↗",
        "栗林公園開園時間與入園資訊 ↗",
      ],
    },
    passGuide: {
      heading: "這趟要買周遊券嗎？",
      summaryHtml:
        "<strong>建議逐段買車票、單買景點門票，並優先使用星宇贈券。</strong> 12/27 傍晚起改住 JR 琴平站附近後，西側各站往返大幅縮短；以普通或快速列車估算，整趟 10 天 JR＋琴電合計約 ¥9,000（遠低於四國鐵路 3 日券 ¥15,000）。僅 12/24 東讚＋佛生山溫泉當天琴電搭乘較多，可依需求評估琴電一日券（¥1,400），其餘各天逐段買最省。船、巴士、計程車及特急加價另計。",
      tableCaption: "票價與適用性（2026/12/2 查核）",
      colPass: "票券",
      colUsage: "這趟行程怎麼用",
      rows: [
        {
          pass: "四國鐵路周遊券",
          bodyHtml:
            '12/1 起大人 3 日 ¥15,000、7 日 ¥23,000。涵蓋 JR 四國及琴電；小豆島、直島和粟島的船及機場巴士另外付費。以本行程的鐵路支出，逐段買較省。<br /><a href="https://www.jr-shikoku.co.jp/03_news/press/assets/2026/10/29/20261029%2001.pdf" target="_blank" rel="noopener noreferrer">JR 四國 12 月改價公告 ↗</a> · <a href="https://shikoku-railwaytrip.com/tw/pass-information/" target="_blank" rel="noopener noreferrer">周遊券中文資訊 ↗</a>',
        },
        {
          pass: "香川迷你鐵路＆渡輪周遊券",
          bodyHtml:
            '2026/9/30 已結束販售。<br /><a href="https://www.jr-shikoku.co.jp/03_news/press/assets/2026/08/06/20260806.pdf" target="_blank" rel="noopener noreferrer">JR 四國停售公告 ↗</a>',
        },
        {
          pass: "Klook 香川暢遊周遊券",
          bodyHtml:
            '查核時 NT$730，首次使用起 7 天內選 3 項。這版行程只對到備選的玉藻公園。四國水族館、地中美術館分開買；栗林公園可用星宇贈券。若本來就想加屋島山頂展覽、四國村等湊足三項，再比單買總價。<br /><a href="https://www.klook.com/zh-TW/activity/156814-have-fun-in-kagawa-pass-1-week-free-pass/" target="_blank" rel="noopener noreferrer">Klook 價格與條款 ↗</a> · <a href="https://g.travelcontentsapp.com/have-fun-list/have-fun-in-kagawa-1-week-free-pass/en" target="_blank" rel="noopener noreferrer">發行商適用設施 ↗</a>',
        },
      ],
      aquariumNote:
        "12/31 水族館大人門票 ¥2,600。JR「四國水族館きっぷ」是指定車站與宇多津的同日往返組合，中途出站即失效。當天會從琴平出發並順遊坂出，建議車票和門票分開買。",
      links: [
        "JR 四國車資 ↗",
        "琴電車資 ↗",
        "四國水族館門票 ↗",
        "JR 水族館來回套票條款 ↗",
      ],
    },
    map: {
      cardAriaLabel: "路線地圖",
      canvasAriaLabel: "香川井蓋收集路線互動地圖",
      dayLabel: "日期",
      allLidsOption: "18 面全覽",
      locate: "目前位置",
      locating: "定位中…",
      locateActive: "目前位置 ●",
      locateUnsupported: "不支援定位",
      locateDenied: "未授權定位",
      locateFailed: "定位失敗",
      resetView: "重設視野",
      fullscreen: "全螢幕",
      exitFullscreen: "離開全螢幕",
      layersAriaLabel: "地圖圖層",
      layerBike: "HELLO CYCLING",
      layerShop: "娃娃販售點",
      layerFood: "美食",
      layerNoodle: "麵店",
      layerOptional: "備選景點",
      touchHint: "雙指移動或縮放地圖",
      offlineStatus: "底圖暫時無法載入；仍可使用地點清單與導航連結。",
      retryTiles: "重試底圖",
      focusPokemonCenter: "定位香川寶可夢中心 📍",
      stopsAriaLabel: "地圖路線與收集順序",
      shopListSummary: "娃娃販售點清單",
      hintHtml:
        '<span class="map-line-key" aria-hidden="true"></span>實線依實際道路路線繪製，虛線／點線表示海上渡輪與寒霞溪纜車路段。點選井蓋縮圖可查看位置，✓ 表示已收集。單日檢視會一併標出當日主要景點、備選景點、飯店與港口／機場（「郵」呆呆獸郵筒、「水」四國水族館、「景」景點、「宿」飯店、「港／站／機」交通節點）。金色精靈球是香川寶可夢中心，可在全覽或 D1 查看；右上角仍保留 HELLO CYCLING 站點圖層供備用參考。',
      zoomIn: "放大地圖",
      zoomOut: "縮小地圖",
      overviewTitle: "18 面井蓋，一張地圖看懂",
      overviewSummary:
        "以高松為住宿基地，沿鐵路向東西延伸，再分日搭船前往三座離島。點選每日卡片，查看當天行程。",
      dayStopCount: (c) => `${c} 面`,
      dayBikeTag: "單車",
      dayAirportTag: "機場",
      downloadGpx: "下載完整 KG-2 GPX ↗",
      d10BusNote: "接駁資訊與機場巴士時刻表連結請看下方 D10 行程。",
      clusterLabel: (count, label) => `${count} 個${label}`,
      bikeStationLabel: "單車站點",
      shopLabel: "娃娃販售點",
      noodleLabel: "麵店",
      bikeHint: (count, checkedOn) =>
        `單車圖示表示租借站，數字表示附近站點數。共 ${count} 站（${checkedOn} 核對），即時車輛、電量與還車空位請查 App。 `,
      bikeOfficialLink: "HELLO CYCLING 香川站點 ↗",
      shopHint: (count) =>
        `購物袋圖示為娃娃販售點，綠色數字表示附近店家數。共 ${count} 個地點。庫存及年末年初營業時間請向各店確認。 `,
      shopOfficialLink: "三英貿易販售名單（2026/8/28）↗",
      pokemonCenterHours: (hours) => `營業時間 ${hours}；異動以官方公告為準。`,
      officialShopInfo: "官方店舖資訊 ↗",
      shopAndAccessInfo: "店舖與交通資訊 ↗",
      openInGoogleMaps: "在 Google Maps 開啟位置 ↗",
      officialInfo: "官方資訊 ↗",
      viewDayItinerary: (day) => `查看 D${day} 行程`,
      lidCoords: (coords) => `人孔蓋座標：${coords}`,
      lidTooltip: (day, order, name, done) =>
        `D${day} 第${order}站 ${name}${done ? "（已收集）" : ""}`,
      lidPopupDesc: (day, order, loc, done) =>
        `D${day} · 第${order}站｜${loc}${done ? "｜已收集 ✓" : ""}`,
      currentLocation: "目前位置",
      mascotBadge: "買",
      udonBadge: "烏",
      ramenBadge: "拉",
    },
    itinerary: {
      heading: "逐日行程",
      showOptionalToggle: "顯示備選景點",
      selectHint: "選擇 D1–D10，即可查看詳細行程。",
      lodgingPrefix: "住宿｜",
      bikePrefix: "移動｜",
      scheduleHeading: "交通班次（日本時間）",
      schedulePreferred: "首選",
      scheduleAlternatives: "備班",
      scheduleSource: "時刻表",
      transitHeading: "建議交通與時間軸",
      fieldNotePrefix: "PTT實旅補充：",
      scheduleDirections: "Google 地圖大眾運輸",
      locateOnMap: "在地圖定位 📍",
      openLocation: "開啟位置 ↗",
      navigate: "導航 ↗",
      photoSource: "圖片來源：",
      photoSourceShort: "圖源 ↗",
      officialWebsite: "官方網站",
      lidAlt: (name) => `${name}寶可夢人孔蓋`,
      markCollectedAria: (name) => `標記${name}已完成`,
      galleryMarkCollectedAria: (name) => `圖鑑：標記${name}已完成`,
      collected: "已收集",
    },
    weather: {
      heading: "當日天氣預報",
      overviewHeading: "10 天天氣預報",
      overviewNote:
        "依每日行程主要區域顯示 Open-Meteo 16 天預報，點選卡片可切換至當日行程。",
      loading: "載入天氣預報中…",
      unavailable: "尚未進入 16 天預報區間（出發前兩週內將自動顯示）",
      unavailableShort: "未進入 16 天預報",
      error: "暫時無法取得即時天氣，請重試或查看日本氣象廳。",
      refresh: "更新",
      feelsLike: (min, max) => `體感 ${min}° / ${max}°C`,
      rain: (pct) => `降雨 ${pct}%`,
      wind: (ms) => `風速 ${ms} m/s`,
      highWind: "強風留意船班／纜車",
      highWindShort: "強風注意",
      chartHigh: "最高溫",
      chartLow: "最低溫",
      chartRain: "降雨機率",
      chartAria: "10 天最高溫、最低溫與降雨機率趨勢圖",
      jmaLink: "日本氣象廳 ↗",
    },
    badges: {
      lid: "人孔蓋",
      hotel: "飯店",
      port: "港口",
      backup: "備選",
    },
    attractions: {
      heading: "景點總覽",
      dialogCloseAria: "關閉景點介紹",
      viewOnMap: "在地圖查看 📍",
      googleMapsNav: "Google Maps 導航",
    },
    shrines: {
      heading: "香川寺社・御朱印",
      lead: "整理 10 天行程內的主線與順路備選寺廟／神社，方便規劃御朱印收集與開本順序。",
      filterAria: "篩選寺社類型",
      filterAll: "全部",
      filterCore: "行程必訪",
      filterOptional: "順路備選",
      hotokamiLink: "ホトカミ香川御朱印 ↗",
      guideTitle: "御朱印帳購買與參拜提醒",
      guideItemsHtml: [
        "<strong>哪裡買御朱印帳</strong>：D02 志度寺可直接開本；D08 金刀比羅宮（御本宮授與所）有香川代表性的大判原創款；想挑文創封面也可在 D02 ゆめタウン高松或高松市區書店購買。",
        "<strong>別買錯遍路納經帳</strong>：選購內頁為空白蛇腹式的大判「御朱印帳（約 18×12 cm）」，避免買到已印好寺名的四國八十八所專用納經帳。",
        "<strong>時間與現金</strong>：納經所／授與所多於 16:00–17:00 結束，初穗料與納經料收現金（每份約 ¥300–¥1,000），建議多備硬幣。",
      ],
      countLabel: (shown, total) => `顯示 ${shown} / ${total} 處寺廟與神社`,
      kindShrine: "神社",
      kindTemple: "寺院",
      coreBadge: "行程必訪",
      optionalBadge: "順路備選",
      viewOnMap: "在地圖查看 📍",
      officialSite: "官方資訊 ↗",
      directions: "導航 ↗",
      pilgrimages: {
        shikoku86: "四國 86 番",
        sanuki1: "讚岐國一宮",
        shodoshima58: "小豆島 58 番",
        shikoku68_69: "四國 68・69 番",
        shikoku75: "四國 75 番",
      },
    },
    noodles: {
      heading: "香川麵店地圖",
      typeLegend: "麵種",
      udon: "烏龍麵",
      ramen: "拉麵",
      regionLabel: "地區",
      allRegions: "全部地區",
      searchLabel: "搜尋",
      searchPlaceholder: "店名或地址",
      sourceLink: "查看原榜單 ↗",
      yearEndNote: "年末年初的營業時間可能調整，出發前請查看各店官方資料。",
      shopCount: (count) => `${count} 家店`,
      noResults: "找不到符合條件的店家。",
      hoursSummary: "營業資訊與導航",
      hoursPrefix: "營業時間 ",
      hoursFallback: "營業時間請查看店家資料。",
      closedPrefix: "公休 ",
      shopInfoLink: "店家資料 ↗",
    },
    collection: {
      heading: "18面收集圖鑑",
      photoCreditPrefix: "圖片來源：",
    },
    prep: {
      heading: "出發前清單",
      officialLinkTitle: (text) => `${text}官方交通資訊（另開分頁）`,
      sourcesHeading: "查核來源",
      sourcesLinks: [
        "Pokémon Local Acts｜香川18面官方清單與座標 ↗",
        "Pokémon Center KAGAWA｜地址與營業時間 ↗",
        "琴電｜路線、時刻表與一日券 ↗",
        "三豐市｜粟島汽船 ↗",
        "三豐市｜社區巴士時刻表 ↗",
        "小豆島觀光協會｜船班與島內交通 ↗",
        "四國汽船｜高松—直島時刻與票價 ↗",
        "直島觀光協會｜島內巴士 ↗",
        "觀音寺市｜井蓋位置（JR站步行1分鐘） ↗",
      ],
      pttHeading: "PTT Japan_Travel｜近兩年實旅參考",
      pttLinks: [
        "非自駕：玉藻公園、栗林公園、金刀比羅宮、觀音寺 ↗",
        "四國大眾運輸新手心得 ↗",
        "屋島、栗林公園與金刀比羅宮實遊 ↗",
        "三豐與小豆島一日遊 ↗",
        "丸龜城實遊 ↗",
        "小豆島、高木同學巡禮前篇 ↗",
        "小豆島、迷路之町與單車巡禮後篇 ↗",
        "高松市區烏龍麵四家心得 ↗",
      ],
    },
    footer: "車次、休館、船況及井蓋位置可能變動，出發前請再開官方連結確認。",
    progressLabel: "收集進度",
  },

  ja: {
    htmlLang: "ja",
    pageTitle: "香川ヤドン巡り｜9泊10日・車なしプラン",
    kicker: "Kagawa Slowpoke Quest · Public Transit Edition",
    heroTitleHtml: "香川・<span>ヤドン巡りの旅</span>",
    stampHtml: "<div><strong>18</strong>枚コンプリート</div>",
    navAriaLabel: "ページメニュー",
    langSwitcherAriaLabel: "言語を切り替え",
    themeToDark: "ダークモードに切り替え",
    themeToLight: "ライトモードに切り替え",
    nav: {
      overview: "概要・きっぷ",
      route: "地図・日程",
      attractions: "スポット一覧",
      shrines: "寺社・御朱印",
      food: "旅グルメ",
      noodles: "麺マップ",
      collection: "ポケふた図鑑",
      prep: "出発前リスト",
    },
    bookedDates: (dep, arr, ret, depTime) =>
      `航空券予約済｜${dep} ${arr} 高松着・${ret} ${depTime} 高松発（日本時間）`,
    overview: {
      lodgingHeading: "宿泊スケジュール",
      leadRest:
        "9泊10日・完全車なしで、鉄道・バス・フェリー・ロープウェイを組み合わせて香川県全18枚の「ポケふた」を巡ります。",
      routePills: [
        "高松 2泊（予約済）",
        "小豆島 2泊（予約済）",
        "琴平 5泊（予約済）",
      ],
      lodgingList: [
        "12/23–25 高松（2泊・予約済）：",
        "12/25–27 小豆島（2泊・予約済）：",
        "12/27–1/1 琴平（5泊・予約済）：",
      ],
      metrics: [
        { value: "18枚", label: "全17市町コンプリート" },
        { value: "2日間", label: "小豆島バス＆寒霞渓" },
        { value: "1区間", label: "タクシー利用推奨" },
      ],
      warningHeading: "事前チェック",
      warningItemsHtml: [
        "<b>12/25 直島＋小豆島（仮予定）：</b>地中美術館は10:30～11:00が目安。12/24 18:00までに、土庄17:10着から17:15発のホテル送迎に接続できるか確認。",
        "<b>12/26–27 小豆島は冬季バス移動に変更：</b>寒霞渓ロープウェイは冬季08:30–16:30運行（強風運休時は屋内中心の予備案へ）。坂手線はふるさと村へ直通しないため、池田港で町営三都西線へ乗換または短距離タクシーを利用。",
        "<b>12/28 粟島＋まんのう町：</b>09:10の船で粟島へ。夕方はタクシーでかりんの丘公園のポケふたを回収し、国営公園のイルミネーションへ。",
        "<b>12/30 綾川＋琴平：</b>午前は綾川と滝宮、午後は明るいうちに金刀比羅宮へ。",
        "<b>12/27–31 JR琴平駅周辺連泊：</b>元日はJR琴平駅前から琴空バスで高松空港へ直行。",
      ],
    },
    vouchers: {
      heading: "スターラックス 台中—高松 特典クーポン",
      intro:
        "台湾パスポートと台中—高松往復個人航空券をお持ちの方は、JX300出発3時間前に台中国際空港のスターラックスチェックインカウンターでスマホにて受取可能。有効期限は2027/3/31まで、利用時はスマホ画面を提示します。",
      itemsHtml: [
        "<b>空港リムジンバス往復券：</b>12/23のことでんバス（栗林公園前下車可）および1/1の琴空バス対象路線に利用可能。受取時に往路・復路で別事業者の利用可否を確認してください。",
        "<b>小豆島フェリー往復券：</b>12/25 高松→土庄、12/27 土庄→高松の通常フェリー（通常片道¥700）に利用。島内はバスとホテル送迎で移動するため、そのまま通常フェリーに乗船できます。",
        "<b>栗林公園入園券：</b>12/23（D1）に栗林公園付近へ荷物を預けた後に入園予定（入国が遅れた場合は12/24朝へ変更）。",
      ],
      links: [
        "スターラックス 台中—高松クーポン詳細 ↗",
        "対象路線・特典一覧図 ↗",
        "栗林公園 開園時間・入園案内 ↗",
      ],
    },
    passGuide: {
      heading: "フリーパスは必要？",
      summaryHtml:
        "<strong>区間ごとの個別購入と単体チケット、スターラックス特典クーポンの優先利用がおすすめです。</strong> 12/27夕方からJR琴平駅周辺に拠点を移すため、西讃方面の移動距離が大幅に短縮されます。普通・快速列車利用で10日間のJR＋ことでん合計は約¥9,000（オール四国レールパス3日用¥15,000より大幅に割安）。12/24（東讃＋仏生山温泉）のみことでん乗車が多いため、必要に応じて1日フリーきっぷ（¥1,400）を検討し、それ以外は都度精算が最安です。船・バス・タクシー・特急料金は別途。",
      tableCaption: "運賃・適用条件（2026/12/2確認）",
      colPass: "きっぷ・パス",
      colUsage: "この行程での活用度",
      rows: [
        {
          pass: "オール四国レールパス",
          bodyHtml:
            '12/1改定後、大人3日用¥15,000・7日用¥23,000。JR四国とことでんが対象ですが、小豆島・直島・粟島航路と空港バスは対象外。本行程の鉄道費なら都度購入の方がお得です。<br /><a href="https://www.jr-shikoku.co.jp/03_news/press/assets/2026/10/29/20261029%2001.pdf" target="_blank" rel="noopener noreferrer">JR四国 12月運賃改定のお知らせ ↗</a> · <a href="https://shikoku-railwaytrip.com/tw/pass-information/" target="_blank" rel="noopener noreferrer">レールパス公式案内 ↗</a>',
        },
        {
          pass: "香川ミニレール＆フェリーきっぷ",
          bodyHtml:
            '2026/9/30をもって販売終了。<br /><a href="https://www.jr-shikoku.co.jp/03_news/press/assets/2026/08/06/20260806.pdf" target="_blank" rel="noopener noreferrer">JR四国 販売終了のお知らせ ↗</a>',
        },
        {
          pass: "Klook 香川満喫パス（Have Fun in Kagawa）",
          bodyHtml:
            '確認時NT$730、利用開始から7日間で3施設選択。本行程で合致するのは予備スポットの玉藻公園のみ。四国水族館・地中美術館は個別購入、栗林公園はスターラックス特典を利用予定。屋島山上施設や四国村など3施設以上回る場合のみ総額を比較してください。<br /><a href="https://www.klook.com/zh-TW/activity/156814-have-fun-in-kagawa-pass-1-week-free-pass/" target="_blank" rel="noopener noreferrer">Klook 料金・条件 ↗</a> · <a href="https://g.travelcontentsapp.com/have-fun-list/have-fun-in-kagawa-1-week-free-pass/en" target="_blank" rel="noopener noreferrer">対象施設一覧 ↗</a>',
        },
      ],
      aquariumNote:
        "12/31の四国水族館大人入館料は¥2,600。JR「四国水族館きっぷ」は指定駅〜宇多津の当日往復セットで途中下車不可のため、琴平発で坂出にも立ち寄る当日はきっぷと入館券を別々に購入するのが安心です。",
      links: [
        "JR四国 運賃案内 ↗",
        "ことでん 運賃案内 ↗",
        "四国水族館 チケット ↗",
        "JR四国水族館きっぷ条件 ↗",
      ],
    },
    map: {
      cardAriaLabel: "ルートマップ",
      canvasAriaLabel: "香川ポケふた巡りインタラクティブ地図",
      dayLabel: "日程",
      allLidsOption: "全18枚一覧",
      locate: "現在地",
      locating: "測位中…",
      locateActive: "現在地 ●",
      locateUnsupported: "測位非対応",
      locateDenied: "位置情報拒否",
      locateFailed: "測位失敗",
      resetView: "全体表示",
      fullscreen: "全画面",
      exitFullscreen: "全画面終了",
      layersAriaLabel: "地図レイヤー",
      layerBike: "HELLO CYCLING",
      layerShop: "ぬいぐるみ取扱店",
      layerFood: "グルメ",
      layerNoodle: "麺店",
      layerOptional: "予備スポット",
      touchHint: "2本指で地図を移動・拡大縮小",
      offlineStatus:
        "地図タイルを読み込めません。スポット一覧とナビリンクは利用できます。",
      retryTiles: "再読み込み",
      focusPokemonCenter: "ポケモンセンターカガワへ移動 📍",
      stopsAriaLabel: "ルートと訪問順",
      shopListSummary: "ぬいぐるみ取扱店リスト",
      hintHtml:
        '<span class="map-line-key" aria-hidden="true"></span>実線は実際の道路ルート、破線・点線はフェリー航路と寒霞渓ロープウェイ区間を示します。ポケふたのサムネイルをクリックすると場所を表示し、✓は収集済を示します。単日表示では主要スポット・予備スポット・ホテル・港／駅／空港（「郵」ヤドンポスト、「水」四国水族館、「景」観光地、「宿」宿泊先、「港／駅／空」交通拠点）も併せて表示します。金色のモンスターボールはポケモンセンターカガワ（全体表示またはD1）です。右上のHELLO CYCLINGレイヤーも参考用として残しています。',
      zoomIn: "拡大",
      zoomOut: "縮小",
      overviewTitle: "全18枚のポケふたを1枚の地図で",
      overviewSummary:
        "高松・小豆島・琴平を拠点に鉄道で東西へ巡り、離島3島へフェリーで渡るルート。日程カードをクリックすると当日の詳細を表示します。",
      dayStopCount: (c) => `${c}枚`,
      dayBikeTag: "自転車",
      dayAirportTag: "空港",
      downloadGpx: "KG-2 全線GPXをダウンロード ↗",
      d10BusNote:
        "空港リムジンバスの時刻表・乗換情報は下のD10日程をご覧ください。",
      clusterLabel: (count, label) => `${label} ${count}件`,
      bikeStationLabel: "サイクルポート",
      shopLabel: "取扱店",
      noodleLabel: "麺店",
      bikeHint: (count, checkedOn) =>
        `自転車アイコンは貸出ステーション、数字は周辺のポート数です。計${count}箇所（${checkedOn}確認）。最新の在庫・充電残量・返却枠はアプリでご確認ください。 `,
      bikeOfficialLink: "HELLO CYCLING 香川ポート ↗",
      shopHint: (count) =>
        `買い物袋アイコンはヤドンぬいぐるみ取扱店、緑の数字は周辺店舗数です。計${count}箇所。在庫と年末年始の営業時間は各店へご確認ください。 `,
      shopOfficialLink: "三英貿易 取扱店リスト（2026/8/28）↗",
      pokemonCenterHours: (hours) =>
        `営業時間 ${hours}（変更は公式案内をご確認ください）。`,
      officialShopInfo: "公式ショップ情報 ↗",
      shopAndAccessInfo: "店舗・アクセス情報 ↗",
      openInGoogleMaps: "Google マップで開く ↗",
      officialInfo: "公式情報 ↗",
      viewDayItinerary: (day) => `D${day} の日程を見る`,
      lidCoords: (coords) => `ポケふた座標：${coords}`,
      lidTooltip: (day, order, name, done) =>
        `D${day} #${order} ${name}${done ? "（収集済）" : ""}`,
      lidPopupDesc: (day, order, loc, done) =>
        `D${day} · #${order}｜${loc}${done ? "｜収集済 ✓" : ""}`,
      currentLocation: "現在地",
      mascotBadge: "買",
      udonBadge: "う",
      ramenBadge: "ラ",
    },
    itinerary: {
      heading: "日別スケジュール",
      showOptionalToggle: "予備スポットを表示",
      selectHint: "D1〜D10を選ぶと詳細スケジュールが表示されます。",
      lodgingPrefix: "宿泊｜",
      bikePrefix: "移動｜",
      scheduleHeading: "交通時刻（日本時間）",
      schedulePreferred: "第1候補",
      scheduleAlternatives: "ほかの便",
      scheduleSource: "時刻表",
      transitHeading: "おすすめ移動＆タイムライン",
      fieldNotePrefix: "現地メモ：",
      scheduleDirections: "Google マップで公共交通",
      locateOnMap: "地図で表示 📍",
      openLocation: "場所を開く ↗",
      navigate: "ナビ ↗",
      photoSource: "画像出典：",
      photoSourceShort: "出典 ↗",
      officialWebsite: "公式サイト",
      lidAlt: (name) => `${name}のポケモンマンホール`,
      markCollectedAria: (name) => `${name}を収集済みにする`,
      galleryMarkCollectedAria: (name) => `図鑑：${name}を収集済みにする`,
      collected: "収集済",
    },
    weather: {
      heading: "当日の天気予報",
      overviewHeading: "10日間の天気予報",
      overviewNote:
        "各日の主要エリア別に Open-Meteo 16日予報を表示します。カードを押すと当日の日程へ移動します。",
      loading: "天気予報を読み込み中…",
      unavailable: "16日予報の対象期間外です（出発2週間前から自動表示）",
      unavailableShort: "16日予報対象外",
      error:
        "天気予報を取得できませんでした。再試行するか気象庁をご確認ください。",
      refresh: "更新",
      feelsLike: (min, max) => `体感 ${min}° / ${max}°C`,
      rain: (pct) => `降水 ${pct}%`,
      wind: (ms) => `最大風速 ${ms} m/s`,
      highWind: "強風注意（船・ロープウェイ）",
      highWindShort: "強風注意",
      chartHigh: "最高気温",
      chartLow: "最低気温",
      chartRain: "降水確率",
      chartAria: "10日間の最高気温・最低気温・降水確率グラフ",
      jmaLink: "気象庁 ↗",
    },
    badges: {
      lid: "ポケふた",
      hotel: "ホテル",
      port: "港",
      backup: "予備",
    },
    attractions: {
      heading: "スポット一覧",
      dialogCloseAria: "スポット紹介を閉じる",
      viewOnMap: "地図で見る 📍",
      googleMapsNav: "Google マップでナビ",
    },
    shrines: {
      heading: "香川の寺社・御朱印",
      lead: "10日間の日程に含まれるメインおよび立ち寄り候補の神社・お寺をまとめました。",
      filterAria: "寺社の絞り込み",
      filterAll: "すべて",
      filterCore: "メイン日程",
      filterOptional: "立ち寄り候補",
      hotokamiLink: "ホトカミ香川の御朱印 ↗",
      guideTitle: "御朱印帳の購入と参拝メモ",
      guideItemsHtml: [
        "<strong>御朱印帳の購入先</strong>：D02 志度寺で1冊目を開始でき、D08 金刀比羅宮（御本宮授与所）には大判オリジナル御朱印帳があります。デザイン重視なら D02 ゆめタウン高松や高松市内の書店も便利です。",
        "<strong>遍路用納経帳との違いに注意</strong>：神社にも使える白紙蛇腹式の大判「御朱印帳（約18×12cm）」を選びましょう（札所名が印刷された四国八十八ヶ所専用納経帳と区別）。",
        "<strong>受付時間と現金</strong>：納経所・授与所は16:00〜17:00終了が多いため早めの参拝が安心です。初穂料・納経料は現金（300〜1,000円目安）を用意しましょう。",
      ],
      countLabel: (shown, total) => `${total}ヶ所中 ${shown}ヶ所を表示`,
      kindShrine: "神社",
      kindTemple: "寺院",
      coreBadge: "メイン日程",
      optionalBadge: "立ち寄り候補",
      viewOnMap: "地図で見る 📍",
      officialSite: "公式案内 ↗",
      directions: "経路案内 ↗",
      pilgrimages: {
        shikoku86: "四国86番",
        sanuki1: "讃岐國一宮",
        shodoshima58: "小豆島58番",
        shikoku68_69: "四国68・69番",
        shikoku75: "四国75番",
      },
    },
    noodles: {
      heading: "香川 麺マップ",
      typeLegend: "ジャンル",
      udon: "うどん",
      ramen: "ラーメン",
      regionLabel: "エリア",
      allRegions: "全エリア",
      searchLabel: "検索",
      searchPlaceholder: "店名・住所で検索",
      sourceLink: "元のランキングを見る ↗",
      yearEndNote:
        "年末年始は営業時間が変更になる場合があります。訪問前に公式情報をご確認ください。",
      shopCount: (count) => `${count} 店舗`,
      noResults: "条件に合う店舗が見つかりません。",
      hoursSummary: "営業時間・アクセス",
      hoursPrefix: "営業時間 ",
      hoursFallback: "営業時間は店舗情報をご確認ください。",
      closedPrefix: "定休日 ",
      shopInfoLink: "店舗情報 ↗",
    },
    collection: {
      heading: "全18枚 ポケふた図鑑",
      photoCreditPrefix: "画像出典：",
    },
    prep: {
      heading: "出発前チェックリスト",
      officialLinkTitle: (text) => `${text}の公式交通情報（新しいタブで開く）`,
      sourcesHeading: "公式リンク・参考情報",
      sourcesLinks: [
        "Pokémon Local Acts｜香川県 全18枚公式リスト＆座標 ↗",
        "ポケモンセンターカガワ｜所在地・営業時間 ↗",
        "ことでん｜路線図・時刻表・1日フリーきっぷ ↗",
        "三豊市｜粟島汽船 ↗",
        "三豊市｜コミュニティバス時刻表 ↗",
        "小豆島観光協会｜フェリー・島内アクセス ↗",
        "四国汽船｜高松—直島 時刻表・運賃 ↗",
        "直島観光協会｜島内バス ↗",
        "観音寺市｜ポケふた設置場所（JR駅徒歩1分） ↗",
      ],
      pttHeading: "旅行記参考（台湾PTT Japan_Travel）",
      pttLinks: [
        "車なし旅：玉藻公園・栗林公園・金刀比羅宮・観音寺 ↗",
        "四国公共交通ビギナー体験記 ↗",
        "屋島・栗林公園・金刀比羅宮 訪問記 ↗",
        "三豊＆小豆島 日帰り旅 ↗",
        "丸亀城 訪問記 ↗",
        "小豆島・高木さん聖地巡礼（前編） ↗",
        "小豆島・迷路のまち＆サイクリング（後編） ↗",
        "高松市街うどん4軒食べ歩き ↗",
      ],
    },
    footer:
      "ダイヤ・休館日・運航状況・設置場所は変更になる場合があります。出発前に公式リンクで再確認してください。",
    progressLabel: "収集進捗",
  },

  en: {
    htmlLang: "en",
    pageTitle: "Kagawa Slowpoke Journey | 10-Day Public Transit Plan",
    kicker: "Kagawa Slowpoke Quest · Public Transit Edition",
    heroTitleHtml: "Kagawa <span>Slowpoke Journey</span>",
    stampHtml: "<div><strong>18</strong> Poké Lids</div>",
    navAriaLabel: "Page navigation",
    langSwitcherAriaLabel: "Switch language",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    nav: {
      overview: "Overview & Passes",
      route: "Map & Itinerary",
      attractions: "Attractions",
      shrines: "Shrines & Goshuin",
      food: "Food Guide",
      noodles: "Noodle Map",
      collection: "Poké Lid Dex",
      prep: "Checklist",
    },
    bookedDates: (dep, arr, ret, depTime) =>
      `Flights Booked | Arrive Takamatsu ${dep} ${arr} · Depart ${ret} ${depTime} (JST)`,
    overview: {
      lodgingHeading: "Accommodation",
      leadRest:
        "10 days, 9 nights, completely car-free — collecting all 18 Kagawa Slowpoke Poké Lids by train, bus, ferry, and ropeway.",
      routePills: [
        "Takamatsu · 2N (Booked)",
        "Shodoshima · 2N (Booked)",
        "Kotohira · 5N (Booked)",
      ],
      lodgingList: [
        "Dec 23–25 Takamatsu (2 nights · Booked): ",
        "Dec 25–27 Shodoshima (2 nights · Booked): ",
        "Dec 27–Jan 1 Kotohira (5 nights · Booked): ",
      ],
      metrics: [
        { value: "18 Lids", label: "All 17 Municipalities" },
        { value: "2 Days", label: "Shodoshima Bus & Gorge" },
        { value: "1 Leg", label: "Taxi Recommended" },
      ],
      warningHeading: "Good to Know",
      warningItemsHtml: [
        "<b>Dec 25 Naoshima + Shodoshima (tentative):</b> Aim for 10:30–11:00 at Chichu. Before 18:00 on Dec 24, ask the hotel if the 17:10 ferry arrival can connect to the 17:15 shuttle.",
        "<b>Dec 26–27 Shodoshima by Winter Bus:</b> Kankakei Ropeway runs 08:30–16:30 in winter (indoor backup if suspended for high winds). Sakate Line bypasses Furusato Village—transfer at Ikeda Port to the Mito-Nishi Line or take a 5-min taxi.",
        "<b>Dec 28 Awashima + Manno:</b> Take the 09:10 ferry. In the evening, take a taxi to the Karin-no-Oka Park lid, then continue to the national park lights.",
        "<b>Dec 30 Ayagawa + Kotohira:</b> Visit Ayagawa and Takinomiya in the morning, then Kotohira-gu Shrine in daylight.",
        "<b>Dec 27–31 Based near JR Kotohira:</b> On New Year's Day, take the Kinku Bus directly from JR Kotohira Station to Takamatsu Airport.",
      ],
    },
    vouchers: {
      heading: "STARLUX Taichung–Takamatsu Vouchers",
      intro:
        "Travelers with a Taiwan passport and round-trip Taichung–Takamatsu individual ticket can claim digital vouchers on their phone at the STARLUX check-in counter at Taichung Airport 3 hours before JX300 departure. Valid through Mar 31, 2027; show the mobile voucher when boarding.",
      itemsHtml: [
        "<b>Round-Trip Airport Bus Voucher:</b> Covers the Dec 23 Kotoden Bus (stop at Ritsurin Garden) and Jan 1 Kinku Bus eligible routes. Confirm at pickup whether one voucher can be split across both operators.",
        "<b>Round-Trip Shodoshima Ferry Voucher:</b> Covers Dec 25 Takamatsu→Tonosho and Dec 27 Tonosho→Takamatsu conventional ferries (regular fare ¥700 each way). Shodoshima sightseeing uses buses and the hotel shuttle, so standard passenger ferry boarding is all you need.",
        "<b>Ritsurin Garden Admission:</b> Planned for Dec 23 (D1) right after dropping bags near Ritsurin Park (or move to Dec 24 morning if arrival is delayed).",
      ],
      links: [
        "STARLUX Campaign Details ↗",
        "Eligible Routes & Benefits Chart ↗",
        "Ritsurin Garden Hours & Admission ↗",
      ],
    },
    passGuide: {
      heading: "Should You Buy a Rail Pass?",
      summaryHtml:
        "<strong>Pay-as-you-go rail fares, individual admission tickets, and STARLUX vouchers are the best value.</strong> Staying near JR Kotohira from Dec 27 evening greatly shortens western Kagawa trips; estimated 10-day JR + Kotoden local/rapid fares total ~¥9,000 (well under the 3-day All Shikoku Rail Pass at ¥15,000). Only Dec 24 (East Kagawa + Busshozan Onsen) has heavy Kotoden usage — consider the Kotoden 1-Day Pass (¥1,400) for that day and pay point-to-point otherwise. Ferries, buses, taxis, and limited express surcharges are separate.",
      tableCaption: "Fares & Applicability (verified Dec 2, 2026)",
      colPass: "Pass / Ticket",
      colUsage: "How It Fits This Trip",
      rows: [
        {
          pass: "All Shikoku Rail Pass",
          bodyHtml:
            'From Dec 1: Adult 3-day ¥15,000, 7-day ¥23,000. Covers JR Shikoku & Kotoden, but excludes Shodoshima, Naoshima, and Awashima ferries as well as airport buses. Paying per ride is cheaper for this itinerary.<br /><a href="https://www.jr-shikoku.co.jp/03_news/press/assets/2026/10/29/20261029%2001.pdf" target="_blank" rel="noopener noreferrer">JR Shikoku Dec Price Revision ↗</a> · <a href="https://shikoku-railwaytrip.com/tw/pass-information/" target="_blank" rel="noopener noreferrer">Official Pass Info ↗</a>',
        },
        {
          pass: "Kagawa Mini Rail & Ferry Pass",
          bodyHtml:
            'Discontinued on Sep 30, 2026.<br /><a href="https://www.jr-shikoku.co.jp/03_news/press/assets/2026/08/06/20260806.pdf" target="_blank" rel="noopener noreferrer">JR Shikoku Discontinuation Notice ↗</a>',
        },
        {
          pass: "Klook Have Fun in Kagawa Pass",
          bodyHtml:
            'NT$730 when checked; pick 3 attractions within 7 days of first use. Only optional Tamamo Park matches this plan (Shikoku Aquarium & Chichu Art Museum are separate; Ritsurin uses the STARLUX voucher). Only consider if adding Yashima summit exhibits or Shikoku Mura to reach 3.<br /><a href="https://www.klook.com/zh-TW/activity/156814-have-fun-in-kagawa-pass-1-week-free-pass/" target="_blank" rel="noopener noreferrer">Klook Price & Terms ↗</a> · <a href="https://g.travelcontentsapp.com/have-fun-list/have-fun-in-kagawa-1-week-free-pass/en" target="_blank" rel="noopener noreferrer">Eligible Facilities ↗</a>',
        },
      ],
      aquariumNote:
        "Dec 31 Shikoku Aquarium adult ticket is ¥2,600. JR's Shikoku Aquarium round-trip ticket requires same-day return without stopovers; since this day stops at Sakaide from Kotohira, buy rail fares and admission separately.",
      links: [
        "JR Shikoku Fares ↗",
        "Kotoden Fares ↗",
        "Shikoku Aquarium Tickets ↗",
        "JR Aquarium Set Ticket Terms ↗",
      ],
    },
    map: {
      cardAriaLabel: "Route map",
      canvasAriaLabel: "Interactive Kagawa Poké Lid route map",
      dayLabel: "Day",
      allLidsOption: "All 18 Lids",
      locate: "My Location",
      locating: "Locating…",
      locateActive: "My Location ●",
      locateUnsupported: "GPS Unsupported",
      locateDenied: "GPS Denied",
      locateFailed: "GPS Failed",
      resetView: "Reset View",
      fullscreen: "Fullscreen",
      exitFullscreen: "Exit Fullscreen",
      layersAriaLabel: "Map layers",
      layerBike: "HELLO CYCLING",
      layerShop: "Plush Shops",
      layerFood: "Food",
      layerNoodle: "Noodles",
      layerOptional: "Optional",
      touchHint: "Use two fingers to pan or zoom",
      offlineStatus:
        "Map tiles unavailable; stop lists and navigation links still work.",
      retryTiles: "Retry Tiles",
      focusPokemonCenter: "Locate Pokémon Center KAGAWA 📍",
      stopsAriaLabel: "Map route and collection order",
      shopListSummary: "Slowpoke Plush Shops",
      hintHtml:
        '<span class="map-line-key" aria-hidden="true"></span>Solid lines follow actual road routes; dashed/dotted lines mark ferry crossings and the Kankakei Ropeway. Tap a lid thumbnail for details; ✓ marks collected. Single-day view also pins main sights, backup spots, hotels, and ports/stations/airport. The gold Poké Ball marks Pokémon Center KAGAWA (visible in All or D1); the HELLO CYCLING station overlay remains available in the top-right toggles for reference.',
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      overviewTitle: "All 18 Poké Lids on One Map",
      overviewSummary:
        "Branching east and west by rail from Takamatsu & Kotohira, plus ferry day-trips to three islands. Select any day card for details.",
      dayStopCount: (c) => `${c} ${c === 1 ? "lid" : "lids"}`,
      dayBikeTag: "Cycle",
      dayAirportTag: "Airport",
      downloadGpx: "Download Full KG-2 GPX ↗",
      d10BusNote:
        "See D10 itinerary below for airport shuttle bus timetable links.",
      clusterLabel: (count, label) => `${count} ${label}`,
      bikeStationLabel: "bike stations",
      shopLabel: "plush shops",
      noodleLabel: "noodle shops",
      bikeHint: (count, checkedOn) =>
        `Bike icons mark rental stations; numbers show nearby clusters (${count} stations, verified ${checkedOn}). Check the app for live bikes, battery, and docks. `,
      bikeOfficialLink: "HELLO CYCLING Kagawa Map ↗",
      shopHint: (count) =>
        `Shopping bag icons mark Slowpoke plush retailers; green badges show nearby clusters (${count} locations). Check stock & holiday hours with each store. `,
      shopOfficialLink: "Sanei Boeki Retailer List (Aug 28, 2026) ↗",
      pokemonCenterHours: (hours) =>
        `Hours: ${hours} (subject to official notice).`,
      officialShopInfo: "Official Store Info ↗",
      shopAndAccessInfo: "Store & Access Info ↗",
      openInGoogleMaps: "Open in Google Maps ↗",
      officialInfo: "Official Info ↗",
      viewDayItinerary: (day) => `View D${day} Itinerary`,
      lidCoords: (coords) => `Poké Lid coords: ${coords}`,
      lidTooltip: (day, order, name, done) =>
        `D${day} #${order} ${name}${done ? " (Collected)" : ""}`,
      lidPopupDesc: (day, order, loc, done) =>
        `D${day} · Stop #${order} | ${loc}${done ? " | Collected ✓" : ""}`,
      currentLocation: "My Location",
      mascotBadge: "Shop",
      udonBadge: "U",
      ramenBadge: "R",
    },
    itinerary: {
      heading: "Daily Itinerary",
      showOptionalToggle: "Show optional stops",
      selectHint: "Choose D1–D10 to view the detailed schedule.",
      lodgingPrefix: "Stay | ",
      bikePrefix: "Transit | ",
      scheduleHeading: "Departure options (Japan time)",
      schedulePreferred: "First choice",
      scheduleAlternatives: "Other departures",
      scheduleSource: "Timetable",
      transitHeading: "Suggested Transit & Timeline",
      fieldNotePrefix: "Traveler Notes: ",
      scheduleDirections: "Google Maps transit directions",
      locateOnMap: "Show on Map 📍",
      openLocation: "Open Map ↗",
      navigate: "Navigate ↗",
      photoSource: "Photo: ",
      photoSourceShort: "Credit ↗",
      officialWebsite: "Official Website",
      lidAlt: (name) => `${name} Poké Lid`,
      markCollectedAria: (name) => `Mark ${name} as collected`,
      galleryMarkCollectedAria: (name) => `Dex: Mark ${name} as collected`,
      collected: "Collected",
    },
    weather: {
      heading: "Daily Forecast",
      overviewHeading: "10-Day Weather Forecast",
      overviewNote:
        "Live Open-Meteo 16-day forecast by each day's main area. Select a card to jump to that day's itinerary.",
      loading: "Loading forecast…",
      unavailable:
        "Outside the 16-day forecast window (updates automatically closer to the trip)",
      unavailableShort: "Outside 16-day window",
      error: "Could not load live weather. Retry or check JMA.",
      refresh: "Refresh",
      feelsLike: (min, max) => `Feels ${min}° / ${max}°C`,
      rain: (pct) => `Rain ${pct}%`,
      wind: (ms) => `Wind ${ms} m/s`,
      highWind: "High wind — check ferries & ropeway",
      highWindShort: "High wind",
      chartHigh: "High",
      chartLow: "Low",
      chartRain: "Rain %",
      chartAria: "10-day high/low temperature and rain probability chart",
      jmaLink: "JMA ↗",
    },
    badges: {
      lid: "Poké Lid",
      hotel: "Hotel",
      port: "Port",
      backup: "Backup",
    },
    attractions: {
      heading: "Attractions Overview",
      dialogCloseAria: "Close attraction details",
      viewOnMap: "View on Map 📍",
      googleMapsNav: "Google Maps",
    },
    shrines: {
      heading: "Kagawa Shrines, Temples & Goshuin",
      lead: "Core and optional shrines and temples along the 10-day route for planning your goshuin stamp collection.",
      filterAria: "Filter shrines and temples",
      filterAll: "All",
      filterCore: "Core Stops",
      filterOptional: "Optional Detours",
      hotokamiLink: "Hotokami Kagawa Goshuin ↗",
      guideTitle: "Goshuin-cho Buying & Visiting Tips",
      guideItemsHtml: [
        "<strong>Where to buy a goshuin-cho</strong>: Start on D02 at Shido-ji Temple, pick up an iconic large-format original book at D08 Kotohira-gu Main Shrine, or browse designs at bookstores in Youme Town Takamatsu (D02).",
        "<strong>Choose blank accordion pages</strong>: Pick a blank large-format goshuin-cho (~18×12 cm) rather than a pre-printed Shikoku 88 Pilgrimage nokyo-cho so it works for both shrines and temples.",
        "<strong>Hours & cash</strong>: Most stamp offices close around 16:00–17:00 and accept cash only (typically ¥300–¥1,000 per stamp)—carry coins.",
      ],
      countLabel: (shown, total) =>
        `Showing ${shown} of ${total} shrines & temples`,
      kindShrine: "Shrine",
      kindTemple: "Temple",
      coreBadge: "Core Stop",
      optionalBadge: "Optional",
      viewOnMap: "View on Map 📍",
      officialSite: "Official Info ↗",
      directions: "Directions ↗",
      pilgrimages: {
        shikoku86: "Shikoku No. 86",
        sanuki1: "Sanuki Ichinomiya",
        shodoshima58: "Shodoshima No. 58",
        shikoku68_69: "Shikoku No. 68 & 69",
        shikoku75: "Shikoku No. 75",
      },
    },
    noodles: {
      heading: "Kagawa Noodle Map",
      typeLegend: "Type",
      udon: "Udon",
      ramen: "Ramen",
      regionLabel: "Area",
      allRegions: "All Areas",
      searchLabel: "Search",
      searchPlaceholder: "Shop name or address",
      sourceLink: "View Source Ranking ↗",
      yearEndNote:
        "Year-end & New Year hours may vary. Please confirm with each shop before visiting.",
      shopCount: (count) => `${count} ${count === 1 ? "shop" : "shops"}`,
      noResults: "No matching shops found.",
      hoursSummary: "Hours & Directions",
      hoursPrefix: "Hours: ",
      hoursFallback: "Please check the shop page for hours.",
      closedPrefix: "Closed: ",
      shopInfoLink: "Shop Info ↗",
    },
    collection: {
      heading: "18 Poké Lids Collection",
      photoCreditPrefix: "Photos: ",
    },
    prep: {
      heading: "Pre-Trip Checklist",
      officialLinkTitle: (text) =>
        `${text} official transit info (opens in new tab)`,
      sourcesHeading: "Verified Sources",
      sourcesLinks: [
        "Pokémon Local Acts | Official Kagawa 18 Poké Lids & Coords ↗",
        "Pokémon Center KAGAWA | Address & Hours ↗",
        "Kotoden | Routes, Timetables & 1-Day Pass ↗",
        "Mitoyo City | Awashima Ferry ↗",
        "Mitoyo City | Community Bus Timetable ↗",
        "Shodoshima Tourism | Ferries & Island Transit ↗",
        "Shikoku Kisen | Takamatsu–Naoshima Ferry & Fares ↗",
        "Naoshima Tourism | Island Bus ↗",
        "Kanonji City | Poké Lid Location (1 min from JR Stn) ↗",
      ],
      pttHeading: "Trip Reports (PTT Japan_Travel)",
      pttLinks: [
        "Car-Free: Tamamo Park, Ritsurin, Kotohira-gu & Kanonji ↗",
        "Shikoku Public Transit Beginner Tips ↗",
        "Yashima, Ritsurin Garden & Kotohira-gu Report ↗",
        "Mitoyo & Shodoshima Day Trip ↗",
        "Marugame Castle Report ↗",
        "Shodoshima & Takagi-san Pilgrimage (Part 1) ↗",
        "Shodoshima Maze Town & Cycling (Part 2) ↗",
        "Four Takamatsu City Udon Shops Review ↗",
      ],
    },
    footer:
      "Schedules, closures, ferry operations, and lid locations may change. Verify via official links before departure.",
    progressLabel: "Progress",
  },
};
