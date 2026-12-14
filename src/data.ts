export const imgBase = "https://local.pokemon.jp/img/p/manhole/";
export const manholeOfficialList =
  "https://local.pokemon.jp/manhole/kagawa.html";

export function getPhotoAttribution(
  photoUrl: string,
  fallbackWebsite?: string,
): { label: string; url: string } {
  const commonsMatch = photoUrl.match(
    /\/wikipedia\/commons\/thumb\/[^/]+\/[^/]+\/([^/]+)\//,
  );
  if (commonsMatch) {
    return {
      label: "Wikimedia Commons",
      url: `https://commons.wikimedia.org/wiki/File:${commonsMatch[1]}`,
    };
  }
  if (photoUrl.startsWith(imgBase)) {
    return {
      label: "Pokémon Local Acts",
      url: manholeOfficialList,
    };
  }
  return {
    label: "官方網站",
    url: fallbackWebsite ?? photoUrl,
  };
}
export const bookedTrip = {
  departure: "2026-12-23",
  arrivalTime: "12:20",
  returnDate: "2027-01-01",
  takeoffTime: "13:20",
};

export function getTripDate(dayIndex: number): Date {
  const date = new Date(bookedTrip.departure);
  date.setUTCDate(date.getUTCDate() + dayIndex);
  return date;
}

// Coordinates are from the Google Maps link on the official shop page.
export const pokemonCenter = {
  name: "香川寶可夢中心",
  englishName: "Pokémon Center KAGAWA",
  coordinates: [34.3422817, 134.0500608] satisfies [number, number],
  address: "高松市丸龜町 8-23・丸龜町 Green 東館 1F",
  location: "丸龜町商店街",
  hours: "10:00–20:00",
  website: "https://shop.pokemon.co.jp/en/shop/pokemoncenter-kagawa/",
  photo:
    "https://shop.pokemon.co.jp/en/shop/pokemoncenter-kagawa/images/mv-pokemoncenter-kagawa-001.webp",
  description: "在丸龜町 Green 東館 1F。",
  badge: { label: "景", className: "spot-badge" },
};

export interface PlaceBadge {
  label: string;
  className: string;
}

export type PilgrimageId =
  "shikoku86" | "sanuki1" | "shodoshima58" | "shikoku68_69" | "shikoku75";

export interface ItineraryPlace {
  name: string;
  address: string;
  location: string;
  coordinates: [number, number];
  website: string;
  mapUrl?: string;
  photo?: string;
  ticket?: [label: string, url: string];
  description: string;
  badge: PlaceBadge;
  goshuin?: {
    kind: "shrine" | "temple";
    pilgrimage?: PilgrimageId;
  };
}

export function placeKey(
  place: Pick<ItineraryPlace, "coordinates" | "badge">,
): string {
  return `${place.coordinates[0]},${place.coordinates[1]}:${place.badge.className}`;
}

const spotBadge: PlaceBadge = { label: "景", className: "spot-badge" };
const hotelBadge: PlaceBadge = { label: "宿", className: "hotel-badge" };
const portBadge: PlaceBadge = { label: "港", className: "transit-badge" };
const stationBadge: PlaceBadge = { label: "站", className: "transit-badge" };
const airportBadge: PlaceBadge = { label: "機", className: "transit-badge" };

const tamamoPark: ItineraryPlace = {
  name: "玉藻公園（高松城跡）",
  address: "香川県高松市玉藻町2-1",
  location: "琴電高松築港站旁",
  coordinates: [34.35073514, 134.0509486],
  website: "https://www.my-kagawa.jp/point/285",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Takamatsu_castle09s3872.jpg/330px-Takamatsu_castle09s3872.jpg",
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
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Dofuchi-kaikyou_Strait.jpg/330px-Dofuchi-kaikyou_Strait.jpg",
  description: "從迷路之町步行到永代橋，橋下是土淵海峽。",
  badge: spotBadge,
};

const yokaiMuseum: ItineraryPlace = {
  name: "妖怪美術館（迷路のまち）",
  address: "香川県小豆郡土庄町甲398",
  location: "土庄本町・09:00–18:00（最終受付 17:30，週三休）",
  coordinates: [34.484556, 134.186528],
  website: "https://meipam.net/",
  photo: "https://meipam.net/assets/images/ogp.png",
  ticket: ["官網開館日曆與 WEB 預售票（省 ¥400）", "https://meipam.net/"],
  description:
    "位於迷路之町古民家群，共 01–04 號館，搭配手機語音導覽步行巡館約 60–90 分。現場大人 ¥2,900／WEB 預售 ¥2,500（12 月舉辦「妖怪詣」冬季企劃，12/27 週日非公休日，出發前仍建議確認開館日曆）。",
  badge: spotBadge,
};

const tamuraShrine: ItineraryPlace = {
  name: "田村神社（讚岐國一宮）",
  address: "香川県高松市一宮町286-1",
  location: "琴電一宮站步行約 10 分（佛生山站下一站）",
  coordinates: [34.286528, 134.027278],
  website: "https://tamurajinja.com/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Tamura_shrine20220820_1.jpg/500px-Tamura_shrine20220820_1.jpg",
  description:
    "讚岐國一宮，ホトカミ香川人氣御朱印神社，限定與彩色御朱印種類豐富。授與所多開至 16:30–17:00，若想順遊建議排在去佛生山溫泉前。",
  badge: spotBadge,
  goshuin: { kind: "shrine", pilgrimage: "sanuki1" },
};

const saikojiTemple: ItineraryPlace = {
  name: "西光寺（小豆島第 58 番）",
  address: "香川県小豆郡土庄町甲200",
  location: "土庄本町・迷路之町（妖怪美術館步行 1–2 分）",
  coordinates: [34.483056, 134.187278],
  website: "https://shodoshima88.com/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Saikoji_Tonosho_Kagawa_pref_Japan01s3.jpg/500px-Saikoji_Tonosho_Kagawa_pref_Japan01s3.jpg",
  description:
    "小豆島八十八所第 58 番靈場，朱紅三重塔為迷路之町地標，就在妖怪美術館與土庄町井蓋旁。本堂納經所提供手寫御朱印與精緻剪紙御朱印。",
  badge: spotBadge,
  goshuin: { kind: "temple", pilgrimage: "shodoshima58" },
};

const jinneinKanonji: ItineraryPlace = {
  name: "神惠院・觀音寺（四國第 68・69 番）",
  address: "香川県観音寺市八幡町1-2-7",
  location: "琴彈公園旁（JR 觀音寺站車程約 5 分）",
  coordinates: [34.1345, 133.647528],
  website: "https://www.my-kagawa.jp/point/256/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Kannonzi_01.jpg/500px-Kannonzi_01.jpg",
  description:
    "四國八十八所罕見的「一寺二靈場」，同境內納經所可一次領取第 68 番神惠院與第 69 番觀音寺兩座御朱印，就位在錢形砂繪琴彈公園旁。",
  badge: spotBadge,
  goshuin: { kind: "temple", pilgrimage: "shikoku68_69" },
};

const takinomiyaTenmangu: ItineraryPlace = {
  name: "瀧宮天滿宮",
  address: "香川県綾歌郡綾川町滝宮1314",
  location: "琴電瀧宮站步行約 5 分（道の駅滝宮旁）",
  coordinates: [34.249642, 133.919111],
  website: "https://takinomiyatenmangu.com/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Takinomiya_tenmangu.jpg/500px-Takinomiya_tenmangu.jpg",
  description:
    "菅原道真曾任讚岐國司時的官舍遺跡，距琴電瀧宮站與道の駅滝宮（綾川②井蓋）步行約 5 分，可順遊參拜並領取書置御朱印。",
  badge: spotBadge,
  goshuin: { kind: "shrine" },
};

const zenigataLookout: ItineraryPlace = {
  name: "琴彈公園／錢形砂繪",
  address: "香川県観音寺市有明町",
  location: "象ヶ鼻錢形展望台",
  coordinates: [34.1338437, 133.6456115],
  website: "https://www.city.kanonji.kagawa.jp/soshiki/21/333.html",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Zenigata_sunae.jpeg/500px-Zenigata_sunae.jpeg",
  description: "從琴彈山展望台俯瞰有明濱的寬永通寶砂繪。",
  badge: spotBadge,
};

const kotohiragu: ItineraryPlace = {
  name: "金刀比羅宮",
  address: "香川県仲多度郡琴平町892-1",
  location: "御本宮",
  coordinates: [34.1840244, 133.8095133],
  website: "https://www.konpira.or.jp/articles/20200616_guide/article.htm",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Kotohira-gu01s.jpg/500px-Kotohira-gu01s.jpg",
  ticket: [
    "寶物館與共通票價",
    "https://www.konpira.or.jp/articles/20200629_treasure-house/article.htm",
  ],
  description: "由琴平參道步行上 785 階到御本宮。",
  badge: spotBadge,
  goshuin: { kind: "shrine" },
};

const zentsujiTemple: ItineraryPlace = {
  name: "總本山善通寺",
  address: "香川県善通寺市善通寺町3-3-1",
  location: "善通寺境內",
  coordinates: [34.2263325, 133.7761791],
  website: "https://www.my-kagawa.jp/point/332/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Zentuji20220412_1a.jpg/330px-Zentuji20220412_1a.jpg",
  ticket: ["寶物館與戒壇巡禮票價", "https://zentsuji.com/拝観時間・料金/"],
  description: "從南大門進寺，步行參觀金堂與五重塔。",
  badge: spotBadge,
  goshuin: { kind: "temple", pilgrimage: "shikoku75" },
};

const naoshimaPavilion: ItineraryPlace = {
  name: "直島 Pavilion",
  address: "香川県香川郡直島町宮ノ浦",
  location: "宮浦港旁",
  coordinates: [34.455975, 133.975416],
  website: "https://naoshima.net/zh_tw/art/art_miyanoura/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Naoshima_Pavilion_2.jpg/500px-Naoshima_Pavilion_2.jpg",
  description: "抵達宮浦港後先看港邊的白色網格裝置。",
  badge: spotBadge,
};

const redPumpkin: ItineraryPlace = {
  name: "赤かぼちゃ（紅南瓜・草間彌生）",
  address: "香川県香川郡直島町2249-49",
  location: "直島・宮浦港碼頭旁（常設戶外作品・免費）",
  coordinates: [34.455972, 133.973806],
  website:
    "https://setouchi-artfest.jp/tw/artworks/detail/eb4b590a-7f2b-4fe7-ba24-c3fade979a1f",
  photo: "https://naoshima.net/wp-content/uploads/2015/09/artmiyanoura-05.jpg",
  description:
    "草間彌生代表作《紅南瓜》，就在宮浦港渡輪碼頭旁步行 1 分鐘處。戶外常設作品全年免費參觀，可走進南瓜內部拍照，距直島 Pavilion 與呆呆獸井蓋步行約 2 分鐘。",
  badge: spotBadge,
};

const marugameCastle = {
  name: "丸龜城",
  address: "香川県丸亀市一番丁",
  location: "丸龜城天守周邊",
  coordinates: [34.2859887, 133.800375],
  website: "https://www.my-kagawa.jp/point/117/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Marugame_Castle01.jpg/500px-Marugame_Castle01.jpg",
  ticket: [
    "天守官方觀覽票價",
    "https://www.city.marugame.lg.jp/site/castle/7454.html",
  ],
  mapUrl: "https://maps.app.goo.gl/aqSYJVvb56AYMzMP6",
  description: "可看石垣與天守，登城前確認本丸工程的通行公告。",
  badge: spotBadge,
} satisfies ItineraryPlace;

const busshozanOnsen: ItineraryPlace = {
  name: "佛生山溫泉（天平湯）",
  address: "香川県高松市仏生山町乙114-5",
  location: "琴電佛生山站步行約 10 分鐘",
  coordinates: [34.2817992, 134.049321],
  website: "https://busshozan.com/",
  photo: "https://busshozan.com/images/1.jpg",
  ticket: ["入浴費與營業時間", "https://busshozan.com/"],
  mapUrl: "https://maps.app.goo.gl/mP6rjmLJdfbJQV4H7",
  description:
    "平日 11:00–24:00（最終受付 23:00，週二公休），有室內與露天浴池。從栗林公園站搭琴電琴平線直達佛生山站很順路。",
  badge: spotBadge,
};

const ritsurinGarden: ItineraryPlace = {
  name: "栗林公園",
  address: "香川県高松市栗林町1-20-16",
  location: "高松市・星宇贈券適用（12 月 07:00–17:00）",
  coordinates: [34.330496, 134.044366],
  website:
    "https://www.my-kagawa.jp/ritsuringarden/feature/ritsuringarden/guide/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Ritsurin.JPG/330px-Ritsurin.JPG",
  ticket: [
    "栗林公園開園時間與入園資訊",
    "https://www.my-kagawa.jp/ritsuringarden/feature/ritsuringarden/guide/",
  ],
  description:
    "國家特別名勝庭園，可用星宇贈券入園。D1 抵達栗林公園前放完行李即可就近散步，12 月開園至 17:00。",
  badge: spotBadge,
};

const hotelSunshineTakamatsu: ItineraryPlace = {
  name: "ホテルサンシャイン高松",
  address: "香川県高松市藤塚町3-17-15",
  location: "JR 栗林站步行約 1 分鐘",
  coordinates: [34.332702, 134.053054],
  website: "https://www.t-palace.co.jp/sp/sunshine/",
  photo: "https://www.t-palace.co.jp/sp/sunshine/images/top/main_01.jpg",
  description: "12/23–12/25 住宿。",
  badge: hotelBadge,
};

const bayResortShodoshima: ItineraryPlace = {
  name: "ベイリゾートホテル小豆島",
  address: "香川県小豆郡小豆島町古江乙16-3",
  location: "小豆島古江・坂手港周邊",
  coordinates: [34.461711, 134.316035],
  website: "https://bayresort-shodoshima.jp/access/",
  photo: "https://bayresort-shodoshima.jp/images/home/img_main.jpg",
  description: "12/25–12/27 住宿。",
  badge: hotelBadge,
};

const kotoriKotohira: ItineraryPlace = {
  name: "コトリ コワーキング＆ホステル琴平",
  address: "香川県仲多度郡琴平町720-15",
  location: "金刀比羅宮表參道旁・JR 琴平站步行約 6 分",
  coordinates: [34.187539, 133.819254],
  website: "https://www.kotori-japan.com/",
  photo: "https://www.kotori-japan.com/assets/img/home/slider_1.webp",
  description: "12/27–1/1 住宿。",
  badge: hotelBadge,
};

const edionYoumeTown: ItineraryPlace = {
  name: "ゆめタウン高松（EDION 免稅家電＋UNIQLO 大型店）",
  address: "香川県高松市三条町608-1（南館 1F EDION／東館 3F UNIQLO）",
  location: "高松市・10:00–21:00（皆免稅・琴電三條站步行約 10 分）",
  coordinates: [34.31698, 134.04152],
  website: "https://search.edion.co.jp/e_store/spot/detail?code=0000000450",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Youme_Town_Takamatsu_20201226.jpg/500px-Youme_Town_Takamatsu_20201226.jpg",
  description:
    "南館 1F 為 EDION 免稅家電（家電、3C、美容儀、Apple 專櫃），東館 3F 為中四國最大級免稅 UNIQLO 大型店（含 UTme!），1F 另有販售呆呆獸娃娃的 KIDDY LAND。註：AEON MALL 高松的 UNIQLO 已於 2026/2/28 歇業。",
  badge: spotBadge,
};

const montbellTakamatsu: ItineraryPlace = {
  name: "AEON MALL 高松（mont-bell＋Workman Colors）",
  address: "香川県高松市香西本町1-1 イオンモール高松",
  location: "高松市・10:00–21:00（mont-bell 附 Outlet／免稅）",
  coordinates: [34.3521798, 134.005583],
  website: "https://store.montbell.jp/search/shop.php?shop_no=618887",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/AEON_MALL_Takamatsu_20201212.jpg/500px-AEON_MALL_Takamatsu_20201212.jpg",
  description:
    "1F 為附設 Factory Outlet 與免稅服務的 mont-bell 高松店，同商場內亦有 Workman Colors イオンモール高松店。由 JR 高松站 9 號站牌或琴電高松築港站 1 號站牌搭公車約 20 分鐘，商場亦設 HELLO CYCLING 站點。",
  badge: spotBadge,
};

const kagawaChristmasMarket: ItineraryPlace = {
  name: "香川聖誕市集 2026",
  address: "香川県高松市 サンポート高松多目的広場",
  location: "高松港・行程中 12/23–12/25 可前往",
  coordinates: [34.353018, 134.045946],
  website: "https://kagawa-christmas-market2026.com/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/070426_Sunport-Takamatsu_Takamatsu_Kagawa_pref_Japan01s.jpg/330px-070426_Sunport-Takamatsu_Takamatsu_Kagawa_pref_Japan01s.jpg",
  ticket: ["滑冰費用與預約", "https://kagawa-christmas-market2026.com/"],
  description:
    "2026/12/3–12/25 每日 15:00–21:00，17:00 點燈（日本時間）。免費入場，部分體驗另收費；花火只在指定日期施放，請看官網公告。",
  badge: spotBadge,
};

const takayaShrine: ItineraryPlace = {
  name: "高屋神社本宮（天空鳥居）",
  address: "香川県観音寺市高屋町",
  location: "香川・觀音寺市",
  coordinates: [34.1607336, 133.654871],
  website: "https://www.city.kanonji.kagawa.jp/soshiki/21/13387.html",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Takayazinzya_01.jpg/500px-Takayazinzya_01.jpg",
  mapUrl: "https://maps.app.goo.gl/fshp3PdjWFHQCGfh6",
  description: "稻積山山頂的本宮，出發前可查官方交通與步道公告。",
  badge: spotBadge,
  goshuin: { kind: "shrine" },
};

const washuzanLookout: ItineraryPlace = {
  name: "鷲羽山展望台",
  address: "岡山県倉敷市大畠",
  location: "岡山・倉敷市（瀨戶大橋岡山側）",
  coordinates: [34.4339769, 133.8144864],
  website: "https://www.okayama-kanko.jp/spot/detail_10430.html",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Mount_Washu_-_Looking_at_the_Seto_Inland_Sea.jpg/500px-Mount_Washu_-_Looking_at_the_Seto_Inland_Sea.jpg",
  mapUrl: "https://maps.app.goo.gl/aGWnuUTRjQK8YDvE8",
  description: "在瀨戶大橋岡山側，可眺望瀨戶內海。",
  badge: spotBadge,
};

const chichibugahama: ItineraryPlace = {
  name: "父母濱（父母ヶ浜）",
  address: "香川県三豊市仁尾町仁尾乙273-1",
  location: "香川・三豐市",
  coordinates: [34.1909187, 133.6488583],
  website: "https://www.mitoyo-kanko.com/chn/chichibugahama/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Titibugahama_01.jpg/330px-Titibugahama_01.jpg",
  mapUrl: "https://maps.app.goo.gl/Wcyb45PEhqj4Hr4J7",
  description: "想拍海面倒影，可先查退潮和日落時間。",
  badge: spotBadge,
};

const iinoYama: ItineraryPlace = {
  name: "飯野山（讚岐富士）",
  address: "香川県丸亀市・坂出市",
  location: "香川・丸龜市／坂出市",
  coordinates: [34.2742994, 133.8458149],
  website: "https://www.city.marugame.lg.jp/page/3063.html",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Iinoyama%28sanukihuji%29.jpg/500px-Iinoyama%28sanukihuji%29.jpg",
  mapUrl: "https://maps.app.goo.gl/YfsYj1KxMT112JXX8",
  description:
    "標記在山頂。圓錐形山體有「讚岐富士」之稱，登山入口可查官方地圖。",
  badge: spotBadge,
};

const ritsurinan: ItineraryPlace = {
  name: "かがわ物産館 栗林庵",
  address: "香川県高松市栗林町1-20-16",
  location: "高松市（栗林公園東門旁）",
  coordinates: [34.329737, 134.045763],
  website: "https://www.ritsurinan.jp/",
  photo: "https://ritsurinan.itembox.cloud/item/img_ogp.jpg",
  description:
    "香川縣產伴手禮與「うどん県×ヤドン」聯名商品專門店，也是 2026 呆呆獸集章方形章點。11–1 月 09:00–17:00 無休。",
  badge: spotBadge,
};

const yashimaSummit: ItineraryPlace = {
  name: "屋島（山上／やしまーる）",
  address: "香川県高松市屋島東町1784-6",
  location: "高松市（屋島山上）",
  coordinates: [34.3593518, 134.1025828],
  website: "https://www.yashima-navi.jp/jp/yashimaru/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/%E6%B5%B7%E4%B8%8A%E3%81%8B%E3%82%89%E3%81%AE%E5%B1%8B%E5%B3%B6.JPG/500px-%E6%B5%B7%E4%B8%8A%E3%81%8B%E3%82%89%E3%81%AE%E5%B1%8B%E5%B3%B6.JPG",
  description:
    "俯瞰高松市區與瀨戶內海多島美的熔岩台地與交流設施，2026 呆呆獸集章圓形章點（週二公休）。",
  badge: spotBadge,
};

const angelRoad: ItineraryPlace = {
  name: "エンジェルロード（天使之路）",
  address: "香川県小豆郡土庄町甲24-92",
  location: "小豆島土庄町",
  coordinates: [34.478995, 134.188748],
  website: "https://www.town.tonosho.kagawa.jp/kanko/kanko/732.html",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Angel_Road.jpg/500px-Angel_Road.jpg",
  description: "一天兩次乾潮時浮現的沙道，離土庄港很近，出發前請查官方潮汐表。",
  badge: spotBadge,
};

const kankakei: ItineraryPlace = {
  name: "寒霞渓（寒霞溪纜車山頂站）",
  address: "香川県小豆郡小豆島町神懸通乙168",
  location: "小豆島・冬季 08:30–16:30（每 12 分一班）",
  coordinates: [34.515639, 134.300639],
  website: "https://www.kankakei.co.jp/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/201211Kankakei_Shodoshima_Kagawa_pref_Japan08s3.jpg/500px-201211Kankakei_Shodoshima_Kagawa_pref_Japan08s3.jpg",
  ticket: ["寒霞溪纜車冬季營運與票價", "https://www.kankakei.co.jp/"],
  description:
    "日本三大溪谷之一，冬季（12/21–3/20）營運 08:30–16:30、大人往返 ¥2,160／單程 ¥1,200。纜車山頂站設 2026 呆呆獸集章圓形章點（強風惡劣天候可能停駛）。",
  badge: spotBadge,
};

const twentyFourEyes: ItineraryPlace = {
  name: "二十四の瞳映画村（二十四之瞳映畫村）",
  address: "香川県小豆郡小豆島町田浦甲931",
  location: "小豆島南岸・09:00–17:00（冬季大人 ¥850）",
  coordinates: [34.445778, 134.285417],
  website: "https://24hitomi.or.jp/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/201211_Twenty-four_eyes07s3.jpg/500px-201211_Twenty-four_eyes07s3.jpg",
  ticket: ["官方開園時間與門票", "https://24hitomi.or.jp/"],
  description:
    "保留昭和木造校舍與室內展館的電影主題園區，12 月正常營業，可作為寒霞溪遇強風停駛時的室內友善公車備案。",
  badge: spotBadge,
};

const theatron: ItineraryPlace = {
  name: "さぬき市野外音楽広場 テアトロン",
  address: "香川県さぬき市鴨庄1-20",
  location: "讚岐市（大串自然公園內）",
  coordinates: [34.367125, 134.207153],
  website: "https://sanuki-kanko.jp/spot/post-16.html",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Theatron.jpg/500px-Theatron.jpg",
  description: "大串自然公園內面向瀨戶內海的古希臘風格圓形劇場，徒步免費散策。",
  badge: spotBadge,
};

const tsudaMatsubara: ItineraryPlace = {
  name: "道の駅 津田の松原",
  address: "香川県さぬき市津田町津田103-3",
  location: "讚岐市（國道 11 號）",
  coordinates: [34.287721, 134.252666],
  website: "https://www.sk-michinoeki.jp/ekis/ka02",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/R011-452.jpg/500px-R011-452.jpg",
  description:
    "位於縣立公園「琴林公園」內的道之驛，物產中心設 2026 呆呆獸集章圓形章點（09:00–17:00，元旦休）。",
  badge: spotBadge,
};

const sansyuIdutsu: ItineraryPlace = {
  name: "讃州井筒屋敷",
  address: "香川県東かがわ市引田2163",
  location: "東香川市（引田）",
  coordinates: [34.2276376, 134.4034141],
  website: "https://sansyuidutsuyashiki.com/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Idutsu_yashiki02s3200.jpg/500px-Idutsu_yashiki02s3200.jpg",
  description:
    "江戶時代釀造商家改建的觀光設施，可體驗和三盆押模，設 2026 呆呆獸集章圓形章點（週三及年末年始休館）。",
  badge: spotBadge,
};

const setoOhashiPark: ItineraryPlace = {
  name: "瀬戸大橋記念公園",
  address: "香川県坂出市番の州緑町6-13",
  location: "坂出市",
  coordinates: [34.3500177, 133.825466],
  website: "https://www.setoohhashi.com/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/%E7%80%AC%E6%88%B8%E5%A4%A7%E6%A9%8B%E8%A8%98%E5%BF%B5%E5%85%AC%E5%9C%92.JPG/500px-%E7%80%AC%E6%88%B8%E5%A4%A7%E6%A9%8B%E8%A8%98%E5%BF%B5%E5%85%AC%E5%9C%92.JPG",
  description:
    "位於瀨戶大橋橋腳的綜合公園，館內展示大橋資料與海景（週一公休）。",
  badge: spotBadge,
};

const mannoNationalPark: ItineraryPlace = {
  name: "国営讃岐まんのう公園",
  address: "香川県仲多度郡まんのう町吉野4243-12",
  location: "滿濃町",
  coordinates: [34.166878, 133.879831],
  website: "https://sanukimannopark.jp/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Manoukpark_Open_space_with_grass201505.jpg/500px-Manoukpark_Open_space_with_grass201505.jpg",
  description:
    "約 16:30 點燈。成人接駁單程 ¥500，門票 ¥450，計程車另計。接駁抵達時間可能因塞車延後。12/29–1/1 休園。中央案內所有呆呆獸集章圓形章，晚間能否蓋章請在入園時詢問。",
  badge: spotBadge,
};

const unpenjiRopeway: ItineraryPlace = {
  name: "雲辺寺ロープウェイ（雲辺寺山頂公園）",
  address: "香川県観音寺市大野原町丸井1974-57",
  location: "觀音寺市",
  coordinates: [34.056281, 133.7085],
  website: "https://www.shikoku-cable.co.jp/unpenji/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Unpenji_ropeway.jpg/500px-Unpenji_ropeway.jpg",
  description:
    "搭纜車登頂看天空鞦韆與山頂公園，全年無休，山麓站設 2026 呆呆獸集章圓形章點（往返纜車大人 ¥2,200）。",
  badge: spotBadge,
};

const marugamePlazaHotel: ItineraryPlace = {
  name: "丸亀プラザホテル（ヤドンのお宿）",
  address: "香川県丸亀市塩飽町50-3",
  location: "丸龜市",
  coordinates: [34.28933, 133.79487],
  website: "https://www.marugame-ph.co.jp/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Marugame_Castle01.jpg/500px-Marugame_Castle01.jpg",
  description:
    "離丸龜城步行約 10 分鐘，設有「ヤドンのお宿」呆呆獸主題房，大廳供住客蓋 2026 集章方形章。",
  badge: spotBadge,
};

const kotosankaku: ItineraryPlace = {
  name: "ことひら温泉 琴参閣（ヤドンのお宿）",
  address: "香川県仲多度郡琴平町685-11",
  location: "琴平町",
  coordinates: [34.189612, 133.81749],
  website: "https://kotosankaku.jp/",
  photo: "https://kotosankaku.jp/ogp.jpg",
  description:
    "離金刀比羅宮參道步行約 5 分鐘的溫泉旅館，設有和洋室「ヤドンのお宿」主題房，大廳供住客蓋 2026 集章方形章。",
  badge: spotBadge,
};

export const savedAttractions: ItineraryPlace[] = [];

export const slowpokePost: ItineraryPlace = {
  name: "呆呆獸郵筒（ヤドンのポスト）",
  address: "香川県高松市内町1-15",
  location: "高松中央郵便局門口",
  coordinates: [34.346406, 134.050533],
  website: "https://yadon.my-kagawa.jp/topics/post.php",
  photo: "https://yadon.my-kagawa.jp/images/ogp.jpg",
  description: "可拍照或寄明信片。郵筒在戶外，路過就能看到。",
  badge: { label: "郵", className: "slowpoke-post-badge" },
};

export const shikokuAquarium: ItineraryPlace = {
  name: "四國水族館",
  address: "香川県綾歌郡宇多津町浜一番丁4",
  location: "宇多津臨海公園・JR 宇多津站北口步行約 12 分鐘",
  coordinates: [34.3126414, 133.8079825],
  website: "https://shikoku-aquarium.jp/tc/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Shikoku_Aquarium3.jpg/500px-Shikoku_Aquarium3.jpg",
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
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Sidoji20210416_1.jpg/330px-Sidoji20210416_1.jpg",
  description: "四國八十八箇所第 86 番札所，可看五重塔與仁王門。",
  badge: spotBadge,
  goshuin: { kind: "temple", pilgrimage: "shikoku86" },
};

const takamatsuPort: ItineraryPlace = {
  name: "高松港",
  address: "香川県高松市サンポート1-1",
  location: "直島・小豆島渡輪乘船處（JR 高松站步行約 5 分）",
  coordinates: [34.3536, 134.0487],
  website: "https://www.shikokuferry.com/route2",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Sunport-Takamatsu01s3200.jpg/500px-Sunport-Takamatsu01s3200.jpg",
  description:
    "【往直島・宮浦港 一般渡輪（50 分・單程 ¥680／來回 ¥1,360）】08:12、10:14、12:40、15:35、18:05\n【往小豆島・土庄港 一般渡輪（60 分・單程 ¥700／星宇贈券適用）】06:25、07:20、08:02、09:00、10:00、10:40、11:35、12:45、13:40、（15:10 平日危險品不可搭）、16:10、17:20、17:50、18:50、20:20",
  badge: portBadge,
};

const miyanouraPort: ItineraryPlace = {
  name: "宮浦港（直島）",
  address: "香川県香川郡直島町宮ノ浦",
  location: "直島玄關港・往返高松港渡輪碼頭",
  coordinates: [34.4563, 133.9752],
  website: "https://shikokukisen.com/takamatsu-miyanoura/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Naoshima_Pavilion_2.jpg/500px-Naoshima_Pavilion_2.jpg",
  description:
    "【回高松港 一般渡輪（60 分・單程 ¥680）】07:00、09:07、11:30、14:20、17:00（高速船僅 06:45、08:40、19:45）。出碼頭旁即直島 Pavilion 與人孔蓋。",
  badge: portBadge,
};

const tonoshoPort: ItineraryPlace = {
  name: "土庄港（小豆島）",
  address: "香川県小豆郡土庄町甲6194-10",
  location: "小豆島渡輪進出港・橄欖巴士樞紐",
  coordinates: [34.4892, 134.1719],
  website: "https://www.shikokuferry.com/route2",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Tonosho_port02s3200.jpg/330px-Tonosho_port02s3200.jpg",
  description:
    "【回高松港 一般渡輪（60 分・單程 ¥700／星宇贈券適用）】06:36、07:35、08:35、09:25、10:20、11:25、12:20、13:55、14:45、15:45、16:30、17:30、18:40、19:30、20:10。可轉乘飯店預約免費接駁巴士或小豆島橄欖巴士。",
  badge: portBadge,
};

const marukinMuseum: ItineraryPlace = {
  name: "馬爾金醬油紀念館",
  address: "香川県小豆郡小豆島町苗羽甲1850",
  location: "醬油之鄉・09:00 開館",
  coordinates: [34.466965, 134.319195],
  website: "https://marukin.moritakk.com/kinenkan/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/Hishio-no-sato_Shodo_Island_Kagawa_pref_Japan00s5.jpg/330px-Hishio-no-sato_Shodo_Island_Kagawa_pref_Japan00s5.jpg",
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
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Shodoshima_Olive_Park_Shodo_Island_Japan20s3.jpg/330px-Shodoshima_Olive_Park_Shodo_Island_Japan20s3.jpg",
  description: "希臘風車廣場與瀨戶內海景觀，園區有小段上坡。",
  badge: spotBadge,
};

const sudaPort: ItineraryPlace = {
  name: "須田港",
  address: "香川県三豊市詫間町須田",
  location: "粟島汽船乘船處（往返粟島約 15 分）",
  coordinates: [34.234, 133.652],
  website: "https://www.city.mitoyo.lg.jp/bunka/jikoku/5332.html",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Awashima_Kagawa.jpg/500px-Awashima_Kagawa.jpg",
  description:
    "由 JR 詫間站搭三豐市社區巴士（詫間線）抵達，轉乘粟島汽船渡輪往返粟島（單程約 15 分，現金購票；出發前查官方當日時刻表）。",
  badge: portBadge,
};

const chichuMuseum: ItineraryPlace = {
  name: "地中美術館",
  address: "香川県香川郡直島町3449-1",
  location: "直島南岸・採預約入場制",
  coordinates: [34.4498, 133.9858],
  website: "https://benesse-artsite.jp/art/chichu.html",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/150505_Chichu_Art_Museum_Naoshima_Island_Kagawa_pref_Japan01s3.jpg/330px-150505_Chichu_Art_Museum_Naoshima_Island_Kagawa_pref_Japan01s3.jpg",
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
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Kotohira-station-building.jpg/500px-Kotohira-station-building.jpg",
  description: "D5–D9 住宿據點。1/1 搭 09:45 琴空巴士，10:36 抵達高松機場。",
  badge: stationBadge,
};

const takamatsuAirportArrival: ItineraryPlace = {
  name: "高松機場（抵達）",
  address: "香川県高松市香南町岡1312-7",
  location: `國際線抵達 ${bookedTrip.arrivalTime}・2 號站牌搭利木津巴士`,
  coordinates: [34.218705, 134.018547],
  website: "https://www.takamatsu-airport.com/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/TakamatsuKukou01.jpg/500px-TakamatsuKukou01.jpg",
  description:
    "12/23 抵達高松機場，於 2 號站牌搭琴電利木津巴士前往「栗林公園前」。",
  badge: airportBadge,
};

const takamatsuAirport: ItineraryPlace = {
  name: "高松機場",
  address: "香川県高松市香南町岡1312-7",
  location: "國際線返程起飛 13:20",
  coordinates: [34.218705, 134.018547],
  website: "https://www.takamatsu-airport.com/",
  photo:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/TakamatsuKukou01.jpg/500px-TakamatsuKukou01.jpg",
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
export const transitDirections = (origin: string, destination: string) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=transit`;
export const shodoshimaCycling = "https://setouchivelo.jp/route/route-291/";
export const shodoshimaGpx =
  "https://setouchivelo.jp/wp/wp-content/uploads/2024/02/" +
  encodeURIComponent("香川県【KG-2】小豆島一周ルート.gpx");
const tonoshoFerry = "https://www.shikokuferry.com/route2";
const naoshimaFerry = "https://shikokukisen.com/takamatsu-miyanoura/";
const shodoshimaOliveBus = "https://www.shodoshima-olive-bus.com/dia/";
const airlineVouchers =
  "https://media.starlux-airlines.com/takamatsu/index.html";
const kotohiraAirportTimetable = "https://kinkuubus.com/R5-12/";
const konpiraNewYearTrain =
  "https://www.jr-shikoku.co.jp/03_news/press/assets/2026/10/22/20261022%2001.pdf#page=2";
export const days: Day[] = [
  {
    t: "抵達高松",
    bike: "可選。栗林公園、高松站地下、玉藻公園西、丸龜町和瓦町都有站。只走今天的商店街路線，步行或搭琴電即可。",
    night: "ホテルサンシャイン高松・1面",
    h: "先逛栗林公園，再收主角與官方周邊",
    sub: `日本時間 ${bookedTrip.arrivalTime} 抵達高松機場。下午搭機場巴士到栗林公園附近放行李，趁天黑前用星宇贈券逛栗林公園，傍晚往市區收郵筒、寶可夢中心與南新町井蓋。`,
    transit: [
      "13:20–13:48｜高松機場 2 號站牌 → 琴電利木津巴士「栗林公園前」（星宇贈券）→ 步行約 10–12 分放行李",
      "14:15–16:00｜步行約 12 分逛栗林公園（星宇贈券・17:00 閉園）",
      "16:00–18:00｜琴電琴平線（栗林公園→瓦町，約 5 分）→ 步行串聯郵筒、寶可夢中心（20:00）、南新町井蓋",
      "18:15–20:30｜JR 高松站 9 號站牌公車（約 20 分）往返 AEON MALL 高松（21:00）→ 琴電／JR 回飯店",
    ],
    stops: [
      {
        title: "台中國際機場領星宇贈券",
        m: "JX300 出發前 3 小時，在星宇報到櫃檯出示護照與機票資料，以手機掃描 QR Code 或感應 NFC，登入並完成問卷。到日本後開啟手機票券供驗證。",
        links: [["星宇台中—高松贈券活動辦法", airlineVouchers]],
      },
      {
        transitAnchor: "airport-limousine",
        title: "高松機場 → 栗林公園附近",
        place: takamatsuAirportArrival,
        m: "12/23 搭機場 2 號站牌的琴電利木津巴士（如 13:20 發車），往市區沿途會停靠「栗林公園前」（車程約 28 分鐘）再往瓦町（13:55）與 JR 高松站（14:10）。這段可用星宇贈券的機場巴士去程；入境或提領行李較久就搭下一班。",
        links: [
          [
            "琴電巴士｜高松站方向時刻表",
            "https://www.kotoden.co.jp/publichtm/bus/limousine/2012/pdf/20261201nobori.pdf",
          ],
        ],
      },
      {
        title: `${hotelSunshineTakamatsu.name}（先放行李）`,
        place: hotelSunshineTakamatsu,
        m: "抵達後先放行李（JR 栗林站步行約 1 分鐘、步行約 12 分鐘可達栗林公園）。",
        links: [
          ["飯店官網", hotelSunshineTakamatsu.website],
          ["導航", G(hotelSunshineTakamatsu.coordinates.join(","))],
        ],
      },
      {
        title: ritsurinGarden.name,
        place: ritsurinGarden,
        attraction: true,
        m: "D1 行程最寬裕，下機場巴士放完行李即可趁 14:15–16:00 趁天黑前用星宇贈券入園散步（12 月 07:00–17:00）。若入境較晚，也可改排隔天 D2 一早 07:30 散步。",
        links: [
          ["栗林公園入園資訊", ritsurinGarden.website],
          ["導航", G(ritsurinGarden.coordinates.join(","))],
        ],
      },
      {
        title: ritsurinan.name,
        place: ritsurinan,
        attraction: true,
        m: ritsurinan.description,
        links: [
          ["栗林庵官網", ritsurinan.website],
          ["導航", G(ritsurinan.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        transitAnchor: "ritsurin-to-town",
        title: "玉藻公園（高松城跡）",
        place: tamamoPark,
        attraction: true,
        m: "12 月 17:00 閉園，若逛完栗林公園已接近傍晚可直接略過，前往郵筒與寶可夢中心。",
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
        transitAnchor: "aeon-outbound",
        title: montbellTakamatsu.name,
        place: montbellTakamatsu,
        attraction: true,
        m: "逛完市區後搭公車前往 AEON MALL 高松（營業至 21:00），一次逛完 mont-bell（1F，含 Outlet 與免稅）與 Workman Colors，剛好在前往小豆島與跨年寒流前補齊保暖防風裝備。",
        links: [
          ["mont-bell 高松店官網", montbellTakamatsu.website],
          [
            "Workman 香川店舖查詢",
            "https://www.workman.co.jp/store/pref/kagawa",
          ],
          ["導航", G(montbellTakamatsu.coordinates.join(","))],
        ],
      },
      {
        transitAnchor: "aeon-return",
        title: "市區烏龍麵",
        m: "白天可選松下製麵所／うどんバカ一代；晚歸可查鶴丸或しんぺいうどん，仍以當日營業為準。晚上若想逛聖誕市集，高松港場地開放至 21:00。",
        optional: true,
      },
      {
        title: kagawaChristmasMarket.name,
        place: kagawaChristmasMarket,
        attraction: true,
        m: kagawaChristmasMarket.description,
        links: [
          ["香川聖誕市集官網", kagawaChristmasMarket.website],
          ["導航", G(kagawaChristmasMarket.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        title: yashimaSummit.name,
        place: yashimaSummit,
        attraction: true,
        m: yashimaSummit.description,
        links: [
          ["やしまーる官網", yashimaSummit.website],
          ["導航", G(yashimaSummit.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        transitAnchor: "city-to-hotel",
        title: `${hotelSunshineTakamatsu.name}（入住）`,
        place: hotelSunshineTakamatsu,
        attraction: true,
        m: "返回ホテルサンシャイン高松休息。",
        links: [
          ["飯店官網", hotelSunshineTakamatsu.website],
          ["導航", G(hotelSunshineTakamatsu.coordinates.join(","))],
        ],
      },
    ],
    tip: "12/23–25 連住ホテルサンシャイン高松（JR 栗林站步行約 1 分鐘），步行約 12 分鐘可達栗林公園，搭 JR 高德線或琴電都很方便。",
    field:
      "PTT近年回報：高松市區名店多為早開早收；宵夜型店較少，別把所有烏龍麵都留到晚上。",
  },
  {
    t: "東讚鐵道＋佛生山溫泉",
    bike: "以鐵道為主。三本松站旁有共享車，但井蓋可步行到。志度、三木與佛生山溫泉按原行程步行接車即可。",
    night: "ホテルサンシャイン高松・3面",
    h: "JR 向東收集東讚，上小豆島前先泡溫泉",
    sub: "上午走 JR 三本松與志度，下午轉琴電到三木町，傍晚順路搭琴電琴平線到佛生山溫泉泡湯，最後回栗林公園附近住宿。",
    transit: [
      "08:42–09:50｜JR 栗林 → JR 高德線普通車至三本松",
      "10:35–11:21｜JR 三本松 → JR 志度→ 步行 10 分逛志度寺",
      "12:30–13:40｜琴電志度 → 瓦町（約 30 分）→ 琴電長尾線至學園通（約 25 分）→ 步行 10 分至三木町役場（可買琴電一日券 ¥1,400）",
      "14:30–18:30｜學園通 → 瓦町 → 琴電琴平線至三條站（步行 10 分）逛ゆめタウン高松（EDION＋UNIQLO）",
      "18:30–21:20｜三條站 → 佛生山站（約 5 分）步行 10 分泡佛生山溫泉 → 琴電回栗林公園站返飯店",
    ],
    stops: [
      {
        title: `${hotelSunshineTakamatsu.name}（出發）`,
        place: hotelSunshineTakamatsu,
        m: "從ホテルサンシャイン高松出發，步行約 1 分鐘至 JR 栗林站搭 JR 高德線往東讚。",
        links: [
          ["飯店官網", hotelSunshineTakamatsu.website],
          ["導航", G(hotelSunshineTakamatsu.coordinates.join(","))],
        ],
      },
      {
        transitAnchor: "arrive-sanbonmatsu",
        lid: "higashi",
        m: "JR 三本松站步行前往。",
      },
      {
        transitAnchor: "arrive-shido",
        lid: "sanuki",
        m: "就在 JR 志度站南口。",
      },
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
        transitAnchor: "shido-to-gakuen",
        title: "志度 → 瓦町 → 學園通",
        m: "從琴電志度線回瓦町，轉長尾線；轉乘時預留緩衝。",
      },
      { lid: "miki", m: "學園通站步行至三木町役場。" },
      {
        transitAnchor: "arrive-sanjo",
        title: edionYoumeTown.name,
        place: edionYoumeTown,
        attraction: true,
        m: "收完三木町回瓦町後，搭琴電琴平線至三條站（步行約 10 分鐘）一次逛完 EDION 免稅家電（南館 1F）與中四國最大級 UNIQLO（東館 3F，皆免稅且開至 21:00），逛完再續搭往南一站到佛生山站泡溫泉。",
        links: [
          ["EDION ゆめタウン高松店官網", edionYoumeTown.website],
          [
            "UNIQLO ゆめタウン高松店查詢",
            "https://map.uniqlo.com/jp/ja/search?keyword=%E3%82%86%E3%82%81%E3%82%BF%E3%82%A6%E3%83%B3%E9%AB%98%E6%9D%BE",
          ],
          ["導航", G(edionYoumeTown.coordinates.join(","))],
        ],
      },
      {
        transitAnchor: "arrive-busshozan",
        title: busshozanOnsen.name,
        place: busshozanOnsen,
        attraction: true,
        m: "收完三木町回瓦町後，搭琴電琴平線到佛生山站（步行約 10 分鐘）泡湯放鬆，為隔天直島與小豆島暖身。12/24 週四平日營業至 24:00（最終受付 23:00），泡完搭琴電回飯店。",
        links: [
          ["佛生山溫泉官網", busshozanOnsen.website],
          [
            "導航",
            busshozanOnsen.mapUrl ?? G(busshozanOnsen.coordinates.join(",")),
          ],
        ],
      },
      {
        title: tamuraShrine.name,
        place: tamuraShrine,
        attraction: true,
        m: tamuraShrine.description,
        links: [
          ["田村神社官網", tamuraShrine.website],
          ["導航", G(tamuraShrine.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        title: sansyuIdutsu.name,
        place: sansyuIdutsu,
        attraction: true,
        m: sansyuIdutsu.description,
        links: [
          ["讃州井筒屋敷官網", sansyuIdutsu.website],
          ["導航", G(sansyuIdutsu.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        title: tsudaMatsubara.name,
        place: tsudaMatsubara,
        attraction: true,
        m: tsudaMatsubara.description,
        links: [
          ["道の駅 津田の松原官網", tsudaMatsubara.website],
          ["導航", G(tsudaMatsubara.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        title: theatron.name,
        place: theatron,
        attraction: true,
        m: theatron.description,
        links: [
          ["讚岐市觀光協會", theatron.website],
          ["導航", G(theatron.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        transitAnchor: "onsen-to-hotel",
        title: `${hotelSunshineTakamatsu.name}（續住）`,
        place: hotelSunshineTakamatsu,
        attraction: true,
        m: "返回ホテルサンシャイン高松休息。",
        links: [
          ["飯店官網", hotelSunshineTakamatsu.website],
          ["導航", G(hotelSunshineTakamatsu.coordinates.join(","))],
        ],
      },
    ],
    tip: "佛生山溫泉固定週二公休，12/24（四）正常營業。從瓦町搭琴電琴平線會經過栗林公園站再到佛生山站，若想先回飯店放東西再去泡湯也很順路。",
  },
  {
    t: "直島＋往小豆島",
    bike: "上午在直島搭島內巴士與接駁車；下午搭渡輪前往小豆島後轉乘飯店接駁或橄欖巴士，全程大眾運輸。",
    night: "ベイリゾートホテル小豆島・1面",
    h: "上午逛直島，下午從高松港搭渡輪前往ベイリゾートホテル小豆島",
    sub: "暫定先到直島收井蓋、參觀地中美術館，再經高松轉船前往土庄。美術館場次與 17:15 飯店接駁須先確認。",
    transit: [
      "07:20–07:50｜退房 → JR 栗林站搭 1 站至 JR 高松站（約 5 分）→ 步行 5 分至高松港寄放行李（或宅急便寄琴平）",
      "08:12–09:02｜高松港 → 宮浦港（四國汽船一般渡輪，50 分・來回 ¥1,360 現金）",
      "10:30～11:00 場次（暫定）｜地中美術館；回程 13:15 搭館方接駁，轉 13:26 町營巴士，13:41 抵宮浦港",
      "14:20–15:20｜宮浦港 → 高松港（一般渡輪 60 分）→ 領寄放行李",
      "16:10–17:10｜高松港 → 土庄港（四國渡輪一般渡輪 60 分・星宇贈券；備案 17:20）",
      "17:15–17:50｜暫定搭飯店接駁（17:10 渡輪抵港，須先向飯店確認 5 分鐘轉乘）",
    ],
    stops: [
      {
        title: `${hotelSunshineTakamatsu.name}（退房出發）`,
        place: hotelSunshineTakamatsu,
        m: "早上退房出發，搭琴電或 JR 前往高松港／JR 高松站寄放行李。",
        links: [
          ["飯店官網", hotelSunshineTakamatsu.website],
          ["導航", G(hotelSunshineTakamatsu.coordinates.join(","))],
        ],
      },
      {
        transitAnchor: "arrive-takamatsu-port",
        title: "高松港（寄放行李・08:12 往直島）",
        place: takamatsuPort,
        attraction: true,
        m: "將大行李寄放於高松港碼頭或 JR 高松站置物櫃。搭 08:12 四國汽船一般渡輪（09:02 到宮浦港；大人單程 ¥680、來回 ¥1,360，船票先到先得提早到港）。高速船單程 ¥1,590 且班次極少，全程搭一般渡輪。",
        links: [["四國汽船｜高松—宮浦時刻與票價", naoshimaFerry]],
      },
      {
        transitAnchor: "arrive-miyanoura",
        title: miyanouraPort.name,
        place: miyanouraPort,
        attraction: true,
        m: "09:02 抵達宮浦港；回程搭 14:20 一般渡輪（15:20 回高松港；其餘班次 11:30、17:00）。",
        links: [["四國汽船｜高松—宮浦時刻與票價", naoshimaFerry]],
      },
      {
        title: redPumpkin.name,
        place: redPumpkin,
        attraction: true,
        m: "下船出碼頭步行 1 分鐘即達草間彌生《紅南瓜》，常設戶外作品免費參觀，可進入內部拍照；接著步行約 2 分鐘前往直島 Pavilion 與呆呆獸井蓋。",
        links: [
          ["瀨戶內國際藝術祭作品頁", redPumpkin.website],
          ["導航", G(redPumpkin.coordinates.join(","))],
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
        transitAnchor: "arrive-chichu",
        title: "地中美術館",
        m: "暫定預約 10:30～11:00 的場次。搭町營巴士至つつじ荘再轉免費接駁；回程以地中美術館 13:15 接駁、つつじ荘 13:26 町營巴士、13:41 抵達宮浦港為目標。",
        place: chichuMuseum,
        attraction: true,
        links: [
          ["地中美術館預約資訊", "https://benesse-artsite.jp/art/chichu.html"],
          [
            "直島町營巴士時刻表",
            "https://www.town.naoshima.lg.jp/about/naoshima/access.html",
          ],
          [
            "倍樂生場內接駁時刻表",
            "https://www.benesse-artsite.jp/stay/FreeBus_timetable_jp.pdf",
          ],
        ],
      },
      {
        transitAnchor: "naoshima-to-takamatsu",
        title: "高松港（15:20 返抵領行李・16:10 往土庄）",
        place: takamatsuPort,
        m: "14:20 宮浦港開船 → 15:20 回到高松港。取回寄放行李後步行至小豆島渡輪碼頭，搭 16:10 一般渡輪往土庄港（17:10 到，使用星宇贈券；平日 15:10 為危險品班次不可搭，備案 17:20）。",
        links: [["小豆島渡輪時刻與票價", tonoshoFerry]],
      },
      {
        transitAnchor: "arrive-tonosho",
        title: `${tonoshoPort.name}（17:10 抵達）`,
        place: tonoshoPort,
        attraction: true,
        m: "16:10 從高松搭船，17:10 抵土庄，只剩 5 分鐘接 17:15 飯店巴士。12/24 18:00 前報上船班與抵達時間，請飯店確認能否接駁；若搭晚船或錯過接駁，先確認橄欖巴士班次或預約計程車。",
        links: [["官方渡輪時刻與票價", tonoshoFerry]],
      },
      {
        transitAnchor: "tonosho-to-hotel",
        title: `${bayResortShodoshima.name}（入住）`,
        m: "12/25–12/27 連住ベイリゾートホテル小豆島兩晚，門口即有橄欖巴士「ベイリゾートホテル前」站牌，隔天免扛行李即可輕裝搭公車遊島。",
        place: bayResortShodoshima,
        attraction: true,
        links: [
          ["飯店官網與接駁", bayResortShodoshima.website],
          ["導航", G(bayResortShodoshima.coordinates.join(","))],
        ],
      },
    ],
    tip: "若錯過 16:10 船班，17:20 的船 18:20 才抵土庄，請先安排路線巴士或計程車；平日 15:10 是危險品班次，一般旅客不可搭乘。",
  },
  {
    t: "小豆島公車① 寒霞溪＋橄欖公園＋小豆島町井蓋",
    bike: "因應冬季寒流改搭公車與纜車（停用單車環島）。買小豆島橄欖巴士一日券（¥1,600，含三都西線），草壁港↔紅雲亭另搭町營寒霞溪線或短程計程車。",
    night: "ベイリゾートホテル小豆島・1面",
    h: "寒霞溪纜車 → 橄欖公園 → ふるさと村收小豆島町井蓋",
    sub: "連住兩晚免扛行李，從飯店門口「ベイリゾートホテル前」搭坂手線出發：上午搭寒霞溪纜車賞溪谷、中午橄欖公園室內午餐暖身、下午於池田港轉三都西線收小豆島町井蓋。",
    transit: [
      "09:00–10:15｜「ベイリゾートホテル前」搭坂手線（約 15 分）→ 草壁港轉町營寒霞溪線（約 12 分，不適用一日券、另付現金；或計程車 10–15 分約 ¥1,200–1,500）→ 紅雲亭",
      "10:15–12:00｜寒霞溪纜車往返山頂展望台（冬季 08:30–16:30，每 12 分一班，大人往返 ¥2,160）→ 搭町營巴士回草壁港",
      "12:15–13:45｜草壁港搭坂手線（約 5 分）→ 小豆島橄欖公園（風車廣場＋室內午餐暖身）",
      "14:00–15:30｜橄欖公園搭坂手線（約 10 分）→ 池田港轉町營三都西線（約 15–20 分，班距約 1–2 小時，適用一日券；或計程車約 5 分）→ 道の駅小豆島ふるさと村收井蓋",
      "15:30–17:00｜返回池田港搭坂手線回「ベイリゾートホテル前」（時間充裕可於 16:00 前順遊飯店附近的馬爾金醬油紀念館）",
    ],
    stops: [
      {
        title: `${bayResortShodoshima.name}（輕裝出發）`,
        place: bayResortShodoshima,
        m: "大行李留置飯店，於飯店門口「ベイリゾートホテル前」站牌搭小豆島橄欖巴士坂手線（車程約 15 分至草壁港），建議購買橄欖巴士一日券（¥1,600，涵蓋橄欖巴士各線與町營三都西線）。",
        links: [
          ["飯店官網與接駁", bayResortShodoshima.website],
          ["小豆島橄欖巴士時刻表", shodoshimaOliveBus],
          ["導航", G(bayResortShodoshima.coordinates.join(","))],
        ],
      },
      {
        transitAnchor: "hotel-to-kankakei",
        title: kankakei.name,
        place: kankakei,
        attraction: true,
        m: "從草壁港轉乘小豆島町營巴士寒霞溪線（約 12 分，12–3 月每日運行、不適用橄欖巴士一日券；備案計程車約 10–15 分 ¥1,200–1,500）抵紅雲亭，搭冬季寒霞溪纜車（08:30–16:30，每 12 分一班，大人往返 ¥2,160）登頂賞景與蓋 2026 呆呆獸集章，下山回草壁港。",
        links: [
          ["寒霞溪纜車官網", kankakei.website],
          ["小豆島橄欖巴士／町營時刻表", shodoshimaOliveBus],
          ["導航", G(kankakei.coordinates.join(","))],
        ],
      },
      {
        transitAnchor: "kankakei-to-olive-park",
        title: "小豆島橄欖公園",
        m: "從草壁港搭坂手線約 5 分鐘抵達，逛希臘風車廣場並於園區室內餐廳用午餐暖身，避開冬季海風。",
        place: olivePark,
        attraction: true,
        links: [["導航", G("道の駅 小豆島オリーブ公園")]],
      },
      {
        transitAnchor: "olive-park-to-furusato",
        lid: "shodoshima",
        m: "由橄欖公園搭坂手線至池田港（約 10 分），再轉乘町營三都西線（約 15–20 分，班距約 1–2 小時，適用橄欖巴士一日券；若接不上可由池田港搭計程車約 5 分）前往道の駅小豆島ふるさと村收第 6 面井蓋。坂手線不直達ふるさと村，請留意轉乘。",
      },
      {
        title: "醬油之鄉・馬爾金醬油紀念館",
        m: "就在飯店附近（坂手線沿線），09:00–16:00 開館（12/29 起跨年休館，12/26 正常營業）。下午返程若時間充裕，或寒霞溪因強風停駛時，很適合順路入館避寒參觀。",
        place: marukinMuseum,
        attraction: true,
        optional: true,
      },
      {
        title: twentyFourEyes.name,
        place: twentyFourEyes,
        attraction: true,
        m: "強風停駛備案：若寒霞溪纜車因冬季強風停駛，可改搭公車造訪木造校舍與室內展館避風（09:00–17:00，冬季大人 ¥850），再搭配馬爾金醬油紀念館與ふるさと村井蓋。",
        links: [
          ["二十四之瞳映畫村官網", twentyFourEyes.website],
          ["導航", G(twentyFourEyes.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        transitAnchor: "furusato-to-hotel",
        title: `${bayResortShodoshima.name}（續住）`,
        m: "由池田港搭坂手線回到「ベイリゾートホテル前」，進飯店泡湯吃晚餐。",
        place: bayResortShodoshima,
        attraction: true,
        links: [
          ["飯店官網與接駁", bayResortShodoshima.website],
          ["導航", G(bayResortShodoshima.coordinates.join(","))],
        ],
      },
    ],
    tip: "小豆島橄欖巴士一日券 ¥1,600 可涵蓋坂手線與町營三都西線，但不含町營寒霞溪線（草壁港↔紅雲亭，請備現金或搭計程車）。寒霞溪遇強風可能停駛，建議一早查官網，若停駛改走馬爾金醬油紀念館＋二十四之瞳映畫村＋ふるさと村井蓋。",
  },
  {
    t: "小豆島公車② 土庄町井蓋＋妖怪美術館 → 琴平",
    bike: "退房後搭飯店免費預約接駁車（或門口坂手線）到土庄港寄行李，再搭坂手線約 8 分鐘到土庄本町收井蓋並步行逛妖怪美術館與迷路之町，全程免騎車。",
    night: "コトリ コワーキング＆ホステル琴平・1面",
    h: "退房寄行李、收土庄町井蓋與妖怪美術館，午後搭船返高松轉 JR 琴平",
    sub: "上午退房前往土庄港寄放行李，輕裝搭公車到土庄本町收小豆島第 2 面井蓋，接著步行參觀迷路之町「妖怪美術館（01–04 號館）」與土淵海峽；回港午餐後搭渡輪回高松、轉 JR 前往琴平連住 5 晚。",
    transit: [
      "08:30–09:05｜飯店退房 → 搭飯店預約免費接駁巴士《ホテル発 1 便》（08:30 發 → 09:05 到；備案坂手線 08:43）至土庄港寄放行李",
      "09:30–12:15｜土庄港搭坂手線（約 5–8 分）→ 土庄本町收井蓋 → 步行參觀妖怪美術館（01–04 號館，約 60–90 分）與迷路之町・土淵海峽",
      "12:15–13:30｜搭坂手線回土庄港（約 8 分）→ 領行李並於港邊用午餐（若想更從容可改搭 14:45 船班）",
      "13:55–14:55（或 14:45–15:45）｜土庄港 → 高松港（四國渡輪一般渡輪 60 分・星宇贈券；備案 15:45→16:45）",
      "15:13–16:12｜JR 高松 → 多度津轉車 → JR 琴平（16:25 有直達車）→ 步行 6 分入住",
    ],
    stops: [
      {
        title: `${bayResortShodoshima.name}（退房出發）`,
        place: bayResortShodoshima,
        m: "早上退房，搭預約好的飯店免費送客接駁巴士《ホテル発 1 便》（08:30 發 → 09:05 抵土庄港）；若改搭路線巴士，門口「ベイリゾートホテル前」08:43 坂手線亦直達土庄港。",
        links: [
          ["飯店官網與接駁", bayResortShodoshima.website],
          ["小豆島橄欖巴士時刻表", shodoshimaOliveBus],
          ["導航", G(bayResortShodoshima.coordinates.join(","))],
        ],
      },
      {
        transitAnchor: "hotel-to-tonosho",
        title: `${tonoshoPort.name}（寄放行李）`,
        place: tonoshoPort,
        attraction: true,
        m: "先於土庄港碼頭置物櫃寄放行李（若大行李已提前宅急便寄琴平則更輕便），再搭坂手線約 8 分鐘前往土庄本町。",
        links: [
          ["小豆島橄欖巴士時刻表", shodoshimaOliveBus],
          ["官方渡輪時刻與票價", tonoshoFerry],
        ],
      },
      {
        transitAnchor: "tonosho-to-honmachi",
        lid: "tonosho",
        m: "坂手線直達「土庄本町」站，下車步行即達迷路之町收小豆島第 2 面井蓋（累計 7/18）。",
      },
      {
        title: yokaiMuseum.name,
        place: yokaiMuseum,
        attraction: true,
        m: "就在土庄本町迷路之町內（距井蓋步行約 2 分鐘），由古民家改建的 01–04 號館組成，搭配手機語音導覽步行參觀約 60–90 分，冬季室內展館避風又好逛。09:00–18:00（週三公休，12/27 週日正常營業），建議先買 WEB 預售票省 ¥400（大人 ¥2,500／現場 ¥2,900）。",
        links: [
          ["妖怪美術館官網（MeiPAM）", yokaiMuseum.website],
          ["導航", G(yokaiMuseum.coordinates.join(","))],
        ],
      },
      {
        title: "迷路之町・土淵海峽與土庄午餐",
        place: dofuchiStrait,
        attraction: true,
        m: "逛完妖怪美術館後順遊世界最窄的土淵海峽，接著搭公車回土庄港（約 8 分），於土庄本町或土庄港周邊用午餐。",
        links: [
          [
            "土庄町導覽",
            "https://www.town.tonosho.kagawa.jp/gyosei/soshiki/shoko/4/3/511.html",
          ],
        ],
      },
      {
        title: saikojiTemple.name,
        place: saikojiTemple,
        attraction: true,
        m: saikojiTemple.description,
        links: [
          ["小豆島靈場會官網", saikojiTemple.website],
          ["導航", G(saikojiTemple.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        title: angelRoad.name,
        place: angelRoad,
        attraction: true,
        m: angelRoad.description,
        links: [
          ["土庄町官方資訊", angelRoad.website],
          ["導航", G(angelRoad.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        title: `${tonoshoPort.name}（13:55 或 14:45 往高松）`,
        m: "領取行李後搭 13:55（14:55 到高松）或 14:45（15:45 到高松）一般渡輪回高松港（大人單程原價 ¥700；本行程使用星宇贈券回程；備案 15:45→16:45）。",
        place: tonoshoPort,
        attraction: true,
        links: [["官方渡輪時刻與票價", tonoshoFerry]],
      },
      {
        transitAnchor: "tonosho-to-takamatsu",
        title: `${takamatsuPort.name}（轉乘 JR 往琴平）`,
        place: takamatsuPort,
        attraction: true,
        m: "抵達高松港後步行約 5 分鐘至 JR 高松站，15:13 搭快速 Sunport 往觀音寺，在多度津轉 JR 土讚線至琴平；16:25 與 17:25 有直達車。",
        links: [
          [
            "JR 四國時刻表",
            "https://www.jr-shikoku.co.jp/01_trainbus/jikoku/index.html",
          ],
        ],
      },
      {
        transitAnchor: "takamatsu-to-kotohira",
        title: `${kotoriKotohira.name}（入住）`,
        m: "抵達 JR 琴平站後步行約 6 分鐘入住，12/27–1/1 連住 5 晚。",
        place: kotoriKotohira,
        attraction: true,
        links: [
          ["飯店官網", kotoriKotohira.website],
          ["導航", G(kotoriKotohira.coordinates.join(","))],
          [
            "12/27 琴參巴士接駁時刻表",
            "https://www.kotosan.co.jp/archives/002/202611/e1059e022f0a4ce49de2c091e7fca3f6eea609e81c31315e90efec2fd40ef8b6.pdf#page=1",
          ],
        ],
      },
    ],
    tip: "飯店免費送客《ホテル発 1 便》（08:30 發 → 09:05 抵土庄港）需於前日 18:00 前預約；若時間不合，門口「ベイリゾートホテル前」08:43 坂手線亦直達土庄港。若要提早到琴平或提前看滿濃公園燈海，搭 13:55 船班最充裕，入住後可從 JR 琴平站搭 17:35 或 18:10 接駁（回程 20:00 班次 20:27 抵 JR 琴平站）。",
  },
  {
    t: "粟島＋觀音寺＋滿濃公園燈海",
    bike: "白天搭 JR、社區巴士與渡輪。傍晚搭預約計程車去兩座滿濃公園，燈海結束搭接駁回琴平。",
    night: "コトリ コワーキング＆ホステル琴平・3面",
    h: "早班船訪粟島，傍晚收滿濃町井蓋並看燈海",
    sub: "上午搭早班船到粟島。若回程順利就先收觀音寺井蓋，傍晚從琴平搭計程車到かりんの丘公園，再前往國營讚岐滿濃公園看燈海。",
    transit: [
      "早上｜JR 琴平經多度津到 JR 詫間，挑能接上 07:59 巴士的班次",
      "07:59–08:16｜詫間線：JR 詫間站 → 須田站，步行至須田港",
      "09:10–09:25／11:15–11:30｜須田港 → 粟島／粟島 → 須田港",
      "11:40–11:59｜詫間線：須田站 → JR 詫間站，再搭 JR 去觀音寺",
      "下午｜觀音寺收井蓋後搭 JR 回琴平，預留與計程車會合的時間",
      "約 16:00｜從 JR 琴平站搭預約計程車，經かりんの丘公園收井蓋，再到國營讚岐滿濃公園",
      "傍晚｜逛滿濃公園冬季燈海",
      "18:55–19:22｜滿濃公園 → JR 琴平站（較晚班次 19:40 → 20:07）",
    ],
    stops: [
      {
        title: `${kotoriKotohira.name}（出發）`,
        place: kotoriKotohira,
        m: "從コトリ コワーキング＆ホステル琴平出發前往搭車。",
        links: [
          ["飯店官網", kotoriKotohira.website],
          ["導航", G(kotoriKotohira.coordinates.join(","))],
        ],
      },
      {
        transitAnchor: "kotohira-to-suda",
        title: "JR 琴平 → JR 詫間 → 須田港",
        m: "優先選能接 07:59 詫間站巴士的 JR 班次。若接不上，可預約從詫間站搭計程車到須田港，並預留購票與登船時間。",
        place: sudaPort,
        attraction: true,
        links: [
          [
            "三豐市詫間線時刻表",
            "https://www.city.mitoyo.lg.jp/material/files/group/10/08_takuma-line_2026.pdf",
          ],
          ["粟島汽船", "https://www.city.mitoyo.lg.jp/bunka/jikoku/5332.html"],
          [
            "JR 四國時刻表",
            "https://www.jr-shikoku.co.jp/01_trainbus/jikoku/index.html",
          ],
        ],
      },
      {
        transitAnchor: "arrive-awashima",
        lid: "mitoyo",
        attraction: "粟島海洋記念館",
        m: "從粟島港步行約 5 分鐘到粟島海洋記念館。收井蓋後看舊海員學校的木造校舍外觀，再回港搭船。",
      },
      {
        transitAnchor: "awashima-to-suda",
        title: "須田港 → JR 詫間 → JR 觀音寺",
        m: "回程巴士若無法銜接，可在須田港預約計程車到詫間站。",
      },
      {
        transitAnchor: "arrive-kanonji",
        lid: "kanonji",
        m: "大正橋Plaza前，JR 觀音寺站步行約 1 分鐘。",
      },
      {
        title: "琴彈公園／錢形砂繪",
        place: zenigataLookout,
        attraction: true,
        m: "回程銜接充裕時從觀音寺站搭計程車上展望台；結束後搭 JR 經多度津回琴平。",
        optional: true,
      },
      {
        title: jinneinKanonji.name,
        place: jinneinKanonji,
        attraction: true,
        m: jinneinKanonji.description,
        links: [
          ["香川縣觀光介紹", jinneinKanonji.website],
          ["導航", G(jinneinKanonji.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        title: chichibugahama.name,
        place: chichibugahama,
        attraction: true,
        m: chichibugahama.description,
        links: [
          ["父母濱官方資訊", chichibugahama.website],
          [
            "導航",
            chichibugahama.mapUrl ?? G(chichibugahama.coordinates.join(",")),
          ],
        ],
        optional: true,
      },
      {
        title: takayaShrine.name,
        place: takayaShrine,
        attraction: true,
        m: takayaShrine.description,
        links: [
          ["觀音寺市官方公告", takayaShrine.website],
          [
            "導航",
            takayaShrine.mapUrl ?? G(takayaShrine.coordinates.join(",")),
          ],
        ],
        optional: true,
      },
      {
        title: unpenjiRopeway.name,
        place: unpenjiRopeway,
        attraction: true,
        m: unpenjiRopeway.description,
        links: [
          ["雲辺寺纜車官網", unpenjiRopeway.website],
          ["導航", G(unpenjiRopeway.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        transitAnchor: "kanonji-to-kotohira",
        lid: "manno",
        m: "12/29～1/3 休園，提前到 12/28 收井蓋。先確認入口，再請計程車等候拍照，接著載往國營讚岐滿濃公園。",
      },
      {
        transitAnchor: "arrive-manno-park",
        title: `${mannoNationalPark.name}｜冬季燈海`,
        place: mannoNationalPark,
        attraction: true,
        m: mannoNationalPark.description,
        links: [
          [
            "滿濃公園冬季燈海官方資訊",
            "https://sanukimannopark.jp/event/season",
          ],
          [
            "12/28 琴參巴士接駁時刻表",
            "https://www.kotosan.co.jp/archives/002/202611/01a3f8976cd4485eef914ab24a9660799639d1dcbb051d7cc92bf134256d3375.pdf#page=1",
          ],
          ["導航", G(mannoNationalPark.coordinates.join(","))],
        ],
      },
      {
        transitAnchor: "manno-to-kotohira",
        title: `${kotoriKotohira.name}（續住）`,
        place: kotoriKotohira,
        attraction: true,
        m: "看完燈海搭接駁回 JR 琴平站，再步行回住宿。",
        links: [
          ["飯店官網", kotoriKotohira.website],
          ["導航", G(kotoriKotohira.coordinates.join(","))],
        ],
      },
    ],
    tip: "若錯過 09:10 早船，可改搭 10:50 去、14:30 回，並把觀音寺井蓋移到 12/29。若白天延誤，優先保留滿濃町井蓋與燈海。",
    field:
      "PTT實旅提醒：高屋神社天空鳥居接駁有人數限制，熱門日可能提早售罄，且道路施工或季節會停駛；本方案不把它當成必達點。父母濱則需潮汐與預約回程交通，另列為替代行程。",
  },
  {
    t: "善通寺＋多度津＋丸龜",
    bike: "沿 JR 線由南向北串聯，車站出站後皆以步行即可。",
    night: "コトリ コワーキング＆ホステル琴平・3面",
    h: "順遊善通寺名店、多度津與丸龜城",
    sub: "從 JR 琴平搭 JR 一站到善通寺逛大寺與名店，下午順路收多度津與丸龜，最後回琴平。",
    transit: [
      "09:00–09:06｜JR 琴平 → JR 善通寺（JR 土讚線 6 分）→ 步行 18 分至南大門＆總本山善通寺",
      "11:00–12:30｜步行 20 分（或計程車 5 分）往返長田 in 香の香（備選・週二有開）",
      "12:45–13:15｜JR 善通寺 → JR 多度津（7 分）→ JR 丸龜（5 分；丸龜城步行 12–15 分）",
      "15:30–16:00｜JR 丸龜 → JR 琴平（JR 予讚／土讚線約 25–30 分）",
    ],
    stops: [
      {
        title: `${kotoriKotohira.name}（出發）`,
        place: kotoriKotohira,
        m: "從コトリ コワーキング＆ホステル琴平出發前往搭車。",
        links: [
          ["飯店官網", kotoriKotohira.website],
          ["導航", G(kotoriKotohira.coordinates.join(","))],
        ],
      },
      {
        transitAnchor: "arrive-zentsuji",
        title: "JR 琴平 → JR 善通寺",
        m: "從 JR 琴平搭車約 6 分鐘就到 JR 善通寺。井蓋從車站步行約 18 分鐘；原市民巴士已於 2024 年 3 月底廢止。",
      },
      {
        lid: "zentsuji",
        m: "在南大門前にぎわい広場收井蓋。",
      },
      {
        title: "總本山善通寺",
        place: zentsujiTemple,
        attraction: true,
        m: "從井蓋旁的南大門進寺，沿金堂與五重塔散步，離開後步行或搭短程計程車前往麵店或回 JR 站。",
        links: [["香川縣觀光資訊", "https://www.my-kagawa.jp/point/332/"]],
      },
      {
        title: "釜あげうどん 長田 in 香の香",
        m: "營業時間 09:00–15:00（週三・四公休），已公告 12/30 起年末休業；排在 12/29（二）剛好有營業，建議中午前抵達。",
        links: [
          [
            "長田 in 香の香｜年末營業公告",
            "https://www.kanoka.jp/new/2026-10-05-140306.html",
          ],
        ],
        optional: true,
      },
      {
        transitAnchor: "arrive-tadotsu",
        lid: "tadotsu",
        m: "在 JR 多度津站旁收井蓋，轉車空檔可看車站北側展示的蒸汽機車。",
      },
      {
        transitAnchor: "arrive-marugame",
        lid: "marugame",
        m: "JR 丸龜站巴士總站旁。",
      },
      {
        title: "丸龜城",
        place: marugameCastle,
        attraction: true,
        m: "由丸龜站步行看石垣與天守。2026 年 12 月起本丸有鋪面工程，登城當天先確認通行公告；結束後搭 JR 回琴平。",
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
        title: marugamePlazaHotel.name,
        place: marugamePlazaHotel,
        attraction: true,
        m: marugamePlazaHotel.description,
        links: [
          ["丸亀プラザホテル官網", marugamePlazaHotel.website],
          ["導航", G(marugamePlazaHotel.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        title: iinoYama.name,
        place: iinoYama,
        attraction: true,
        m: iinoYama.description,
        links: [
          ["丸龜市官方登山地圖", iinoYama.website],
          ["導航", iinoYama.mapUrl ?? G(iinoYama.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        transitAnchor: "marugame-to-kotohira",
        title: `${kotoriKotohira.name}（續住）`,
        place: kotoriKotohira,
        attraction: true,
        m: "搭 JR 返回コトリ コワーキング＆ホステル琴平休息。",
        links: [
          ["飯店官網", kotoriKotohira.website],
          ["導航", G(kotoriKotohira.coordinates.join(","))],
        ],
      },
    ],
    tip: "善通寺、多度津、丸龜都在同一條鐵道軸線上。若 12/28 未收觀音寺井蓋，可在多度津接 JR 往返觀音寺，並縮短丸龜停留時間。",
  },
  {
    t: "綾川＋金刀比羅宮（日間）",
    bike: "綾川搭琴電並步行，下午回琴平步行上金刀比羅宮。",
    night: "コトリ コワーキング＆ホステル琴平・3面",
    h: "上午走綾川與瀧宮，下午參拜金刀比羅宮",
    sub: "搭琴電到綾川與瀧宮收兩面井蓋，再回琴平收井蓋，趁白天逛金刀比羅宮表參道與御本宮。",
    transit: [
      "10:30–11:05｜步行 3 分至琴電琴平站 → 琴電琴平線至綾川站（約 25 分）→ 步行 5 分至呆呆獸公園",
      "12:30–14:15｜步行 1.5 km（或琴電 1 站）至道の駅滝宮 → 琴電瀧宮站回琴電琴平站（約 22 分）",
      "14:30–17:00｜全程步行收琴平井蓋（飯店旁 60 m）＋白天走金刀比羅宮表參道與御本宮",
    ],
    stops: [
      {
        title: `${kotoriKotohira.name}（出發）`,
        place: kotoriKotohira,
        m: "上午從住宿步行到琴電琴平站，搭琴平線前往綾川。",
        links: [
          ["飯店官網", kotoriKotohira.website],
          ["導航", G(kotoriKotohira.coordinates.join(","))],
        ],
      },
      {
        transitAnchor: "arrive-ayagawa",
        lid: "ayagawaNew",
        attraction: "呆呆獸公園",
        m: "從琴電琴平站搭琴電琴平線約 25 分鐘到綾川站，在呆呆獸公園看造型遊具、收井蓋，再步行約 1.5 公里到瀧宮道之驛。",
      },
      {
        lid: "ayagawa",
        attraction: "瀧宮道之驛",
        m: "在道の駅滝宮收第二面井蓋，再從瀧宮站搭琴電琴平線回琴平。",
      },
      {
        transitAnchor: "takinomiya-to-kotohira",
        lid: "kotohira",
        m: "回到琴平在金刀比羅宮參道旁先收井蓋。",
      },
      {
        title: "金刀比羅宮（日間先行參拜）",
        place: kotohiragu,
        attraction: true,
        m: "趁白天先逛表參道老街、看白日山景與寶物館，或先試走 785 階到御本宮；12/31 晚上跨年時就能輕裝專心體驗除夜祭與初詣氣氛。",
        links: [["金刀比羅宮參拜指南", kotohiragu.website]],
      },
      {
        title: takinomiyaTenmangu.name,
        place: takinomiyaTenmangu,
        attraction: true,
        m: takinomiyaTenmangu.description,
        links: [
          ["瀧宮天滿宮官網", takinomiyaTenmangu.website],
          ["導航", G(takinomiyaTenmangu.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        title: kotosankaku.name,
        place: kotosankaku,
        attraction: true,
        m: kotosankaku.description,
        links: [
          ["ことひら温泉 琴参閣官網", kotosankaku.website],
          ["導航", G(kotosankaku.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        title: `${kotoriKotohira.name}（續住）`,
        place: kotoriKotohira,
        attraction: true,
        m: "步行返回コトリ コワーキング＆ホステル琴平休息。",
        links: [
          ["飯店官網", kotoriKotohira.website],
          ["導航", G(kotoriKotohira.coordinates.join(","))],
        ],
      },
    ],
    tip: "白天先走過金刀比羅宮與表參道，除了能看清石階動線與白天開門的土產店、寶物館，12/31 跨年夜也更輕鬆。",
  },
  {
    t: "四國水族館＋坂出＋金刀比羅宮跨年",
    bike: "宇多津站到水族館步行約 12 分鐘，坂出站出站即達。下午早點回琴平休息，晚上步行上御本宮。",
    night: "コトリ コワーキング＆ホステル琴平・2面",
    h: "白天輕鬆逛水族館與坂出，晚上金刀比羅宮跨年",
    sub: "白天只排宇多津與坂出保留體力，下午回 JR 琴平住宿休息吃晚餐，跨年前輕裝步行上金刀比羅宮參拜。",
    transit: [
      "08:06–09:03｜JR 琴平 → 多度津轉車 → JR 宇多津→ 北口步行 12 分收井蓋＋四國水族館（09:30–11:30）",
      "12:30–13:00｜JR 宇多津 → JR 坂出（5 分）→ 南口收第 18 面井蓋",
      "13:30–14:10｜JR 坂出 → JR 琴平（約 35–40 分）→ 回飯店補眠晚餐",
      "22:30–跨年後｜從飯店步行直上金刀比羅宮跨年參拜 → 步行返飯店",
    ],
    stops: [
      {
        title: `${kotoriKotohira.name}（出發）`,
        place: kotoriKotohira,
        m: "從コトリ コワーキング＆ホステル琴平出發，步行至 JR 琴平站搭 JR 前往宇多津。",
        links: [
          ["飯店官網", kotoriKotohira.website],
          ["導航", G(kotoriKotohira.coordinates.join(","))],
        ],
      },
      {
        transitAnchor: "arrive-utazu",
        lid: "utazu",
        m: "從 JR 琴平搭 JR 到 JR 宇多津站，由北口步行到臨海公園，先收井蓋再進水族館。海ホタル室內設施跨年休館。",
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
        m: "宇多津人氣店；PTT旅記曾遇約30人排隊但翻桌快。是否前往依排隊與年末營業公告決定。",
        links: [["導航", G("本格手打うどん おか泉")]],
        optional: true,
      },
      {
        transitAnchor: "arrive-sakaide",
        lid: "sakaide",
        m: "從宇多津搭一站到 JR 坂出站，出南口即達，完成第 18 面井蓋！接著搭 JR 回琴平。",
      },
      {
        title: setoOhashiPark.name,
        place: setoOhashiPark,
        attraction: true,
        m: setoOhashiPark.description,
        links: [
          ["瀨戶大橋紀念公園官網", setoOhashiPark.website],
          ["導航", G(setoOhashiPark.coordinates.join(","))],
        ],
        optional: true,
      },
      {
        title: washuzanLookout.name,
        place: washuzanLookout,
        attraction: true,
        m: washuzanLookout.description,
        links: [
          ["岡山觀光資訊", washuzanLookout.website],
          [
            "導航",
            washuzanLookout.mapUrl ?? G(washuzanLookout.coordinates.join(",")),
          ],
        ],
        optional: true,
      },
      {
        transitAnchor: "sakaide-to-kotohira",
        title: "回琴平休息與晚餐",
        m: "下午提早回到 JR 琴平站附近住宿補眠、吃晚餐並多穿保暖衣物，為深夜參拜保留體力。",
        place: kotohiraAirportBusStop,
      },
      {
        title: "金刀比羅宮跨年參拜",
        m: "深夜從表參道輕裝走 785 階到御本宮，為人潮與排隊預留時間。神社已公告 12/31 除夜祭，跨夜開門時段請查本屆公告。",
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
      {
        title: `${kotoriKotohira.name}（跨年後返回）`,
        place: kotoriKotohira,
        attraction: true,
        m: "初詣結束後步行返回コトリ コワーキング＆ホステル琴平休息。",
        links: [
          ["飯店官網", kotoriKotohira.website],
          ["導航", G(kotoriKotohira.coordinates.join(","))],
        ],
      },
    ],
    tip: "收完坂出即達成 18 面全制霸！跨年夜氣溫偏低且石階易擁擠，務必穿防滑好走的鞋與保暖衣物。",
  },
  {
    t: "JR 琴平 → 高松機場",
    bike: "早餐後退房，步行到 JR 琴平站前搭琴空巴士直達機場。",
    night: null,
    h: "從 JR 琴平直達高松機場（含備案）",
    sub: `日本時間 ${bookedTrip.takeoffTime} 從高松機場起飛。主方案搭 09:45 琴空巴士，10:36 抵達航廈，預留約 2 小時 44 分辦理報到。`,
    transit: [
      "09:15–09:25｜飯店退房 → 步行約 6 分至 JR 琴平站前巴士站牌排隊（自由座免預約）",
      "09:45–10:36｜琴空巴士琴平線直達高松機場（約 51 分・¥2,000 現金或星宇贈券；13:20 起飛）",
      "備案｜08:00 前後 JR 琴平 → JR 高松（60 分）轉 09:41 琴電利木津巴士（10:26 到）；或計程車約 45–50 分",
    ],
    stops: [
      {
        title: `${kotoriKotohira.name}（退房出發）`,
        place: kotoriKotohira,
        m: "建議 09:20–09:30 前完成退房，步行約 6 分鐘抵達 JR 琴平站前巴士站牌排隊。",
        links: [
          ["飯店官網", kotoriKotohira.website],
          ["導航", G(kotoriKotohira.coordinates.join(","))],
        ],
      },
      {
        title: "JR 琴平站前巴士站牌排隊",
        m: "琴空巴士個人搭乘不需預約、全席自由座，元旦初詣人潮較多建議提早排隊。",
        place: kotohiraAirportBusStop,
      },
      {
        transitAnchor: "arrive-airport",
        title: "主方案｜琴空巴士直達高松機場（09:45 → 10:36）",
        m: "在 JR 琴平站前搭 09:45 琴空巴士琴平線，車程約 51 分鐘，10:36 抵達高松機場。單程大人 ¥2,000（琴平側上車於車內付現）；琴空巴士琴平線列在星宇贈券適用路線內，出發日領券時先確認同一張券能否去回分搭琴電與琴空兩家業者。",
        links: [
          ["琴空巴士｜2027 年 1 月時刻表", kotohiraAirportTimetable],
          ["星宇台中—高松贈券活動辦法", airlineVouchers],
        ],
      },
      {
        title: "備案｜鐵道轉利木津巴士或計程車",
        m: "若元旦琴空巴士客滿、時刻調整或想提早到機場：① 搭約 08:00 前後的 JR 土讚線（或琴電）到高松（約 60 分鐘），轉 09:41 JR 高松站 3 號站牌出發的琴電利木津巴士（10:26 到機場）；② 緊急時可由 JR 琴平站直接搭計程車往高松機場，車程約 45–50 分鐘。",
        links: [
          [
            "琴電巴士｜機場方向時刻表",
            "https://www.kotoden.co.jp/publichtm/bus/limousine/2012/pdf/20261201kudari-1.pdf",
          ],
          [
            "JR 四國時刻表",
            "https://www.jr-shikoku.co.jp/01_trainbus/jikoku/index.html",
          ],
        ],
        optional: true,
      },
      {
        title: "高松機場辦理報到與登機",
        m: "預計 10:36 抵達航廈，距 13:20 起飛預留約 2 小時 44 分。可順便逛航廈內伴手禮與呆呆獸娃娃販售櫃位。",
        place: takamatsuAirport,
        attraction: true,
        links: [["高松機場官網", takamatsuAirport.website]],
      },
    ],
    tip: "元旦琴平周邊因初詣可能實施交通管制，出發前一天可再向飯店櫃檯確認 1/1 早上 JR 琴平站前巴士站牌是否照常停靠。",
  },
];

export type LidId = keyof typeof lids;

export interface Stop {
  transitAnchor?: string;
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
  transit?: string[];
  stops: Stop[];
  tip?: string;
  field?: string;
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
  [
    "確認 12/28 かりんの丘公園入口，並預約 JR 琴平站 → かりんの丘公園 → 國營讚岐滿濃公園的計程車",
  ],
  [
    "出發日報到時領取 ",
    { text: "星宇台中—高松贈券", url: airlineVouchers },
    "，確認去回分搭琴電與琴空巴士的用法",
  ],
  [
    "確認 12/26 收到 ",
    { text: "コトリ コワーキング＆ホステル琴平", url: kotoriKotohira.website },
    " 入住通知，並確認 ",
    { text: "金刀比羅宮", url: "https://www.konpira.or.jp/" },
    " 跨夜參拜時段與 ",
    { text: "元旦琴空巴士", url: kotohiraAirportTimetable },
  ],
  [
    "於 12/24 18:00 前向 ",
    {
      text: "ベイリゾートホテル小豆島",
      url: "https://bayresort-shodoshima.jp/access/bus.php",
    },
    " 預約免費接駁（12/25《土庄港発 3 便》17:15 接船＋12/27《ホテル発 1 便》08:30 送往土庄港）",
  ],
  [
    "確認 12/28（一）",
    { text: "粟島", url: awashimaFerry },
    "日之",
    { text: "巴士", url: busTimetable },
    "與",
    { text: "船", url: awashimaFerry },
    "完整去回銜接",
  ],
  ["確認 12/25 地中美術館 10:30～11:00 場次並預約，回程搭 14:20 渡輪"],
  ["下載離線地圖並截圖18面座標"],
  ["準備現金：部分巴士、渡輪、琴空巴士或高速船未必支援IC卡"],
  [
    "確認 12/26（六）",
    { text: "小豆島橄欖巴士／町營巴士", url: shodoshimaOliveBus },
    " 假日時刻表（坂手線、寒霞溪線、三都西線），準備購買橄欖巴士一日券 ¥1,600 與寒霞溪線現金",
  ],
  [
    "出發前確認 ",
    { text: "寒霞溪纜車", url: kankakei.website },
    " 冬季營運與強風停駛公告，以及 ",
    { text: "高松—土庄渡輪", url: tonoshoFerry },
    " 航況",
  ],
];
