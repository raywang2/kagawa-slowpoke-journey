export const mascotShopList =
  "https://www.san-ei-boeki.co.jp/wp-content/uploads/2026/08/5095473dab23b776b38945514b1c0139.pdf";

interface MascotShop {
  name: string;
  area: string;
  address: string;
  coordinates: [number, number];
  website?: string;
  note?: string;
}

const donki = "https://www.donki.com/store/shop_detail.php?shop_id=";
const highway = "https://www.w-holdings.co.jp/sapa/";

// 三英貿易 2026/8/28 的 21 個櫃位。機場兩間店共用航廈標記。
export const mascotShops: MascotShop[] = [
  {
    name: "ハレノヒヤ高松オルネ店",
    area: "JR 高松站・高松オルネ北館 1F",
    address: "香川県高松市浜ノ町1-20 高松オルネ北館 1F",
    coordinates: [34.350865, 134.046528],
    website: "https://www.s-kiosk.jp/shop/",
  },
  {
    name: "四国ショップ88",
    area: "高松港・マリタイムプラザ高松 1F",
    address: "香川県高松市サンポート2-1 マリタイムプラザ高松 1F",
    coordinates: [34.352527, 134.047315],
    website: "https://shikokushop88.com/?mode=f3",
  },
  {
    name: "瀬戸の土産 スーベニア",
    area: "瓦町站・瓦町FLAG 2F",
    address: "香川県高松市常磐町1-3-1 瓦町FLAG 2F",
    coordinates: [34.3384, 134.048931],
    website: "https://www.k-flag.jp/shoplist/souvenir.html",
  },
  {
    name: "ドン・キホーテ高松丸亀町店",
    area: "高松市・丸龜町商店街",
    address: "香川県高松市丸亀町14-8",
    coordinates: [34.344957, 134.050481],
    website: donki + "654",
  },
  {
    name: "キデイランド高松店",
    area: "高松市・ゆめタウン高松 1F",
    address: "香川県高松市三条町字中所608-1 ゆめタウン高松 1F",
    coordinates: [34.31698, 134.04152],
    website: "https://www.izumi.jp/tenpo/takamatsu/shop/life/kiddyland",
  },
  {
    name: "ドン・キホーテ パウ高松店",
    area: "高松市・上天神町",
    address: "香川県高松市上天神町536",
    coordinates: [34.310898, 134.036041],
    website: donki + "104",
  },
  {
    name: "ドン・キホーテ屋島店",
    area: "高松市・琴電屋島站附近",
    address: "香川県高松市高松町2554-13",
    coordinates: [34.338837, 134.106526],
    website: donki + "727",
  },
  {
    name: "高松空港｜四国空市場、免税店",
    area: "高松機場航廈 2F・兩個櫃位",
    address: "香川県高松市香南町岡1312-7 高松空港ターミナルビル 2F",
    coordinates: [34.218705, 134.018547],
    note: "四国空市場（YOSORA）在一般區。免税店在國際線出境管制區。",
    website: "https://www.takamatsu-airport.com/guide/map02.php",
  },
  {
    name: "ひだまりテラス綾川",
    area: "綾川町・呆呆獸公園附近",
    address: "香川県綾歌郡綾川町萱原484",
    coordinates: [34.247452, 133.933853],
    note: "標記依三英貿易名單上的門牌定位。",
  },
  {
    name: "道の駅 滝宮",
    area: "綾川町・滝宮站附近",
    address: "香川県綾歌郡綾川町滝宮1578",
    coordinates: [34.250026, 133.917353],
    website: "https://michinoeki-takinomiya.com/facility/",
  },
  {
    name: "小豆島国際ホテル（ヤドンのお宿）",
    area: "小豆島土庄町・天使之路旁",
    address: "香川県小豆郡土庄町甲24-67",
    coordinates: [34.479452, 134.187703],
    website: "https://www.shodoshima-kh.jp/guide/",
  },
  {
    name: "中野うどん学校 琴平校",
    area: "琴平町・金刀比羅宮參道",
    address: "香川県仲多度郡琴平町796",
    coordinates: [34.18696, 133.818166],
    website: "https://www.nakanoya.net/access/",
  },
  {
    name: "ドン・キホーテ 丸亀店",
    area: "丸龜市・大手町",
    address: "香川県丸亀市大手町3-10-20",
    coordinates: [34.289593, 133.796768],
    website: donki + "316",
  },
  {
    name: "丸亀城内観光案内所",
    area: "丸龜城・見返坂坡道入口",
    address: "香川県丸亀市一番丁（丸亀城内）",
    coordinates: [34.287209, 133.799751],
    note: "穿過大手門，在通往天守的見返坂坡道腳下。",
    website: "https://www.city.marugame.lg.jp/site/castle/8162.html",
  },
  {
    name: "与島パーキングエリア",
    area: "坂出市・瀨戶大橋 与島プラザ",
    address: "香川県坂出市与島町587",
    coordinates: [34.38561, 133.8155],
    website: "https://www.seto-oohashi.com/access/",
  },
  // SA / PA 座標以香川縣開放資料的上下行分點為準。
  {
    name: "津田の松原SA 上り線",
    area: "讚岐市・往德島方向",
    address: "香川県さぬき市津田町鶴羽935-5",
    coordinates: [34.276929, 134.264173],
    website: highway + "22030/facility/",
  },
  {
    name: "津田の松原SA 下り線",
    area: "讚岐市・往高松方向",
    address: "香川県さぬき市津田町鶴羽939-1",
    coordinates: [34.275359, 134.264523],
    website: highway + "22040/facility/",
  },
  {
    name: "府中湖PA 下り線 売店",
    area: "坂出市・往岡山／松山方向",
    address: "香川県坂出市府中町宇川西3785-19",
    coordinates: [34.273347, 133.922526],
    website: highway + "22060/facility/",
  },
  {
    name: "豊浜サービスエリア 上り線",
    area: "觀音寺市・往高松／岡山方向",
    address: "香川県観音寺市豊浜町箕浦甲2180-1",
    coordinates: [34.057161, 133.637143],
    website: highway + "22090/facility/",
  },
  {
    name: "豊浜サービスエリア 下り線",
    area: "觀音寺市・往松山／高知／德島方向",
    address: "香川県観音寺市豊浜町箕浦甲1842-2",
    coordinates: [34.053582, 133.634757],
    website: highway + "22100/facility/",
  },
];
