import {
  shodoshimaTonoshoToYakatazaki,
  shodoshimaTonoshoToYakatazakiKm,
  shodoshimaYakatazakiToSakate,
  shodoshimaYakatazakiToSakateKm,
  shodoshimaYakatazakiToSakateMaxElevation,
  shodoshimaSouthAndWest,
  shodoshimaSouthAndWestKm,
  shodoshimaSouthAndWestMaxElevation,
} from "./shodoshima-route";

export const imgBase = "https://local.pokemon.jp/img/p/manhole/";
export const bookedTrip = {
  departure: "2026-12-23",
  arrivalTime: "12:20",
  returnDate: "2027-01-01",
  takeoffTime: "13:20",
};

// Coordinates are from the Google Maps link on the official shop page.
export const pokemonCenter = {
  name: "香川寶可夢中心",
  englishName: "Pokémon Center KAGAWA",
  coordinates: [34.3422817, 134.0500608] satisfies [number, number],
  address: "高松市丸龜町 8-23・丸龜町 Green 東館 1F",
  location: "丸龜町商店街",
  hours: "10:00–20:00",
  website: "https://shop.pokemon.co.jp/en/shop/pokemoncenter-kagawa/",
  description: "在丸龜町 Green 東館 1F。",
  badge: { label: "景", className: "spot-badge" },
};

export interface PlaceBadge {
  label: string;
  className: string;
}

export interface ItineraryPlace {
  name: string;
  address: string;
  location: string;
  coordinates: [number, number];
  website: string;
  mapUrl?: string;
  ticket?: [label: string, url: string];
  description: string;
  badge: PlaceBadge;
}

const spotBadge: PlaceBadge = { label: "景", className: "spot-badge" };
const portBadge: PlaceBadge = { label: "港", className: "transit-badge" };
const stationBadge: PlaceBadge = { label: "站", className: "transit-badge" };
const airportBadge: PlaceBadge = { label: "機", className: "transit-badge" };

const tamamoPark: ItineraryPlace = {
  name: "玉藻公園（高松城跡）",
  address: "香川県高松市玉藻町2-1",
  location: "琴電高松築港站旁",
  coordinates: [34.35073514, 134.0509486],
  website: "https://www.my-kagawa.jp/point/285",
  ticket: [
    "官方開園時間與入園費",
    "https://www.city.takamatsu.kagawa.jp/kurashi/kurashi/shisetsu/park/tamamo/bunzai2018060.html",
  ],
  description: "可沿護城河看高松城跡與城櫓。",
  badge: spotBadge,
};

const dofuchiStrait: ItineraryPlace = {
  name: "迷路之町・土淵海峽",
  address: "香川県小豆郡土庄町甲",
  location: "土庄本町・永代橋",
  coordinates: [34.48585, 134.18695],
  website: "https://www.town.tonosho.kagawa.jp/kanko/sightseeing/581.html",
  description: "從迷路之町步行到永代橋，橋下是土淵海峽。",
  badge: spotBadge,
};

const zenigataLookout: ItineraryPlace = {
  name: "琴彈公園／錢形砂繪",
  address: "香川県観音寺市有明町",
  location: "象ヶ鼻錢形展望台",
  coordinates: [34.1338437, 133.6456115],
  website: "https://www.city.kanonji.kagawa.jp/soshiki/21/333.html",
  description: "從琴彈山展望台俯瞰有明濱的寬永通寶砂繪。",
  badge: spotBadge,
};

const kotohiragu: ItineraryPlace = {
  name: "金刀比羅宮",
  address: "香川県仲多度郡琴平町892-1",
  location: "御本宮",
  coordinates: [34.1840244, 133.8095133],
  website: "https://www.konpira.or.jp/articles/20200616_guide/article.htm",
  ticket: [
    "寶物館與共通票價",
    "https://www.konpira.or.jp/articles/20200629_treasure-house/article.htm",
  ],
  description: "由琴平參道步行上 785 階到御本宮。",
  badge: spotBadge,
};

const zentsujiTemple: ItineraryPlace = {
  name: "總本山善通寺",
  address: "香川県善通寺市善通寺町3-3-1",
  location: "善通寺境內",
  coordinates: [34.2263325, 133.7761791],
  website: "https://www.my-kagawa.jp/point/332/",
  ticket: ["寶物館與戒壇巡禮票價", "https://zentsuji.com/拝観時間・料金/"],
  description: "從南大門進寺，步行參觀金堂與五重塔。",
  badge: spotBadge,
};

const naoshimaPavilion: ItineraryPlace = {
  name: "直島 Pavilion",
  address: "香川県香川郡直島町宮ノ浦",
  location: "宮浦港旁",
  coordinates: [34.455975, 133.975416],
  website: "https://naoshima.net/zh_tw/art/art_miyanoura/",
  description: "抵達宮浦港後先看港邊的白色網格裝置。",
  badge: spotBadge,
};

const marugameCastle = {
  name: "丸龜城",
  address: "香川県丸亀市一番丁",
  location: "丸龜城天守周邊",
  coordinates: [34.2859887, 133.800375],
  website: "https://www.my-kagawa.jp/point/117/",
  ticket: [
    "天守官方觀覽票價",
    "https://www.city.marugame.lg.jp/site/castle/7454.html",
  ],
  mapUrl: "https://maps.app.goo.gl/aqSYJVvb56AYMzMP6",
  description: "可看石垣與天守，登城前確認本丸工程的通行公告。",
  badge: spotBadge,
} satisfies ItineraryPlace;

const savedAttractionBadge: PlaceBadge = {
  label: "存",
  className: "saved-attraction-badge",
};

export const savedAttractions = [
  {
    name: "栗林公園",
    address: "香川県高松市栗林町1-20-16",
    location: "高松市・星宇贈券適用",
    coordinates: [34.330496, 134.044366],
    website:
      "https://www.my-kagawa.jp/ritsuringarden/feature/ritsuringarden/guide/",
    ticket: [
      "栗林公園開園時間與入園資訊",
      "https://www.my-kagawa.jp/ritsuringarden/feature/ritsuringarden/guide/",
    ],
    description: "可用星宇贈券入園。若 12/29 粟島停航，可安排在這天。",
    badge: savedAttractionBadge,
  },
  {
    name: "香川聖誕市集 2026",
    address: "香川県高松市 サンポート高松多目的広場",
    location: "高松港・行程中 12/23–12/25 可前往",
    coordinates: [34.353018, 134.045946],
    website: "https://kagawa-christmas-market2026.com/",
    ticket: ["滑冰費用與預約", "https://kagawa-christmas-market2026.com/"],
    description:
      "2026/12/3–12/25 每日 15:00–21:00，17:00 點燈（日本時間）。免費入場，部分體驗另收費。可排在抵達高松當晚；花火只在指定日期施放，請看官網公告。",
    badge: savedAttractionBadge,
  },
  {
    name: "佛生山溫泉（天平湯）",
    address: "香川県高松市仏生山町乙114-5",
    location: "香川・高松市",
    coordinates: [34.2817992, 134.049321],
    website: "https://busshozan.com/",
    ticket: ["入浴費與營業時間", "https://busshozan.com/"],
    mapUrl: "https://maps.app.goo.gl/mP6rjmLJdfbJQV4H7",
    description: "從琴電佛生山站步行約 10 分鐘，有室內與露天浴池。",
    badge: savedAttractionBadge,
  },
  {
    name: "高屋神社本宮（天空鳥居）",
    address: "香川県観音寺市高屋町",
    location: "香川・觀音寺市",
    coordinates: [34.1607336, 133.654871],
    website: "https://www.city.kanonji.kagawa.jp/soshiki/21/13387.html",
    mapUrl: "https://maps.app.goo.gl/fshp3PdjWFHQCGfh6",
    description: "稻積山山頂的本宮，出發前可查官方交通與步道公告。",
    badge: savedAttractionBadge,
  },
  {
    name: "鷲羽山展望台",
    address: "岡山県倉敷市大畠",
    location: "岡山・倉敷市",
    coordinates: [34.4339769, 133.8144864],
    website: "https://www.okayama-kanko.jp/spot/detail_10430.html",
    mapUrl: "https://maps.app.goo.gl/aGWnuUTRjQK8YDvE8",
    description: "在瀨戶大橋岡山側，可眺望瀨戶內海。",
    badge: savedAttractionBadge,
  },
  {
    name: "父母濱（父母ヶ浜）",
    address: "香川県三豊市仁尾町仁尾乙273-1",
    location: "香川・三豐市",
    coordinates: [34.1909187, 133.6488583],
    website: "https://www.mitoyo-kanko.com/chn/chichibugahama/",
    mapUrl: "https://maps.app.goo.gl/Wcyb45PEhqj4Hr4J7",
    description: "想拍海面倒影，可先查退潮和日落時間。",
    badge: savedAttractionBadge,
  },
  {
    name: "飯野山（讚岐富士）",
    address: "香川県丸亀市・坂出市",
    location: "香川・丸龜市／坂出市",
    coordinates: [34.2742994, 133.8458149],
    website: "https://www.city.marugame.lg.jp/page/3063.html",
    mapUrl: "https://maps.app.goo.gl/YfsYj1KxMT112JXX8",
    description:
      "標記在山頂。圓錐形山體有「讚岐富士」之稱，登山入口可查官方地圖。",
    badge: savedAttractionBadge,
  },
] satisfies ItineraryPlace[];

export const slowpokePost: ItineraryPlace = {
  name: "呆呆獸郵筒（ヤドンのポスト）",
  address: "香川県高松市内町1-15",
  location: "高松中央郵便局門口",
  coordinates: [34.346406, 134.050533],
  website: "https://yadon.my-kagawa.jp/topics/post.php",
  description: "可拍照或寄明信片。郵筒在戶外，路過就能看到。",
  badge: { label: "郵", className: "slowpoke-post-badge" },
};

export const shikokuAquarium: ItineraryPlace = {
  name: "四國水族館",
  address: "香川県綾歌郡宇多津町浜一番丁4",
  location: "宇多津臨海公園・JR 宇多津站北口步行約 12 分鐘",
  coordinates: [34.3126414, 133.8079825],
  website: "https://shikoku-aquarium.jp/tc/",
  ticket: ["官方門票與購票方式", "https://shikoku-aquarium.jp/ticket/"],
  description: "官網營業時間 09:00–18:00（17:30 最後入館），成人 ¥2,600。",
  badge: { label: "水", className: "aquarium-badge" },
};

const shidoji: ItineraryPlace = {
  name: "志度寺",
  address: "香川県さぬき市志度1102",
  location: "JR 志度站步行約 10 分鐘",
  coordinates: [34.3236, 134.1796],
  website: "https://shidoji.or.jp/access/",
  description: "四國八十八箇所第 86 番札所，可看五重塔與仁王門。",
  badge: spotBadge,
};

const tonoshoPort: ItineraryPlace = {
  name: "土庄港",
  address: "香川県小豆郡土庄町甲6194-10",
  location: "小豆島渡輪進出港・環島起終點",
  coordinates: [34.4892, 134.1719],
  website: "https://www.shikokuferry.com/route2",
  description: "往返高松港的一般渡輪碼頭，單車可隨船上下。",
  badge: portBadge,
};

const osakaCastleStonePark: ItineraryPlace = {
  name: "大坂城殘石記念公園",
  address: "香川県小豆郡土庄町小海甲909-1",
  location: "小豆島北岸・道之驛",
  coordinates: [34.5339, 134.2421],
  website: "https://setouchivelo.jp/route/route-291/",
  description: "保留大阪城築城時期的採石遺跡，適合北岸途中休息補水。",
  badge: spotBadge,
};

const fukudaPort: ItineraryPlace = {
  name: "福田港",
  address: "香川県小豆郡小豆島町福田",
  location: "小豆島東北岸・午餐補給點",
  coordinates: [34.5428, 134.3444],
  website: "https://setouchivelo.jp/route/route-291/",
  description: "經大部抵達東北岸港口，短停看海與用餐後轉往東岸。",
  badge: portBadge,
};

const sakatePort: ItineraryPlace = {
  name: "坂手港（坂手／古江住宿區）",
  address: "香川県小豆郡小豆島町坂手",
  location: "小豆島東南岸・D4 終點與 D5 起點",
  coordinates: [34.4561, 134.3208],
  website: "https://bayresort-shodoshima.jp/access/",
  description: "環島第一天終點周邊，入住坂手／古江一帶。",
  badge: portBadge,
};

const marukinMuseum: ItineraryPlace = {
  name: "馬爾金醬油紀念館",
  address: "香川県小豆郡小豆島町苗羽甲1850",
  location: "醬油之鄉・09:00 開館",
  coordinates: [34.466965, 134.319195],
  website: "https://marukin.moritakk.com/kinenkan/",
  ticket: ["官方開館時間與入館費", "https://marukin.moritakk.com/kinenkan/"],
  description: "合掌造木造醬油廠改建的紀念館，12/29 起跨年休館。",
  badge: spotBadge,
};

const olivePark: ItineraryPlace = {
  name: "小豆島橄欖公園",
  address: "香川県小豆郡小豆島町西村甲1941-1",
  location: "小豆島南岸・道之驛",
  coordinates: [34.472886, 134.273674],
  website: "https://www.olive-pk.jp/",
  description: "希臘風車廣場與瀨戶內海景觀，園區有小段上坡。",
  badge: spotBadge,
};

const sudaPort: ItineraryPlace = {
  name: "須田港",
  address: "香川県三豊市詫間町須田",
  location: "粟島汽船乘船處",
  coordinates: [34.234, 133.652],
  website: "https://www.city.mitoyo.lg.jp/bunka/jikoku/5332.html",
  description: "由 JR 詫間站搭社區巴士抵達，轉乘渡輪前往粟島。",
  badge: portBadge,
};

const chichuMuseum: ItineraryPlace = {
  name: "地中美術館",
  address: "香川県香川郡直島町3449-1",
  location: "直島南岸・採預約入場制",
  coordinates: [34.4498, 133.9858],
  website: "https://benesse-artsite.jp/art/chichu.html",
  ticket: ["官方門票與時段預約", "https://benesse-artsite.jp/art/chichu.html"],
  description: "安藤忠雄設計的地下美術館，由宮浦港搭町營巴士轉接駁前往。",
  badge: spotBadge,
};

const kotohiraAirportBusStop: ItineraryPlace = {
  name: "JR 琴平站・機場巴士上車點",
  address: "香川県仲多度郡琴平町榎井864",
  location: "JR 琴平站前・琴空巴士",
  coordinates: [34.191903, 133.821294],
  website: "https://www.jr-shikoku.co.jp/renraku-bus/bus-sta-map/kotohira.html",
  description: "1/1 搭 09:45 琴空巴士，10:36 抵達高松機場。",
  badge: stationBadge,
};

const yakatazakiHotel: ItineraryPlace = {
  name: "オリビアン小豆島 夕陽ヶ丘ホテル",
  address: "香川県小豆郡土庄町屋形崎甲63-1",
  location: "小豆島屋形崎・第一晚住宿備選",
  coordinates: [34.519972, 134.221408],
  website: "https://olivean.com/access/",
  description: "從 KG-2 北岸主線轉入屋形崎。先與住宿確認單車停放與充電。",
  badge: spotBadge,
};

const takamatsuAirport: ItineraryPlace = {
  name: "高松機場",
  address: "香川県高松市香南町岡1312-7",
  location: "國際線返程起飛 13:20",
  coordinates: [34.218705, 134.018547],
  website: "https://www.takamatsu-airport.com/",
  description: "搭 09:45 琴空巴士預計 10:36 抵達航廈，辦理登機手續。",
  badge: airportBadge,
};

export const lids = {
  takamatsu: {
    n: "高松市",
    c: "34.338888,134.049052",
    img: "3f8606c250a83239f508571b1484d584_l.png",
    loc: "南新町商店街",
  },
  sanuki: {
    n: "讚岐市",
    c: "34.321305,134.173241",
    img: "2f6edaf36ce1857f7f8942cf0bac2b2c_l.png",
    loc: "JR志度站南口",
  },
  higashi: {
    n: "東香川市",
    c: "34.251174,134.333457",
    img: "55cd911fc9c25e0e8012891daa24946c_l.png",
    loc: "ひとの駅さんぼんまつ",
  },
  miki: {
    n: "三木町",
    c: "34.268586,134.134567",
    img: "5b76f33d2939d085b7b8877e4843b710_l.png",
    loc: "三木町役場",
  },
  ayagawaNew: {
    n: "綾川町・呆呆獸公園",
    c: "34.247395,133.9327735",
    img: "1ec34abda217efe011cff081f744466e_l.png",
    loc: "ヤドン公園",
  },
  ayagawa: {
    n: "綾川町・道之驛",
    c: "34.250399,133.917073",
    img: "97364ac57cfec00bae3532e5b86993e1_l.png",
    loc: "道の駅滝宮",
  },
  manno: {
    n: "滿濃町",
    c: "34.173339,133.871387",
    img: "f7183a39726aa627e14ad95fbeaf881f_l.png",
    loc: "かりんの丘公園",
  },
  kotohira: {
    n: "琴平町",
    c: "34.187735,133.819896",
    img: "a657921a86223c0d151c52658fad232b_l.png",
    loc: "金刀比羅宮參道旁",
  },
  zentsuji: {
    n: "善通寺市",
    c: "34.22531,133.7773",
    img: "c119928b9d5eaad8001359861af7ccad_l.png",
    loc: "南大門前にぎわい広場",
  },
  tadotsu: {
    n: "多度津町",
    c: "34.272282,133.757247",
    img: "2eeafabec505047777390acd55805848_l.png",
    loc: "JR多度津站旁",
  },
  sakaide: {
    n: "坂出市",
    c: "34.312992,133.856292",
    img: "c76924a522f5f4c6be3f7495f67175a3_l.png",
    loc: "JR坂出站南口",
  },
  utazu: {
    n: "宇多津町",
    c: "34.3134259,133.8075257",
    img: "46149907aafef8ebbb532d3adedfc0a6_l.png",
    loc: "宇多津臨海公園",
  },
  marugame: {
    n: "丸龜市",
    c: "34.292014,133.793951",
    img: "80456987ca2775b7af3dffce1efbf964_l.png",
    loc: "JR丸龜站巴士總站旁",
  },
  mitoyo: {
    n: "三豐市・粟島",
    c: "34.2687992,133.6322219",
    img: "b28655a215e13414ed57362a65800eef_l.png",
    loc: "粟島海洋記念館入口",
  },
  kanonji: {
    n: "觀音寺市",
    c: "34.125275,133.655211",
    img: "30dbde7fe8d7f8d0cae358eecebfe44b_l.png",
    loc: "大正橋Plaza／JR站旁",
  },
  tonosho: {
    n: "土庄町",
    c: "34.482694,134.187512",
    img: "4ce0a7a8695de3b57c977499c004ae68_l.png",
    loc: "迷路之町",
  },
  shodoshima: {
    n: "小豆島町",
    c: "34.4708542,134.2358695",
    img: "e898687780632f41f88293185dc187f9_l.png",
    loc: "小豆島ふるさと村",
  },
  naoshima: {
    n: "直島町",
    c: "34.455827,133.975492",
    img: "a110919f47d4cf2b904ebc498d449df2_l.png",
    loc: "直島Pavilion旁",
  },
};
export const G = (c: string) => `https://maps.google.com/?q=${c}`;
const D = (o: string, d: string, w = "") =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(o)}&destination=${encodeURIComponent(d)}&travelmode=transit${w ? `&waypoints=${encodeURIComponent(w)}` : ""}`;
export const shodoshimaCycling = "https://setouchivelo.jp/route/route-291/";
export const shodoshimaGpx =
  "https://setouchivelo.jp/wp/wp-content/uploads/2024/02/" +
  encodeURIComponent("香川県【KG-2】小豆島一周ルート.gpx");
const tonoshoFerry = "https://www.shikokuferry.com/route2";
const takamatsuBikeRental = "https://bicyclerental.jp/en/area/kagawa/7/lineup/";
const airlineVouchers =
  "https://media.starlux-airlines.com/takamatsu/index.html";
const kotohiraAirportTimetable = "https://kinkuubus.com/R5-12/";
const konpiraNewYearTrain =
  "https://www.jr-shikoku.co.jp/03_news/press/assets/2026/10/22/20261022%2001.pdf#page=2";
export const days: Day[] = [
  {
    t: "抵達高松",
    bike: "可選。高松站地下、玉藻公園西、丸龜町和瓦町都有站。只走今天的商店街路線，步行即可。",
    night: "高松・1面",
    h: "先取得主角與官方周邊",
    sub: `日本時間 ${bookedTrip.arrivalTime} 抵達高松機場。下午進市區放行李，步行經呆呆獸郵筒、寶可夢中心，再到南新町收井蓋。`,
    stops: [
      {
        title: "台中國際機場領星宇贈券",
        m: "JX300 出發前 3 小時，在星宇報到櫃檯出示護照與機票資料，以手機掃描 QR Code 或感應 NFC，登入並完成問卷。到日本後開啟手機票券供驗證。",
        links: [["星宇台中—高松贈券活動辦法", airlineVouchers]],
      },
      {
        title: "高松機場 → 高松市區",
        m: "12/23 的機場利木津巴士可搭 13:20（機場 2 號站牌），13:55 到瓦町、14:10 到 JR 高松站。這段可用星宇贈券的機場巴士去程。入境或提領行李較久就搭下一班。",
        links: [
          [
            "琴電巴士｜高松站方向時刻表",
            "https://www.kotoden.co.jp/publichtm/bus/limousine/2012/pdf/20261201nobori.pdf",
          ],
        ],
      },
      {
        title: "玉藻公園（高松城跡）",
        place: tamamoPark,
        attraction: true,
        m: "放好行李後先走護城河與城跡。12 月依高松市公告 17:00 閉園，若進城較晚就直往寶可夢中心。",
        links: [["導航", G("玉藻公園")]],
        optional: true,
      },
      {
        title: slowpokePost.name,
        m: `從玉藻公園往丸龜町商店街途中，順路停在${slowpokePost.location}。${slowpokePost.description}`,
        place: slowpokePost,
        attraction: true,
        links: [
          ["香川縣觀光協會資訊", slowpokePost.website],
          ["導航", G(slowpokePost.coordinates.join(","))],
        ],
      },
      {
        title: pokemonCenter.englishName,
        place: pokemonCenter,
        attraction: true,
        m: `${pokemonCenter.address}；官方目前標示每日${pokemonCenter.hours}。`,
        links: [
          ["官方店舖頁", pokemonCenter.website],
          ["導航", G(pokemonCenter.coordinates.join(","))],
        ],
      },
      { lid: "takamatsu", m: "井蓋在南新町商店街，鄰近瓦町站。" },
      {
        title: "市區烏龍麵",
        m: "白天可選松下製麵所／うどんバカ一代；晚歸可查鶴丸或しんぺいうどん，仍以當日營業為準。",
        optional: true,
      },
    ],
    tip: "住宿建議選JR高松站—高松港或瓦町一帶；前者利於JR與離島，後者利於琴電與逛街。",
    field:
      "PTT近年回報：高松市區名店多為早開早收；宵夜型店較少，別把所有烏龍麵都留到晚上。",
  },
  {
    t: "直島",
    bike: "照原行程搭島內巴士和接駁車最容易配合美術館預約。若要順遊本村，可考慮宮浦港的島上租車店。",
    night: "高松・1面",
    h: "港邊戶外藝術與地中美術館",
    sub: "高松港往返宮浦港；井蓋就在港口周邊，不需要先搭島內巴士。",
    stops: [
      {
        title: "高松港 → 宮浦港",
        m: "普通渡輪建議搭 08:12，09:02 到宮浦。船票先到先得，提早到港。",
        links: [
          [
            "四國汽船｜高松港往返宮浦港",
            "https://shikokukisen.com/takamatsu-miyanoura-ferry-unko/",
          ],
        ],
      },
      {
        title: naoshimaPavilion.name,
        place: naoshimaPavilion,
        attraction: true,
        m: naoshimaPavilion.description,
      },
      { lid: "naoshima", m: "在直島 Pavilion 旁收井蓋。" },
      {
        title: "地中美術館",
        m: "若搭 08:12 渡輪，可預約 11:00–12:30 之間入場。搭町營巴士到つつじ荘，再轉場內接駁。",
        place: chichuMuseum,
        attraction: true,
        links: [["直島交通", "https://naoshima.net/ja/planning/"]],
      },
      {
        title: "宮浦港 → 高松港",
        m: "以 14:20 普通渡輪回高松為目標，17:00 為備案。出發前核對當日運航。",
      },
    ],
    tip: "先查 12/24 地中美術館餘票，再確定直島日期。若約不到，可改到本村散步，再搭車回宮浦港。",
  },
  {
    t: "綾川＋小豆島環島①",
    bike: "上午搭琴電並步行，回高松取車，午後搭一般渡輪把單車帶到小豆島。",
    night: "小豆島・屋形崎・2面",
    h: "上午逛綾川，下午從土庄騎到屋形崎",
    sub: `從土庄港沿 KG-2 北岸主線先騎約 ${shodoshimaTonoshoToYakatazakiKm} 公里，住宿的短程繞路另計。`,
    cyclingTrack: shodoshimaTonoshoToYakatazaki,
    stops: [
      {
        lid: "ayagawaNew",
        attraction: "呆呆獸公園",
        m: "早上在呆呆獸公園看造型遊具、收井蓋，再步行約 1.5 公里到瀧宮道之驛。",
      },
      {
        lid: "ayagawa",
        attraction: "瀧宮道之驛",
        m: "在道の駅滝宮收第二面井蓋，再搭琴電回高松。",
      },
      {
        title: "回高松取環島單車",
        m: "預約 12/25 午前取車、12/27 傍晚還車，確認取車時段、電輔車充電器與最晚還車時間。可先問高松飯店是否能寄放兩晚的大行李。",
        links: [["高松 Giant 租車", takamatsuBikeRental]],
      },
      {
        title: "高松港 → 土庄港",
        m: "搭 13:40 一般渡輪，14:40 抵達。旅客使用星宇贈券，帶車請提早到港向售票窗口確認自行車加價與購票方式，自行車依現場順序上船。",
        place: tonoshoPort,
        links: [["官方渡輪時刻與票價", tonoshoFerry]],
      },
      {
        title: "屋形崎入住",
        m: "日落前只騎到屋形崎。先確認第一晚的單車停放、電輔車充電與晚餐。如果取車或搭船較晚，就住土庄港附近，隔天從土庄出發。",
        place: yakatazakiHotel,
        links: [["夕陽ヶ丘ホテル交通", yakatazakiHotel.website]],
      },
    ],
    tip: "平日高松 15:10 發船為危險品指定班次，一般旅客不可搭乘。若錯過 13:40，下一班可搭 16:10，17:10 到土庄後可直接入住港邊。",
  },
  {
    t: "小豆島環島② 北岸與東岸",
    bike: "沿用昨天的車，出發前確認風雨、道路狀況、輪胎與電輔車電量。",
    night: "小豆島・坂手／古江",
    h: "屋形崎 → 大部 → 福田 → 坂手",
    sub: `從屋形崎接回 KG-2，主線約 ${shodoshimaYakatazakiToSakateKm} 公里，最高海拔約 ${shodoshimaYakatazakiToSakateMaxElevation} 公尺。若前一晚住土庄港附近，需加回約 ${shodoshimaTonoshoToYakatazakiKm} 公里。`,
    cyclingTrack: shodoshimaYakatazakiToSakate,
    stops: [
      {
        title: "大坂城殘石記念公園",
        m: "從屋形崎沿北岸騎到公園，看大阪城築城留下的採石遺跡，在這裡休息並補水。",
        place: osakaCastleStonePark,
        attraction: true,
        links: [["導航", G("道の駅 大坂城残石記念公園")]],
      },
      {
        title: "福田海岸・福田港",
        m: "經大部到福田，短停看海、吃自備午餐，再依官方 GPX 騎東岸到坂手。出發前帶足水和補給。",
        place: fukudaPort,
        attraction: "福田海岸・福田港",
        links: [
          ["導航", G("小豆島 福田港")],
          ["官方環島路線", shodoshimaCycling],
          ["下載完整 KG-2 GPX", shodoshimaGpx],
        ],
      },
      {
        title: "坂手／古江入住",
        m: "目標 16:00 前抵達。先確認住宿的單車停放、電輔車充電與晚餐安排。",
        place: sakatePort,
        links: [
          [
            "ベイリゾートホテル小豆島停車資訊",
            "https://bayresort-shodoshima.jp/access/",
          ],
        ],
      },
    ],
    tip: "若預報強風或持續降雨，出發前先和租車店調整，再徒步搭船、改用島內巴士走南岸。",
  },
  {
    t: "小豆島環島③ 南岸與西岸",
    bike: "沿用昨天的車。橄欖公園、ふるさと村和土庄港有共享車站，若改成短程騎乘可查 App。",
    night: "高松・2面",
    h: "坂手 → 橄欖公園 → ふるさと村 → 土庄",
    sub: `KG-2 主線約 ${shodoshimaSouthAndWestKm} 公里，最高海拔約 ${shodoshimaSouthAndWestMaxElevation} 公尺。沿南岸走醬油之鄉，再循西岸回土庄港，景點與井蓋繞路另計。`,
    cyclingTrack: shodoshimaSouthAndWest,
    stops: [
      {
        title: "醬油之鄉・馬爾金醬油紀念館",
        m: "從坂手沿灣岸往草壁途中參觀醬油工廠舊倉庫。紀念館 09:00 開館，已公告 12/29 起跨年休館。",
        place: marukinMuseum,
        attraction: true,
      },
      {
        title: "小豆島橄欖公園",
        m: "上坡進風車廣場拍照，在公園停約 30 分鐘，再往ふるさと村。",
        place: olivePark,
        attraction: true,
        links: [["導航", G("道の駅 小豆島オリーブ公園")]],
      },
      {
        lid: "shodoshima",
        m: "在道の駅小豆島ふるさと村停車收第一面井蓋。",
      },
      { lid: "tonosho", m: "到土庄本町收第二面。停好車，步行進迷路之町。" },
      {
        title: "迷路之町・土淵海峽",
        place: dofuchiStrait,
        attraction: true,
        m: "收完井蓋後短走老街與海峽，再沿環島線經小瀨、四海回土庄港。",
        links: [
          [
            "土庄町導覽",
            "https://www.town.tonosho.kagawa.jp/gyosei/soshiki/shoko/4/3/511.html",
          ],
        ],
      },
      {
        title: "土庄港 → 高松港",
        m: "以 15:45 一般渡輪為目標，16:45 回到高松。旅客出示星宇贈券的船票回程，單車向窗口確認加價。16:30 的船到高松已是 17:30，只在能趕上已約定的還車時間時使用。",
        place: tonoshoPort,
        links: [
          ["官方渡輪時刻與票價", tonoshoFerry],
          ["官方環島路線", shodoshimaCycling],
          ["下載完整 KG-2 GPX", shodoshimaGpx],
        ],
      },
    ],
    tip: "若進度落後，收完土庄本町的井蓋就直回土庄港，省略迷路之町和西岸最後一段。",
  },
  {
    t: "東讚鐵道日",
    bike: "以鐵道為主。三本松站旁有共享車，但井蓋可步行到。志度和三木按原行程步行接車即可。",
    night: "高松・3面",
    h: "JR一路向東，再用琴電收尾",
    sub: "三本松與志度都靠JR；三木町則由琴電長尾線學園通站步行。",
    stops: [
      { lid: "higashi", m: "JR三本松站步行前往。" },
      { lid: "sanuki", m: "就在JR志度站南口。" },
      {
        title: "志度寺",
        m: "從 JR 志度站步行約 10 分鐘。看五重塔與仁王門後，從琴電志度站搭車回瓦町。",
        place: shidoji,
        attraction: true,
        links: [
          ["寺方交通", "https://shidoji.or.jp/access/"],
          ["導航", G("志度寺")],
        ],
      },
      {
        title: "志度 → 瓦町 → 學園通",
        m: "從琴電志度線回瓦町，轉長尾線；轉乘時預留緩衝。",
      },
      { lid: "miki", m: "學園通站步行至三木町役場。" },
    ],
    tip: "若後三天想減少折返，可在回高松拿行李後移到丸龜住宿，12/31 再到琴平。",
    route: D("JR高松站", "三木町役場", "ひとの駅さんぼんまつ|JR志度站|志度寺"),
  },
  {
    t: "粟島＋觀音寺",
    bike: "按原行程搭船、巴士和 JR。粟島海洋記念館與觀音寺井蓋都可從港口或車站步行到。",
    night: "高松・2面",
    h: "全程最需要精準銜接的一天",
    sub: "JR詫間站 → 社區巴士 → 須田港 → 粟島；回到本島後再搭JR到觀音寺。",
    stops: [
      {
        title: "高松 → JR詫間 → 須田港",
        m: "12/29 走詫間線。先確認去回船與接駁；12/30、31 改行年末班表。",
        place: sudaPort,
        links: [
          [
            "社區巴士",
            "https://www.city.mitoyo.lg.jp/kurashi/kotsu/11697.html",
          ],
          ["粟島汽船", "https://www.city.mitoyo.lg.jp/bunka/jikoku/5332.html"],
        ],
      },
      {
        lid: "mitoyo",
        attraction: "粟島海洋記念館",
        m: "從粟島港步行約 5 分鐘到粟島海洋記念館。收井蓋後看舊海員學校的木造校舍外觀，再回港搭船。",
      },
      {
        title: "須田港 → JR詫間 → JR觀音寺",
        m: "回程巴士若無法銜接，可在須田港預約計程車到詫間站。",
      },
      { lid: "kanonji", m: "大正橋Plaza前，JR觀音寺站步行約1分鐘。" },
      {
        title: "琴彈公園／錢形砂繪",
        place: zenigataLookout,
        attraction: true,
        m: "只有回程銜接充裕才從觀音寺站加搭計程車；不要影響返高松列車。",
        optional: true,
      },
    ],
    tip: "先確認往返船與接駁，再決定是否去錢形砂繪展望台。若粟島停航，可改成觀音寺，或用星宇贈券逛栗林公園。",
    field:
      "PTT實旅提醒：高屋神社天空鳥居接駁有人數限制，熱門日可能提早售罄，且道路施工或季節會停駛；本方案不把它當成必達點。父母濱則需潮汐與預約回程交通，另列為替代行程。",
  },
  {
    t: "滿濃＋善通寺＋多度津",
    bike: "滿濃用預約計程車，善通寺、多度津搭 JR 並步行。",
    night: "高松・3面",
    h: "滿濃收井蓋，下午逛善通寺",
    sub: "從琴平預約計程車往返滿濃，再搭 JR 到善通寺與多度津。",
    stops: [
      {
        title: "高松 → 琴平",
        m: "搭琴電或 JR 到琴平，和預約的司機會合，先確認往返時間。",
      },
      {
        lid: "manno",
        m: "到かりんの丘公園收井蓋。固定公車銜接有限，先預約琴平到公園的往返計程車。",
      },
      {
        title: "JR琴平 → JR善通寺",
        m: "善通寺井蓋從車站步行約18分鐘；原市民巴士已於2024年3月底廢止。",
      },
      {
        lid: "zentsuji",
        m: "在南大門前にぎわい広場收井蓋。",
      },
      {
        title: "總本山善通寺",
        place: zentsujiTemple,
        attraction: true,
        m: "從井蓋旁的南大門進寺，沿金堂與五重塔散步，離開後步行回 JR 站。",
        links: [["香川縣觀光資訊", "https://www.my-kagawa.jp/point/332/"]],
      },
      {
        title: "釜あげうどん 長田 in 香の香",
        m: "店家公告 12/30 起年末休業，當天可從善通寺周邊的麵店挑午餐。",
        links: [
          [
            "長田 in 香の香｜年末營業公告",
            "https://www.kanoka.jp/new/2026-10-05-140306.html",
          ],
        ],
        optional: true,
      },
      {
        lid: "tadotsu",
        m: "時間充裕再到 JR 多度津站旁收井蓋，轉車空檔可看車站北側展示的蒸汽機車。",
        optional: true,
      },
    ],
    route: D("琴電琴平站", "JR高松站", "總本山善通寺|JR多度津站"),
  },
  {
    t: "四國水族館＋金刀比羅宮跨年",
    bike: "宇多津站到水族館步行約 12 分鐘。下午搭 JR 到琴平，晚上步行上御本宮。",
    night: "琴平・4面",
    h: "上午逛水族館，晚上在金刀比羅宮參拜",
    sub: "經坂出、宇多津與丸龜前往琴平。下午先入住門前町住宿，跨年前步行參拜。",
    stops: [
      { lid: "sakaide", m: "出JR坂出站南口即達。" },
      {
        lid: "utazu",
        m: "從 JR 宇多津站北口步行到臨海公園，先收井蓋再進水族館。海ホタル室內設施跨年休館。",
      },
      {
        title: shikokuAquarium.name,
        m: `建議 09:30–11:30，先看「綿津見之景」與水母區，再到海豚池看 11:00 場，節目以當日公告為準。${shikokuAquarium.description}`,
        place: shikokuAquarium,
        attraction: true,
        links: [
          ["繁中官網", shikokuAquarium.website],
          ["營業時間", "https://shikoku-aquarium.jp/schedule/"],
          ["海豚表演時刻", "https://shikoku-aquarium.jp/attraction/"],
          ["導航", G(shikokuAquarium.coordinates.join(","))],
        ],
      },
      {
        title: "本格手打うどん おか泉",
        m: "宇多津人氣店；PTT旅記曾遇約30人排隊但翻桌快。是否前往依排隊與列車時間決定。",
        links: [["導航", G("本格手打うどん おか泉")]],
        optional: true,
      },
      { lid: "marugame", m: "JR丸龜站旁。" },
      {
        title: "丸龜城",
        place: marugameCastle,
        attraction: true,
        m: "午餐後視時間由車站步行看石垣與天守。2026 年 12 月起本丸有鋪面工程，登城當天先確認通行公告。",
        links: [
          [
            "丸龜市工程公告",
            "https://www.city.marugame.lg.jp/site/castle/47717.html",
          ],
          ["導航", marugameCastle.mapUrl],
        ],
        optional: true,
      },
      {
        title: "丸龜／宇多津 → 琴平住宿",
        m: "搭 JR 往琴平，依班次在多度津轉乘。下午先到琴平寄行李、吃飯與休息。",
        place: kotohiraAirportBusStop,
      },
      {
        lid: "kotohira",
        m: "下午在琴平先收井蓋，晚上輕裝走參道。",
      },
      {
        title: "金刀比羅宮跨年參拜",
        m: "從表參道走 785 階到御本宮，為人潮與排隊預留時間。神社已公告 12/31 除夜祭，跨夜開門時段請查本屆公告。初詣後步行回琴平住宿。",
        place: kotohiragu,
        attraction: true,
        links: [
          ["金刀比羅宮參拜指南", kotohiragu.website],
          [
            "金刀比羅宮年度行事",
            "https://www.konpira.or.jp/articles_2026/20260225_annual-events/article.html",
          ],
          ["JR 四國初詣臨時列車", konpiraNewYearTrain],
        ],
      },
    ],
    tip: "水族館後以去琴平入住為主。丸龜城與排隊麵店擇一或省略。若住回高松，JR 琴平站有 01:40、04:26 的初詣臨時回程車。",
    route: D(
      "JR高松站",
      "JR琴平站",
      "JR坂出站|宇多津臨海公園|四国水族館|JR丸亀站",
    ),
  },
  {
    t: "琴平 → 高松機場",
    bike: "早餐後退房，步行到 JR 琴平站前搭琴空巴士。",
    night: null,
    h: "從琴平直達高松機場",
    sub: `日本時間 ${bookedTrip.takeoffTime} 從高松機場起飛。預計 10:36 抵達航廈。`,
    stops: [
      {
        title: "JR 琴平站前 → 高松機場",
        m: "1/1 在 JR 琴平站前搭 09:45 琴空巴士，10:36 抵達。琴空巴士琴平線列在星宇贈券的適用路線內，若去程已用琴電巴士，領券時先確認同一張券能否分搭兩家業者。",
        place: kotohiraAirportBusStop,
        links: [
          ["琴空巴士｜2027 年 1 月時刻表", kotohiraAirportTimetable],
          ["星宇台中—高松贈券活動辦法", airlineVouchers],
        ],
      },
      {
        title: "高松機場",
        m: "預留約 2 小時 44 分辦理報到與登機。若改住高松，可搭 09:41 從 JR 高松站 3 號站牌出發的琴電利木津巴士，10:26 抵達。",
        place: takamatsuAirport,
        links: [
          [
            "琴電巴士｜機場方向時刻表",
            "https://www.kotoden.co.jp/publichtm/bus/limousine/2012/pdf/20261201kudari-1.pdf",
          ],
        ],
      },
    ],
  },
];

export type LidId = keyof typeof lids;

export interface Stop {
  lid?: LidId;
  title?: string;
  m: string;
  place?: ItineraryPlace;
  attraction?: true | string;
  links?: [label: string, url: string][];
  optional?: boolean;
}

export function getStopAttractionName(stop: Stop) {
  return stop.attraction === true ? stop.place?.name : stop.attraction;
}

export interface Day {
  t: string;
  bike: string;
  night: string | null;
  h: string;
  sub: string;
  stops: Stop[];
  tip?: string;
  field?: string;
  route?: string;
  cyclingTrack?: [number, number][];
}

export type PrepPart = string | { text: string; url: string };

const busTimetable = "https://www.city.mitoyo.lg.jp/kurashi/kotsu/11697.html";
const awashimaFerry = "https://www.city.mitoyo.lg.jp/bunka/jikoku/5332.html";

export const prepItems: PrepPart[][] = [
  [
    "確認年末年始的 ",
    {
      text: "JR",
      url: "https://www.jr-shikoku.co.jp/01_trainbus/jikoku/index.html",
    },
    "、",
    {
      text: "琴電",
      url: "https://www.kotoden.co.jp/publichtm/kotoden/eg/train.html",
    },
    "、",
    { text: "社區巴士", url: busTimetable },
    "與離島船班（",
    { text: "粟島", url: awashimaFerry },
    "、",
    { text: "小豆島", url: "https://shodoshima.or.jp/access/" },
    "、",
    { text: "直島", url: "https://shikokukisen.com/routes/" },
    "）",
  ],
  ["預約 12/30 琴平往返かりんの丘公園的計程車"],
  [
    "出發日報到時領取 ",
    { text: "星宇台中—高松贈券", url: airlineVouchers },
    "，確認去回分搭琴電與琴空巴士的用法",
  ],
  [
    "訂 12/31 琴平住宿，確認 ",
    { text: "金刀比羅宮", url: "https://www.konpira.or.jp/" },
    " 跨夜參拜時段與 ",
    { text: "元旦琴空巴士", url: kotohiraAirportTimetable },
  ],
  [
    "先排定",
    { text: "粟島", url: awashimaFerry },
    "日，確認",
    { text: "巴士", url: busTimetable },
    "與",
    { text: "船", url: awashimaFerry },
    "的完整回程鏈",
  ],
  ["確認 12/24 地中美術館開館與預約餘票"],
  ["下載離線地圖並截圖18面座標"],
  ["準備現金：部分巴士、渡輪或高速船未必支援IC卡"],
  [
    "預約 ",
    { text: "小豆島環島單車", url: takamatsuBikeRental },
    "，確認 12/25 午前取車、12/27 傍晚還車、充電器，以及 ",
    {
      text: "坂手／古江",
      url: "https://bayresort-shodoshima.jp/access/",
    },
    " 與 ",
    { text: "屋形崎", url: yakatazakiHotel.website },
    " 兩晚住宿的單車停放與充電",
  ],
  [
    "下載 ",
    { text: "小豆島環島 GPX", url: shodoshimaGpx },
    "，出發前確認 ",
    { text: "高松—土庄渡輪", url: tonoshoFerry },
    " 和 ",
    {
      text: "道路通行規制",
      url: "https://www.pref.kagawa.lg.jp/douro/tuukoukisei/tuukoukisei.html",
    },
  ],
];
