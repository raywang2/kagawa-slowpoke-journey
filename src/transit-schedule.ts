import type { Lang } from "./i18n/types";

type Localized = Record<Lang, string>;
type Options = readonly [string, string, string, ...string[]];

interface Leg {
  before: string;
  endpoints: readonly [origin: string, destination: string];
  label: Localized;
  options: Options;
  sources: readonly string[];
}

interface Schedule {
  legs: Leg[];
  note?: { before: string; text: Localized };
}

const words = (zh: string, ja: string, en: string): Localized => ({
  zh,
  ja,
  en,
});
const leg = (
  before: string,
  endpoints: Leg["endpoints"],
  label: Localized,
  sources: string | readonly string[],
  ...options: Options
): Leg => ({
  before,
  endpoints,
  label,
  options,
  sources: typeof sources === "string" ? [sources] : sources,
});

const airportIn =
  "https://www.kotoden.co.jp/publichtm/bus/limousine/2012/pdf/20261201nobori.pdf";
const airportOut =
  "https://www.kotoden.co.jp/publichtm/bus/limousine/2012/pdf/20261201kudari-1.pdf";
const aeon =
  "https://www.kotoden.co.jp/publichtm/bus/rosen/aeon/img/pdf/timetable.pdf";
const kotoden = (station: string) =>
  `https://www.kotoden.co.jp/publichtm/sp/main/${station}.html`;
const jr = "https://www.jr-shikoku.co.jp/01_trainbus/jikoku/index.html";
const naoshimaFerry = "https://benesse-artsite.jp/access/index.html";
const naoshimaBus = "https://naoshima.net/ja/access/access_from/";
const chichuBus =
  "https://www.benesse-artsite.jp/stay/FreeBus_timetable_jp.pdf";
const shodoshimaFerry = "https://www.shikokuferry.com/route2";
const oliveBus = "https://www.shodoshima-olive-bus.com/dia/";
const shodoshimaTownBus =
  "https://www.town.shodoshima.lg.jp/gyosei/kakuka/kikaku/kotsu/index.html";
const awashimaFerry = "https://www.city.mitoyo.lg.jp/bunka/jikoku/5332.html";
const takumaBus =
  "https://www.city.mitoyo.lg.jp/material/files/group/10/08_takuma-line_2026.pdf";
const mannoBus =
  "https://www.kotosan.co.jp/archives/002/202611/01a3f8976cd4485eef914ab24a9660799639d1dcbb051d7cc92bf134256d3375.pdf";
const kinku = "https://kinkuubus.com/R5-12/";
const hotel = "https://bayresort-shodoshima.jp/access/bus.php";

const stops = {
  airport: "高松空港",
  gardenBus: "栗林公園前 バス停",
  garden: "ことでん栗林公園駅",
  kawaramachi: "ことでん瓦町駅",
  takamatsu: "JR高松駅",
  aeon: "イオンモール高松北口 バス停",
  chikko: "ことでん高松築港駅",
  ritsurin: "JR栗林駅",
  sanbonmatsu: "三本松駅 東かがわ市",
  shido: "JR志度駅",
  kotodenShido: "琴電志度駅",
  gakuen: "学園通り駅",
  sanjo: "ことでん三条駅 高松市",
  busshozan: "ことでん仏生山駅",
  naoshimaFerry: "高松港 直島行きフェリーのりば",
  miyanoura: "宮浦港 直島",
  museum: "地中美術館",
  shodoshimaFerry: "高松港 土庄港行きフェリーのりば",
  tonosho: "土庄港 フェリーターミナル",
  hotel: "ベイリゾートホテル小豆島",
  hotelBus: "ベイリゾートホテル前 バス停",
  kusakabe: "草壁港 バス停 小豆島",
  kountei: "紅雲亭 寒霞渓ロープウェイ",
  oliveParkBus: "オリーブ公園口 バス停 小豆島",
  ikedaPort: "池田港ターミナル前 バス停 小豆島",
  furusato: "小豆島ふるさと村 バス停",
  tonoshoHonmachi: "土庄本町 バス停 小豆島",
  kotohira: "JR琴平駅",
  takuma: "JR詫間駅",
  sudaBus: "須田 バス停 三豊市詫間町",
  suda: "須田港 三豊市",
  awashima: "粟島港 三豊市",
  kanonji: "JR観音寺駅 香川県",
  manno: "国営讃岐まんのう公園",
  zentsuji: "JR善通寺駅",
  tadotsu: "JR多度津駅",
  marugame: "JR丸亀駅",
  kotodenKotohira: "琴電琴平駅",
  ayagawa: "ことでん綾川駅",
  takinomiya: "ことでん滝宮駅",
  utazu: "JR宇多津駅",
  sakaide: "JR坂出駅",
} as const;

const schedule: Partial<Record<string, Schedule>> = {
  "2026-12-23": {
    legs: [
      leg(
        "airport-limousine",
        [stops.airport, stops.gardenBus],
        words(
          "高松機場 2 號站牌 → 栗林公園前",
          "高松空港2番のりば → 栗林公園前",
          "Takamatsu Airport stop 2 → Ritsurin-Koen-mae",
        ),
        airportIn,
        "13:20 → 13:48",
        "14:45 → 15:13",
        "14:55 → 15:23",
      ),
      leg(
        "ritsurin-to-town",
        [stops.garden, stops.kawaramachi],
        words(
          "琴電栗林公園 → 瓦町",
          "栗林公園 → 瓦町",
          "Kotoden Ritsurin-Koen → Kawaramachi",
        ),
        kotoden("k03"),
        "16:05 → 16:08",
        "15:50 → 15:53",
        "16:20 → 16:23",
      ),
      leg(
        "aeon-outbound",
        [stops.takamatsu, stops.aeon],
        words(
          "JR 高松 → AEON MALL 高松北口（18:14 在 2 號站牌，其餘在 9 號）",
          "JR高松 → イオンモール高松北口（18:14は2番、ほかは9番）",
          "JR Takamatsu → AEON Mall north entrance (18:14 at stop 2, others at stop 9)",
        ),
        aeon,
        "18:14 → 18:50",
        "17:57 → 18:23",
        "18:57 → 19:23",
      ),
      leg(
        "aeon-return",
        [stops.aeon, stops.takamatsu],
        words(
          "AEON MALL 高松北口 → JR 高松",
          "イオンモール高松北口 → JR高松",
          "AEON Mall north entrance → JR Takamatsu",
        ),
        aeon + "#page=2",
        "20:28 → 20:51",
        "19:28 → 19:51",
        "21:28 → 21:51",
      ),
      leg(
        "city-to-hotel",
        [stops.chikko, stops.garden],
        words(
          "高松築港 → 琴電栗林公園（約 7 分）",
          "高松築港 → 栗林公園（約7分）",
          "Takamatsu-Chikko → Ritsurin-Koen (~7 min)",
        ),
        kotoden("k00"),
        "21:00",
        "20:00",
        "22:00",
      ),
    ],
  },
  "2026-12-24": {
    legs: [
      leg(
        "arrive-sanbonmatsu",
        [stops.ritsurin, stops.sanbonmatsu],
        words(
          "JR 栗林 → 三本松",
          "JR栗林 → 三本松",
          "JR Ritsurin → Sanbonmatsu",
        ),
        jr,
        "08:42 → 09:50",
        "09:51 → 10:50",
        "10:51 → 11:50",
      ),
      leg(
        "arrive-shido",
        [stops.sanbonmatsu, stops.shido],
        words("JR 三本松 → 志度", "JR三本松 → 志度", "JR Sanbonmatsu → Shido"),
        jr,
        "10:35 → 11:21",
        "11:35 → 12:21",
        "12:35 → 13:21",
      ),
      leg(
        "shido-to-gakuen",
        [stops.kotodenShido, stops.gakuen],
        words(
          "琴電志度 → 瓦町轉車 → 學園通",
          "琴電志度 → 瓦町で乗換 → 学園通り",
          "Kotoden Shido → Kawaramachi transfer → Gakuen-Dori",
        ),
        kotoden("s15"),
        "12:46 → 14:18",
        "12:22 → 13:54",
        "13:10 → 14:42",
      ),
      leg(
        "arrive-sanjo",
        [stops.gakuen, stops.sanjo],
        words(
          "學園通 → 瓦町轉車 → 三條",
          "学園通り → 瓦町で乗換 → 三条",
          "Gakuen-Dori → Kawaramachi transfer → Sanjo",
        ),
        kotoden("n13"),
        "15:02 → 15:39",
        "14:14 → 14:54",
        "14:38 → 15:24",
      ),
      leg(
        "arrive-busshozan",
        [stops.sanjo, stops.busshozan],
        words("三條 → 佛生山", "三条 → 仏生山", "Sanjo → Busshozan"),
        kotoden("k04"),
        "18:09 → 18:17",
        "17:54 → 18:02",
        "18:24 → 18:32",
      ),
      leg(
        "onsen-to-hotel",
        [stops.busshozan, stops.garden],
        words(
          "佛生山 → 琴電栗林公園",
          "仏生山 → 栗林公園",
          "Busshozan → Ritsurin-Koen",
        ),
        kotoden("k06"),
        "20:41 → 20:50",
        "20:26 → 20:35",
        "20:56 → 21:05",
      ),
    ],
  },
  "2026-12-25": {
    legs: [
      leg(
        "arrive-takamatsu-port",
        [stops.garden, stops.chikko],
        words(
          "琴電栗林公園 → 高松築港",
          "栗林公園 → 高松築港",
          "Ritsurin-Koen → Takamatsu-Chikko",
        ),
        kotoden("k03"),
        "06:50 → 06:58",
        "06:35 → 06:43",
        "07:05 → 07:13",
      ),
      leg(
        "arrive-miyanoura",
        [stops.naoshimaFerry, stops.miyanoura],
        words(
          "高松港 → 直島宮浦港",
          "高松港 → 直島・宮浦港",
          "Takamatsu Port → Miyanoura, Naoshima",
        ),
        naoshimaFerry,
        "08:12 → 09:02",
        "10:14 → 11:04",
        "12:40 → 13:30",
      ),
      leg(
        "arrive-chichu",
        [stops.miyanoura, stops.museum],
        words(
          "宮浦港 → つつじ荘 → 地中美術館",
          "宮浦港 → つつじ荘 → 地中美術館",
          "Miyanoura → Tsutsujiso → Chichu Art Museum",
        ),
        [naoshimaBus, chichuBus],
        "09:45 → 09:58 / 10:05 → 10:12",
        "09:06 → 09:19 / 09:25 → 09:32",
        "10:00 → 10:13 / 10:30 → 10:37",
      ),
      leg(
        "naoshima-to-takamatsu",
        [stops.museum, stops.miyanoura],
        words(
          "地中美術館 → つつじ荘 → 宮浦港",
          "地中美術館 → つつじ荘 → 宮浦港",
          "Chichu Art Museum → Tsutsujiso → Miyanoura",
        ),
        [chichuBus, naoshimaBus],
        "13:15 → 13:22 / 13:26 → 13:41",
        "11:52 → 11:59 / 12:20 → 12:33",
        "13:40 → 13:47 / 13:54 → 14:07",
      ),
      leg(
        "naoshima-to-takamatsu",
        [stops.miyanoura, stops.naoshimaFerry],
        words(
          "宮浦港 → 高松港",
          "宮浦港 → 高松港",
          "Miyanoura → Takamatsu Port",
        ),
        naoshimaFerry,
        "14:20 → 15:20",
        "11:30 → 12:30",
        "17:00 → 18:00",
      ),
      leg(
        "arrive-tonosho",
        [stops.shodoshimaFerry, stops.tonosho],
        words(
          "高松港 → 土庄港",
          "高松港 → 土庄港",
          "Takamatsu Port → Tonosho Port",
        ),
        shodoshimaFerry,
        "16:10 → 17:10",
        "17:20 → 18:20",
        "18:50 → 19:50",
      ),
      leg(
        "tonosho-to-hotel",
        [stops.tonosho, stops.hotel],
        words(
          "土庄港 → 小豆島灣度假飯店（首選為預約接駁，其餘為橄欖巴士）",
          "土庄港 → ベイリゾートホテル小豆島（第1候補は予約送迎、ほかは路線バス）",
          "Tonosho Port → Bay Resort Hotel (first choice: reserved shuttle, others: Olive Bus)",
        ),
        [hotel, oliveBus],
        "17:15 → 17:50",
        "17:50 → 18:35",
        "18:35 → 19:22",
        "20:15 → 21:02",
      ),
    ],
    note: {
      before: "tonosho-to-hotel",
      text: words(
        "08:12 去直島、14:20 回高松、16:10 去土庄可串接。17:10 抵港只剩 5 分鐘轉飯店接駁，12/24 18:00 前向飯店預約並確認。改搭較晚的去程船，地中美術館也要改時段。",
        "08:12の直島行き、14:20の高松行き、16:10の土庄行きが接続します。土庄到着から送迎までは5分です。12/24 18:00までにホテルへ予約・確認を。直島行きを遅らせる場合は美術館の予約も変更します。",
        "Connect the 08:12 to Naoshima, 14:20 to Takamatsu and 16:10 to Tonosho. Allow for a tight five-minute hotel shuttle connection. Reserve and confirm by 18:00 on Dec 24. Rebook the museum if you take a later ferry to Naoshima.",
      ),
    },
  },
  "2026-12-26": {
    legs: [
      leg(
        "hotel-to-kankakei",
        [stops.hotelBus, stops.kusakabe],
        words(
          "ベイリゾートホテル前 → 草壁港（橄欖巴士坂手線）",
          "ベイリゾートホテル前 → 草壁港（オリーブバス坂手線）",
          "Bay Resort Hotel-mae → Kusakabe Port (Olive Bus Sakate Line)",
        ),
        oliveBus,
        "09:44 → 09:58",
        "08:43 → 08:57",
        "10:43 → 10:57",
      ),
      leg(
        "hotel-to-kankakei",
        [stops.kusakabe, stops.kountei],
        words(
          "草壁港 → 紅雲亭（町營寒霞溪線・不適用一日券）",
          "草壁港 → 紅雲亭（町営寒霞渓線・1日券対象外）",
          "Kusakabe Port → Kountei (Town Bus Kankakei Line · not covered by 1-Day Pass)",
        ),
        [shodoshimaTownBus, oliveBus],
        "10:30 → 10:42",
        "09:50 → 10:02",
        "11:10 → 11:22",
        "12:10 → 12:22",
      ),
      leg(
        "kankakei-to-olive-park",
        [stops.kountei, stops.kusakabe],
        words(
          "紅雲亭 → 草壁港（町營寒霞溪線）",
          "紅雲亭 → 草壁港（町営寒霞渓線）",
          "Kountei → Kusakabe Port (Town Bus Kankakei Line)",
        ),
        [shodoshimaTownBus, oliveBus],
        "11:40 → 11:52",
        "10:50 → 11:02",
        "12:30 → 12:42",
        "13:10 → 13:22",
      ),
      leg(
        "kankakei-to-olive-park",
        [stops.kusakabe, stops.oliveParkBus],
        words(
          "草壁港 → オリーブ公園口（橄欖巴士坂手線）",
          "草壁港 → オリーブ公園口（オリーブバス坂手線）",
          "Kusakabe Port → Olive Park-guchi (Olive Bus Sakate Line)",
        ),
        oliveBus,
        "12:25 → 12:30",
        "11:10 → 11:15",
        "13:40 → 13:45",
      ),
      leg(
        "olive-park-to-furusato",
        [stops.oliveParkBus, stops.ikedaPort],
        words(
          "オリーブ公園口 → 池田港（橄欖巴士坂手線）",
          "オリーブ公園口 → 池田港（オリーブバス坂手線）",
          "Olive Park-guchi → Ikeda Port (Olive Bus Sakate Line)",
        ),
        oliveBus,
        "12:30 → 12:36",
        "11:15 → 11:21",
        "13:45 → 13:51",
      ),
      leg(
        "olive-park-to-furusato",
        [stops.ikedaPort, stops.furusato],
        words(
          "池田港ターミナル前 → 小豆島ふるさと村（町營三都西線・適用一日券）",
          "池田港ターミナル前 → 小豆島ふるさと村（町営三都西線・1日券対象）",
          "Ikeda Port Terminal → Furusato Village (Town Bus Mito-Nishi Line · 1-Day Pass OK)",
        ),
        [shodoshimaTownBus, oliveBus],
        "13:30 → 13:43",
        "11:10 → 11:23",
        "16:00 → 16:13",
      ),
      leg(
        "furusato-to-hotel",
        [stops.furusato, stops.ikedaPort],
        words(
          "小豆島ふるさと村 → 池田港ターミナル前（町營三都西線）",
          "小豆島ふるさと村 → 池田港ターミナル前（町営三都西線）",
          "Furusato Village → Ikeda Port Terminal (Town Bus Mito-Nishi Line)",
        ),
        [shodoshimaTownBus, oliveBus],
        "14:49 → 15:02",
        "13:34 → 13:47",
        "17:29 → 17:42",
      ),
      leg(
        "furusato-to-hotel",
        [stops.ikedaPort, stops.hotelBus],
        words(
          "池田港ターミナル前 → ベイリゾートホテル前（橄欖巴士坂手線）",
          "池田港ターミナル前 → ベイリゾートホテル前（オリーブバス坂手線）",
          "Ikeda Port Terminal → Bay Resort Hotel-mae (Olive Bus Sakate Line)",
        ),
        oliveBus,
        "15:40 → 16:05",
        "13:00 → 13:25",
        "17:50 → 18:15",
      ),
    ],
    note: {
      before: "olive-park-to-furusato",
      text: words(
        "三都西線 14–15 時段無去程班次：若錯過 13:30 班次（例如在橄欖公園慢慢吃完午餐搭 13:45 坂手線到池田港），可直接在池田港搭計程車約 5 分鐘至ふるさと村，回程仍能搭 14:49 三都西線接 15:40 坂手線回飯店。",
        "三都西線は14〜15時台の下り便がありません。オリーブ公園で昼食後に13:45発の坂手線で池田港へ着いた場合は、池田港からタクシー（約5分）でふるさと村へ向かうと、帰りは14:49発の三都西線→15:40発の坂手線でホテルへ戻れます。",
        "The Mito-Nishi Line has no outbound buses between 14:00 and 15:59. If you take the 13:45 bus from Olive Park after lunch, take a ~5 min taxi from Ikeda Port to Furusato Village, then catch the 14:49 return bus and 15:40 Sakate Line back to the hotel.",
      ),
    },
  },
  "2026-12-27": {
    legs: [
      leg(
        "hotel-to-tonosho",
        [stops.hotel, stops.tonosho],
        words(
          "小豆島灣度假飯店 → 土庄港（首選為預約接駁《ホテル発 1 便》，其餘為橄欖巴士）",
          "ベイリゾートホテル小豆島 → 土庄港（第1候補は予約送迎《ホテル発1便》、ほかは路線バス）",
          "Bay Resort Hotel → Tonosho Port (first choice: reserved shuttle #1, others: Olive Bus)",
        ),
        [hotel, oliveBus],
        "08:30 → 09:05",
        "08:43 → 09:20",
        "09:58 → 10:35",
      ),
      leg(
        "tonosho-to-honmachi",
        [stops.tonosho, stops.tonoshoHonmachi],
        words(
          "土庄港 → 土庄本町（橄欖巴士坂手線）",
          "土庄港 → 土庄本町（オリーブバス坂手線）",
          "Tonosho Port → Tonosho Honmachi (Olive Bus Sakate Line)",
        ),
        oliveBus,
        "10:20 → 10:25",
        "11:30 → 11:35",
        "12:00 → 12:05",
        "13:00 → 13:05",
      ),
      leg(
        "tonosho-to-takamatsu",
        [stops.tonosho, stops.shodoshimaFerry],
        words(
          "土庄港 → 高松港",
          "土庄港 → 高松港",
          "Tonosho Port → Takamatsu Port",
        ),
        shodoshimaFerry,
        "13:55 → 14:55",
        "14:45 → 15:45",
        "15:45 → 16:45",
      ),
      leg(
        "takamatsu-to-kotohira",
        [stops.takamatsu, stops.kotohira],
        words(
          "JR 高松 → 琴平（15:13 班次在多度津轉車）",
          "JR高松 → 琴平（15:13発は多度津で乗換）",
          "JR Takamatsu → Kotohira (15:13 via Tadotsu)",
        ),
        jr,
        "15:13 → 16:12",
        "16:25 → 17:19",
        "17:25 → 18:18",
      ),
    ],
    note: {
      before: "takamatsu-to-kotohira",
      text: words(
        "第一組在高松有 18 分鐘轉乘。若船班延誤，改搭 16:25 的直達列車。",
        "最初の案は高松で乗り継ぎ18分。船が遅れたら16:25発の直通列車へ。",
        "The first option leaves 18 minutes at Takamatsu. If the ferry runs late, take the 16:25 direct train.",
      ),
    },
  },
  "2026-12-28": {
    legs: [
      leg(
        "kotohira-to-suda",
        [stops.kotohira, stops.takuma],
        words(
          "JR 琴平 → 詫間（多度津轉車）",
          "JR琴平 → 詫間（多度津で乗換）",
          "JR Kotohira → Takuma via Tadotsu",
        ),
        jr,
        "06:42 → 07:13",
        "07:17 → 07:54",
        "08:06 → 08:41",
      ),
      leg(
        "kotohira-to-suda",
        [stops.takuma, stops.sudaBus],
        words(
          "JR 詫間站 → 須田站，再步行約 5 分鐘到港",
          "詫間駅 → 須田、港まで徒歩約5分",
          "Takuma Station → Suda stop, then ~5 min walk to port",
        ),
        takumaBus,
        "07:59 → 08:16",
        "08:49 → 09:05",
        "09:35 → 09:55",
      ),
      leg(
        "arrive-awashima",
        [stops.suda, stops.awashima],
        words("須田港 → 粟島", "須田港 → 粟島", "Suda Port → Awashima"),
        awashimaFerry,
        "09:10 → 09:25",
        "07:25 → 07:40",
        "10:50 → 11:05",
      ),
      leg(
        "awashima-to-suda",
        [stops.awashima, stops.suda],
        words("粟島 → 須田港", "粟島 → 須田港", "Awashima → Suda Port"),
        awashimaFerry,
        "11:15 → 11:30",
        "09:35 → 09:50",
        "14:30 → 14:45",
      ),
      leg(
        "awashima-to-suda",
        [stops.sudaBus, stops.takuma],
        words("須田站 → JR 詫間站", "須田 → 詫間駅", "Suda stop → JR Takuma"),
        takumaBus,
        "11:40 → 11:59",
        "10:57 → 11:16",
        "12:58 → 13:17",
        "15:00 → 15:16",
        "16:15 → 16:34",
      ),
      leg(
        "arrive-kanonji",
        [stops.takuma, stops.kanonji],
        words("JR 詫間 → 觀音寺", "JR詫間 → 観音寺", "JR Takuma → Kanonji"),
        jr,
        "12:54 → 13:16",
        "14:03 → 14:25",
        "15:18 → 15:35",
      ),
      leg(
        "kanonji-to-kotohira",
        [stops.kanonji, stops.kotohira],
        words(
          "JR 觀音寺 → 琴平（多度津轉車）",
          "JR観音寺 → 琴平（多度津で乗換）",
          "JR Kanonji → Kotohira via Tadotsu",
        ),
        jr,
        "14:14 → 15:12",
        "14:38 → 15:31",
        "15:12 → 16:12",
      ),
      leg(
        "arrive-manno-park",
        [stops.kotohira, stops.manno],
        words(
          "JR 琴平 → 滿濃公園直達接駁",
          "JR琴平 → まんのう公園直通シャトル",
          "JR Kotohira → Manno Park direct shuttle",
        ),
        mannoBus,
        "16:05 → 16:32",
        "16:40 → 17:07",
        "17:15 → 17:42",
      ),
      leg(
        "manno-to-kotohira",
        [stops.manno, stops.kotohira],
        words(
          "滿濃公園 → JR 琴平",
          "まんのう公園 → JR琴平",
          "Manno Park → JR Kotohira",
        ),
        mannoBus,
        "18:55 → 19:22",
        "19:40 → 20:07",
        "20:00 → 20:27",
      ),
    ],
    note: {
      before: "awashima-to-suda",
      text: words(
        "搭 07:25 的船須提早從琴平預約計程車。08:49 巴士到站後步行約 5 分鐘，請接 10:50 的船。若 14:45 才回到須田，轉 15:00 或 16:15 巴士並將觀音寺移到隔天。要先收滿濃町井蓋，從琴平搭預約計程車經 かりんの丘公園。",
        "07:25の船には琴平から予約タクシーで早めに移動。08:49発のバスからは10:50の船へ。14:45に須田へ戻ったら15:00または16:15のバスに乗り、観音寺を翌日へ。かりんの丘公園に寄るなら琴平から予約タクシーを利用。",
        "Book a taxi from Kotohira for the 07:25 sailing. If taking the 08:49 bus, use the 10:50 ferry. With a 14:45 return to Suda, catch the 15:00 or 16:15 bus and move Kanonji to the next day. Take a reserved taxi via Karin-no-Oka Park if visiting the Manno cover first.",
      ),
    },
  },
  "2026-12-29": {
    legs: [
      leg(
        "arrive-zentsuji",
        [stops.kotohira, stops.zentsuji],
        words("JR 琴平 → 善通寺", "JR琴平 → 善通寺", "JR Kotohira → Zentsuji"),
        jr,
        "09:05 → 09:10",
        "08:43 → 08:48",
        "09:42 → 09:47",
      ),
      leg(
        "arrive-tadotsu",
        [stops.zentsuji, stops.tadotsu],
        words(
          "JR 善通寺 → 多度津",
          "JR善通寺 → 多度津",
          "JR Zentsuji → Tadotsu",
        ),
        jr,
        "13:19 → 13:26",
        "12:19 → 12:27",
        "14:19 → 14:27",
      ),
      leg(
        "arrive-marugame",
        [stops.tadotsu, stops.marugame],
        words("JR 多度津 → 丸龜", "JR多度津 → 丸亀", "JR Tadotsu → Marugame"),
        jr,
        "14:02 → 14:07",
        "13:30 → 13:36",
        "14:09 → 14:14",
      ),
      leg(
        "marugame-to-kotohira",
        [stops.marugame, stops.kotohira],
        words(
          "JR 丸龜 → 琴平（15:38 班次在多度津轉車）",
          "JR丸亀 → 琴平（15:38発は多度津で乗換）",
          "JR Marugame → Kotohira (15:38 via Tadotsu)",
        ),
        jr,
        "16:08 → 16:33",
        "15:38 → 16:12",
        "16:59 → 17:19",
      ),
    ],
    note: {
      before: "arrive-marugame",
      text: words(
        "若 14:27 才到多度津，請選更晚的丸龜方向列車。",
        "14:27に多度津着の場合は、後続の丸亀方面の列車をご利用ください。",
        "If you arrive in Tadotsu at 14:27, take a later train towards Marugame.",
      ),
    },
  },
  "2026-12-30": {
    legs: [
      leg(
        "arrive-ayagawa",
        [stops.kotodenKotohira, stops.ayagawa],
        words(
          "琴電琴平 → 綾川",
          "琴電琴平 → 綾川",
          "Kotoden Kotohira → Ayagawa",
        ),
        kotoden("k21"),
        "10:42 → 11:03",
        "10:12 → 10:33",
        "11:12 → 11:33",
      ),
      leg(
        "takinomiya-to-kotohira",
        [stops.takinomiya, stops.kotodenKotohira],
        words(
          "琴電瀧宮 → 琴電琴平",
          "滝宮 → 琴電琴平",
          "Takinomiya → Kotoden Kotohira",
        ),
        kotoden("k15"),
        "13:42 → 14:02",
        "13:12 → 13:32",
        "14:12 → 14:32",
      ),
    ],
  },
  "2026-12-31": {
    legs: [
      leg(
        "arrive-utazu",
        [stops.kotohira, stops.utazu],
        words(
          "JR 琴平 → 宇多津（08:06 班次在多度津轉車）",
          "JR琴平 → 宇多津（08:06発は多度津で乗換）",
          "JR Kotohira → Utazu (08:06 via Tadotsu)",
        ),
        jr,
        "08:06 → 09:03",
        "09:05 → 09:30",
        "10:05 → 10:33",
      ),
      leg(
        "arrive-sakaide",
        [stops.utazu, stops.sakaide],
        words("JR 宇多津 → 坂出", "JR宇多津 → 坂出", "JR Utazu → Sakaide"),
        jr,
        "12:40 → 12:45",
        "12:12 → 12:16",
        "12:18 → 12:23",
      ),
      leg(
        "sakaide-to-kotohira",
        [stops.sakaide, stops.kotohira],
        words(
          "JR 坂出 → 琴平（13:30 班次在多度津轉車）",
          "JR坂出 → 琴平（13:30発は多度津で乗換）",
          "JR Sakaide → Kotohira (13:30 via Tadotsu)",
        ),
        jr,
        "13:30 → 14:12",
        "13:00 → 13:31",
        "14:00 → 14:32",
      ),
    ],
    note: {
      before: "arrive-utazu",
      text: words(
        "JR 採休日班表。想趕上水族館 11:00 的海豚場，優先選 08:06 出發。",
        "JRは休日ダイヤ。水族館の11:00のイルカプログラムに合わせるなら08:06発がおすすめです。",
        "JR runs the holiday timetable. Take the 08:06 train for the aquarium’s 11:00 dolphin program.",
      ),
    },
  },
  "2027-01-01": {
    legs: [
      leg(
        "arrive-airport",
        [stops.kotohira, stops.airport],
        words(
          "琴平 → 高松機場（07:17 為 JR 經坂出到高松，再轉 3 號站牌利木津巴士）",
          "琴平 → 高松空港（07:17は坂出経由でJR高松、3番のりばでリムジンバスに乗換）",
          "Kotohira → Takamatsu Airport (07:17 via Sakaide to JR Takamatsu, then limousine bus from stop 3)",
        ),
        [kinku, jr, airportOut],
        "09:45 → 10:36",
        "07:40 → 08:31",
        "07:17 → 08:07 / 08:43 → 09:28",
      ),
    ],
    note: {
      before: "arrive-airport",
      text: words(
        "13:20 起飛。11:45 直達車要到 12:36 才到。若 09:45 當場客滿，優先搭計程車。",
        "13:20出発。11:45の直行バスは12:36着です。09:45便が満席の場合はタクシーを利用してください。",
        "Flight departs at 13:20. The 11:45 direct bus arrives at 12:36. If the 09:45 bus is full, take a taxi.",
      ),
    },
  },
};

export function getTransitSchedule(date: string) {
  return schedule[date];
}
