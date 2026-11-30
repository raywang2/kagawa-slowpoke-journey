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
  hours: "10:00–20:00",
  website: "https://shop.pokemon.co.jp/en/shop/pokemoncenter-kagawa/",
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
export const days: Day[] = [
  {
    t: "抵達高松",
    night: "高松・1面",
    h: "先取得主角與官方周邊",
    sub: `日本時間 ${bookedTrip.arrivalTime} 抵達高松機場。下午進市區放行李，再步行收井蓋和逛寶可夢中心。`,
    stops: [
      {
        title: "高松機場 → 高松市區",
        m: "12/23 的機場利木津巴士可搭 13:20（機場 2 號站牌），13:55 到瓦町、14:10 到 JR 高松站。入境或提領行李較久就搭下一班。",
        links: [
          [
            "琴電巴士｜高松站方向時刻表",
            "https://www.kotoden.co.jp/publichtm/bus/limousine/2012/pdf/20261201nobori.pdf",
          ],
        ],
      },
      { lid: "takamatsu", m: "從瓦町站步行；井蓋在商店街交會處附近。" },
      {
        title: pokemonCenter.englishName,
        m: `${pokemonCenter.address}；官方目前標示每日${pokemonCenter.hours}。`,
        links: [
          ["官方店舖頁", pokemonCenter.website],
          ["導航", G(pokemonCenter.coordinates.join(","))],
        ],
      },
      {
        title: "玉藻公園（高松城跡）",
        m: "若白天抵達且住高松站附近，先走水城遺構；PTT非自駕旅記認為比預期更有探索感。",
        links: [["導航", G("玉藻公園")]],
        optional: true,
      },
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
    t: "東讚鐵道日",
    night: "高松・3面",
    h: "JR一路向東，再用琴電收尾",
    sub: "三本松與志度都靠JR；三木町則由琴電長尾線學園通站步行。",
    stops: [
      { lid: "higashi", m: "JR三本松站步行前往。" },
      { lid: "sanuki", m: "就在JR志度站南口。" },
      {
        title: "志度 → 瓦町 → 學園通",
        m: "從琴電志度線回瓦町，轉長尾線；轉乘時預留緩衝。",
      },
      { lid: "miki", m: "學園通站步行至三木町役場。" },
    ],
    route: D("JR高松站", "三木町役場", "ひとの駅さんぼんまつ|JR志度站"),
  },
  {
    t: "綾川＋滿濃",
    night: "高松・3面",
    h: "兩面綾川，再處理唯一交通缺口",
    sub: "琴電琴平線往滝宮；下午續往琴平，以預約計程車往返滿濃町。",
    stops: [
      {
        lid: "ayagawaNew",
        m: "從滝宮站周邊步行／短程接駁；與下一面相距約1.5公里。",
      },
      { lid: "ayagawa", m: "道の駅滝宮。若天氣差，可在滝宮站叫短程計程車。" },
      { title: "滝宮 → 琴電琴平", m: "搭琴電續往琴平，於車站會合預約計程車。" },
      {
        lid: "manno",
        m: "かりんの丘公園沒有實用的固定公車；琴平或岡田站往返計程車最穩。",
      },
      {
        title: "琴平溫泉／參道晚餐",
        m: "回到琴平後只在平地散步，不把金刀比羅宮登山塞進同一天。",
        optional: true,
      },
    ],
    tip: "這一天仍是不自駕方案，但不是「零計程車」。若完全拒搭計程車，滿濃町很難納入9天全制霸。",
  },
  {
    t: "琴平＋善通寺＋多度津",
    night: "高松・3面",
    h: "參道、古寺、鐵道一次串起",
    sub: "上午早到琴平，之後用JR土讚線與予讚線回高松。",
    stops: [
      {
        lid: "kotohira",
        m: "琴電琴平／JR琴平站步行；御本宮785階，奧社合計1,368階。",
      },
      {
        title: "金刀比羅宮",
        m: "一般版走到御本宮後下山；只有體力充足才續攻奧社，並預留3–4小時往返。",
        links: [["導航", G("金刀比羅宮")]],
      },
      {
        title: "JR琴平 → JR善通寺",
        m: "善通寺井蓋從車站步行約18分鐘；原市民巴士已於2024年3月底廢止。",
      },
      {
        lid: "zentsuji",
        m: "南大門前にぎわい広場；參觀總本山善通寺後原路回站。",
      },
      {
        title: "釜あげうどん 長田 in 香の香",
        m: "若營業日與列車銜接合適，可在金藏寺站附近安排午餐；PTT兩篇旅記皆給予高評價。",
        links: [["導航", G("釜あげうどん 長田 in 香の香")]],
        optional: true,
      },
      { lid: "tadotsu", m: "JR多度津站旁SL展示附近，適合利用轉車空檔。" },
    ],
    field:
      "PTT實走提醒：早上參拜較少人，但參道店家約10點後才陸續開；炎熱季節不要再把栗林公園或丸龜城硬塞同一天。",
    route: D(
      "琴電琴平站",
      "JR高松站",
      "總本山善通寺|釜あげうどん 長田 in 香の香|JR多度津站",
    ),
  },
  {
    t: "中讚三站",
    night: "高松・3面",
    h: "最輕鬆的JR收集日",
    sub: "坂出、宇多津、丸龜都在同一條JR走廊，今天把景點時間留給丸龜。",
    stops: [
      { lid: "sakaide", m: "出JR坂出站南口即達。" },
      { lid: "utazu", m: "從JR宇多津站步行至臨海公園；來回須預留步行時間。" },
      {
        title: "本格手打うどん おか泉",
        m: "宇多津人氣店；PTT旅記曾遇約30人排隊但翻桌快。是否前往依排隊與列車時間決定。",
        links: [["導航", G("本格手打うどん おか泉")]],
        optional: true,
      },
      { lid: "marugame", m: "JR丸龜站旁。" },
      {
        title: "丸龜城",
        m: "現存十二天守之一；從車站步行可達，但登城坡度明顯，建議保留約1.5–2小時。",
        links: [["導航", G("丸龜城")]],
      },
      {
        title: "骨付鳥晚餐",
        m: "回高松或留在丸龜用餐；避免把晚餐綁死在末班車前。",
        optional: true,
      },
    ],
    field:
      "PTT近期遊記認為丸龜城護城河與石垣值得看，但城內展示不算多；重點是城郭、石垣與登高景觀。",
    route: D(
      "JR高松站",
      "JR高松站",
      "JR坂出站|宇多津臨海公園|本格手打うどん おか泉|JR丸龜站|丸龜城",
    ),
  },
  {
    t: "粟島＋觀音寺",
    night: "高松・2面",
    h: "全程最需要精準銜接的一天",
    sub: "JR詫間站 → 社區巴士 → 須田港 → 粟島；回到本島後再搭JR到觀音寺。",
    stops: [
      {
        title: "高松 → JR詫間 → 須田港",
        m: "只採用能接上粟島汽船的班次；假日／週日班次另查。",
        links: [
          [
            "社區巴士",
            "https://www.city.mitoyo.lg.jp/kakuka/seisaku/koutsuu/1_1/11655.html",
          ],
          [
            "粟島汽船",
            "https://www.city.mitoyo.lg.jp/kakuka/seisaku/koutsuu/1_1/1_3/2670.html",
          ],
        ],
      },
      {
        lid: "mitoyo",
        m: "粟島港步行約5分鐘；務必先確認回程船，不在島上壓最後一班。",
      },
      {
        title: "須田港 → JR詫間 → JR觀音寺",
        m: "回程巴士若無法銜接，可在須田港預約計程車到詫間站。",
      },
      { lid: "kanonji", m: "大正橋Plaza前，JR觀音寺站步行約1分鐘。" },
      {
        title: "琴彈公園／錢形砂繪",
        m: "只有回程銜接充裕才從觀音寺站加搭計程車；不要影響返高松列車。",
        optional: true,
      },
    ],
    tip: "若巴士與船班無法銜接，查過年末班表後再考慮與 D9 交換。",
    field:
      "PTT實旅提醒：高屋神社天空鳥居接駁有人數限制，熱門日可能提早售罄，且道路施工或季節會停駛；本方案不把它當成必達點。父母濱則需潮汐與預約回程交通，另列為替代行程。",
  },
  {
    t: "小豆島",
    night: "高松・2面",
    h: "池田進、土庄出的一日穿越",
    sub: "從高松搭船到池田港，先收小豆島町，再用橄欖巴士往土庄町。",
    stops: [
      {
        title: "高松港 → 池田港",
        m: "選池田港是為了先接近小豆島ふるさと村；船班約需60分鐘。",
        links: [["官方船班", "https://shodoshima.or.jp/access/"]],
      },
      {
        lid: "shodoshima",
        m: "池田港轉三都西線等島內巴士，在小豆島ふるさと村下車。",
      },
      {
        title: "橄欖公園",
        m: "巴士銜接漂亮才停留；可借掃帚拍照，否則直接前往土庄。",
        links: [["導航", G("道の駅 小豆島オリーブ公園")]],
        optional: true,
      },
      { lid: "tonosho", m: "搭巴士前往土庄本町周邊，再步行進迷路之町。" },
      {
        title: "迷路之町＋土淵海峽",
        m: "井蓋周邊可順遊西光寺、妖怪美術館外圍與世界最窄海峽；住宅區拍照需避開住戶個資。",
      },
      {
        title: "Angel Road",
        m: "只在退潮時間吻合且仍保有回程船緩衝時加入。",
        optional: true,
      },
      {
        title: "土庄港 → 高松港",
        m: "普通船與高速船皆有；把最後一班之前的班次設為目標。",
      },
    ],
    tip: "純巴士版以兩面井蓋、迷路之町為核心；想加寒霞溪、丸金醬油與橄欖公園，建議改成預約觀光計程車，不要硬追公車。",
    field:
      "PTT兩種實旅都指出島內巴士難串多個景點；另有旅客使用HELLO CYCLING電輔車遊土庄，但島上坡度與還車點需先看App。",
  },
  {
    t: "直島",
    night: "高松・1面",
    h: "收完最後一面，再看瀨戶內藝術",
    sub: "高松港往返宮浦港；井蓋就在港口周邊，不需要先搭島內巴士。",
    stops: [
      {
        title: "高松港 → 宮浦港",
        m: "普通渡輪目前約50分鐘；船票先到先得，提早到港。",
        links: [["四國汽船", "https://shikokukisen.com/takamatsu-miyanoura/"]],
      },
      { lid: "naoshima", m: "直島Pavilion附近，先拍完再開始島內行程。" },
      {
        title: "本村／地中美術館／Benesse",
        m: "擇一主題深逛；美術館門票與休館日先確認。",
        optional: true,
      },
      {
        title: "宮浦港 → 高松港",
        m: "島內巴士容量有限，回程至少保留一班船的緩衝。",
      },
    ],
    tip: "出發前確認美術館的年末開館日；若休館，可比較 D7 或 D9 的開館與船班再調整。",
  },
  {
    t: "高松備援日",
    night: "高松",
    h: "把不確定性留在最後",
    sub: "優先補收井蓋，也可留給因天候延期的離島行程；全收齊後再安排高松市區。",
    stops: [
      {
        title: "檢查18面進度",
        m: "優先補高松、三木、坂出等容易由鐵路抵達的點。",
      },
      {
        title: "栗林公園",
        m: "無缺漏且至少有半天才安排；完整南北庭園建議抓2.5–3小時，掬月亭可休息。",
        links: [["導航", G("栗林公園")]],
        optional: true,
      },
      {
        title: "Pokémon Center／商店街補貨",
        m: "若 D1 抵達太晚，今日可補逛；先確認當日營業時間。",
        optional: true,
      },
    ],
    field:
      "PTT實走普遍認為栗林公園2小時仍偏趕，且夏季曝曬明顯；不要和金刀比羅宮完整登山排在同一天。",
  },
  {
    t: "返程",
    night: null,
    h: "從高松市區前往機場",
    sub: `日本時間 ${bookedTrip.takeoffTime} 從高松機場起飛。早餐後退房，預計 10:26 抵達機場。`,
    stops: [
      {
        title: "高松站 → 高松機場",
        m: "1/1 可搭 09:41 從 JR 高松站 3 號站牌出發的機場利木津巴士，同一班 09:54 停瓦町 2 號站牌，10:26 抵達高松機場。從高松站上車可提早排隊搭 09:35 或 09:38 的班次。",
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
  links?: [label: string, url: string][];
  optional?: boolean;
}

export interface Day {
  t: string;
  night: string | null;
  h: string;
  sub: string;
  stops: Stop[];
  tip?: string;
  field?: string;
  route?: string;
}

export type PrepPart = string | { text: string; url: string };

const busTimetable =
  "https://www.city.mitoyo.lg.jp/kakuka/seisaku/koutsuu/1_1/11655.html";
const awashimaFerry =
  "https://www.city.mitoyo.lg.jp/kakuka/seisaku/koutsuu/1_1/1_3/2670.html";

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
  ["預約琴平／岡田往返かりんの丘公園的計程車"],
  [
    "先排定",
    { text: "粟島", url: awashimaFerry },
    "日，確認",
    { text: "巴士", url: busTimetable },
    "與",
    { text: "船", url: awashimaFerry },
    "的完整回程鏈",
  ],
  ["確認直島美術館開館日與預約"],
  ["下載離線地圖並截圖18面座標"],
  ["準備現金：部分巴士、渡輪或高速船未必支援IC卡"],
];
