import { bookedTrip, shodoshimaGpx } from "../data";
import {
  shodoshimaNorthAndEastKm,
  shodoshimaNorthAndEastMaxElevation,
  shodoshimaSouthAndWestKm,
  shodoshimaSouthAndWestMaxElevation,
} from "../shodoshima-route";
import type { DataTranslationBundle, PlaceTranslation } from "./types";

const spotBadge = "景";
const hotelBadge = "宿";
const portBadge = "港";
const stationBadge = "駅";
const airportBadge = "空";

const hotelSunshineTakamatsuJa: PlaceTranslation = {
  name: "ホテルサンシャイン高松",
  location: "JR栗林駅から徒歩約1分",
  description: "12/23–12/25 宿泊。",
  badgeLabel: hotelBadge,
};

const bayResortShodoshimaJa: PlaceTranslation = {
  name: "ベイリゾートホテル小豆島",
  location: "小豆島古江・坂手港周辺",
  description: "12/25–12/27 宿泊。",
  badgeLabel: hotelBadge,
};

const kotoriKotohiraJa: PlaceTranslation = {
  name: "コトリ コワーキング＆ホステル琴平",
  location: "金刀比羅宮表参道そば・JR琴平駅から徒歩約6分",
  description: "12/27–1/1 宿泊。",
  badgeLabel: hotelBadge,
};

const ritsurinGardenJa: PlaceTranslation = {
  name: "栗林公園",
  location: "高松市・スターラックス航空特典チケット対象（12月 07:00–17:00）",
  ticketLabel: "栗林公園の開園時間・入園案内",
  description:
    "国の特別名勝に指定された大名庭園。スターラックス航空の特典チケットで入園可能。D1に栗林公園前で荷物を預けたあと、そのまま散策できます（12月は17:00閉園）。",
  badgeLabel: spotBadge,
};

const ritsurinanJa: PlaceTranslation = {
  name: "かがわ物産館 栗林庵",
  location: "高松市（栗林公園東門そば）",
  description:
    "香川県産のお土産や「うどん県×ヤドン」コラボグッズの専門店。2026年ヤドンスタンプラリーの四角スタンプ設置拠点でもあります（11–1月 09:00–17:00・無休）。",
  badgeLabel: spotBadge,
};

const tamamoParkJa: PlaceTranslation = {
  name: "玉藻公園（高松城跡）",
  location: "ことでん高松築港駅すぐ",
  ticketLabel: "公式開園時間・入園料",
  description: "お堀沿いに高松城跡と櫓を眺めながら散策できます。",
  badgeLabel: spotBadge,
};

const slowpokePostJa: PlaceTranslation = {
  name: "ヤドンポスト",
  location: "高松中央郵便局前",
  description:
    "記念撮影やポストカードの投函が可能。屋外設置のため通りすがりに立ち寄れます。",
  badgeLabel: "郵",
};

const pokemonCenterJa = {
  name: "ポケモンセンターカガワ",
  address: "香川県高松市丸亀町8-23 丸亀町グリーン 東館1F",
  location: "丸亀町商店街",
  description: "丸亀町グリーン東館1Fにあります。",
  badgeLabel: spotBadge,
};

const montbellTakamatsuJa: PlaceTranslation = {
  name: "イオンモール高松（モンベル＋Workman Colors）",
  location: "高松市・10:00–21:00（モンベルはアウトレット併設・免税対応）",
  description:
    "1Fにファクトリーアウトレット併設・免税対応のモンベル高松店、館内にWorkman Colors イオンモール高松店があります。JR高松駅9番のりば・ことでん高松築港駅1番のりばからバス約20分。HELLO CYCLINGのステーションも併設。",
  badgeLabel: spotBadge,
};

const kagawaChristmasMarketJa: PlaceTranslation = {
  name: "かがわクリスマスマーケット2026",
  location: "高松港・滞在中12/23–12/25に訪問可能",
  ticketLabel: "スケート料金・予約案内",
  description:
    "2026/12/3–12/25 毎日15:00–21:00開催、17:00点灯。入場無料（一部体験は有料）。花火は指定日のみ実施のため公式サイトをご確認ください。",
  badgeLabel: spotBadge,
};

const yashimaSummitJa: PlaceTranslation = {
  name: "屋島（山上／やしまーる）",
  location: "高松市（屋島山上）",
  description:
    "高松市街と瀬戸内海の多島美を一望できる溶岩台地と交流拠点施設。2026年ヤドンスタンプラリーの丸スタンプ設置拠点（火曜定休）。",
  badgeLabel: spotBadge,
};

const shidojiJa: PlaceTranslation = {
  name: "志度寺",
  location: "JR志度駅から徒歩約10分",
  description: "四国八十八ヶ所第86番札所。五重塔や仁王門が見どころです。",
  badgeLabel: spotBadge,
};

const edionYoumeTownJa: PlaceTranslation = {
  name: "ゆめタウン高松（エディオン免税家電＋ユニクロ大型店）",
  address: "香川県高松市三条町608-1（南館1F エディオン／東館3F ユニクロ）",
  location: "高松市・10:00–21:00（免税対応・ことでん三条駅から徒歩約10分）",
  description:
    "南館1Fはエディオン免税家電（家電・PC・美容家電・Apple製品）、東館3Fは中四国最大級の免税ユニクロ大型店（UTme!対応）、1Fにはヤドングッズ取扱いのキデイランドもあります。※イオンモール高松のユニクロは2026/2/28に閉店済み。",
  badgeLabel: spotBadge,
};

const busshozanOnsenJa: PlaceTranslation = {
  name: "仏生山温泉（天平湯）",
  location: "ことでん仏生山駅から徒歩約10分",
  ticketLabel: "入浴料・営業時間",
  description:
    "平日11:00–24:00（最終受付23:00・火曜定休）。内湯と露天風呂があり、栗林公園駅からことでん琴平線で仏生山駅へ直通で行けて便利です。",
  badgeLabel: spotBadge,
};

const sansyuIdutsuJa: PlaceTranslation = {
  name: "讃州井筒屋敷",
  location: "東かがわ市（引田）",
  description:
    "江戸時代の醤油・酒造商家を活かした観光施設。和三盆の型抜き体験ができ、2026年ヤドンスタンプラリーの丸スタンプ設置拠点（水曜・年末年始休館）。",
  badgeLabel: spotBadge,
};

const tsudaMatsubaraJa: PlaceTranslation = {
  name: "道の駅 津田の松原",
  location: "さぬき市（国道11号）",
  description:
    "県立琴林公園内にある道の駅。物産センターに2026年ヤドンスタンプラリーの丸スタンプを設置（09:00–17:00・元日休）。",
  badgeLabel: spotBadge,
};

const theatronJa: PlaceTranslation = {
  name: "さぬき市野外音楽広場 テアトロン",
  location: "さぬき市（大串自然公園内）",
  description:
    "大串自然公園内にある瀬戸内海を望む古代ギリシャ風の円形劇場。徒歩で自由に散策できます。",
  badgeLabel: spotBadge,
};

const takamatsuAirportArrivalJa: PlaceTranslation = {
  name: "高松空港（到着）",
  location: `国際線到着 ${bookedTrip.arrivalTime}・2番のりばからリムジンバス乗車`,
  description:
    "12/23に高松空港到着後、2番のりばからことでんリムジンバスで「栗林公園前」へ向かいます。",
  badgeLabel: airportBadge,
};

const takamatsuAirportJa: PlaceTranslation = {
  name: "高松空港",
  location: "国際線帰国便 13:20発",
  description:
    "09:45発の琴空バスで10:36頃にターミナルへ到着予定。搭乗手続きを行います。",
  badgeLabel: airportBadge,
};

const takamatsuPortJa: PlaceTranslation = {
  name: "高松港",
  location: "直島・小豆島フェリーのりば（JR高松駅から徒歩約5分）",
  description:
    "【直島・宮浦港行き フェリー（50分・片道¥680／往復¥1,360）】08:12、10:14、12:40、15:35、18:05\n【小豆島・土庄港行き フェリー（60分・片道¥700／スターラックス特典チケット対象）】06:25、07:20、08:02、09:00、10:00、10:40、11:35、12:45、13:40、（15:10 平日危険物積載便のため乗船不可）、16:10、17:20、17:50、18:50、20:20",
  badgeLabel: portBadge,
};

const miyanouraPortJa: PlaceTranslation = {
  name: "宮浦港（直島）",
  location: "直島の玄関港・高松港行きフェリーのりば",
  description:
    "【高松港行き フェリー（60分・片道¥680）】07:00、09:07、11:30、14:20、17:00（高速船は06:45、08:40、19:45のみ）。フェリーのりばを出てすぐ横に直島パヴィリオンとポケふたがあります。",
  badgeLabel: portBadge,
};

const naoshimaPavilionJa: PlaceTranslation = {
  name: "直島パヴィリオン",
  location: "宮浦港そば",
  description: "宮浦港に到着したらまず港の白いメッシュ構造のオブジェを鑑賞。",
  badgeLabel: spotBadge,
};

const chichuMuseumJa: PlaceTranslation = {
  name: "地中美術館",
  location: "直島南岸・日時指定予約制",
  ticketLabel: "公式チケット・日時予約",
  description:
    "安藤忠雄設計の地下美術館。宮浦港から町営バスと無料シャトルバスを乗り継いでアクセスします。",
  badgeLabel: spotBadge,
};

const tonoshoPortJa: PlaceTranslation = {
  name: "土庄港（小豆島）",
  location: "小豆島フェリー発着港・HELLO CYCLING密集エリア",
  description:
    "【高松港行き フェリー（60分・片道¥700／スターラックス特典チケット対象）】06:36、07:35、08:35、09:25、10:20、11:25、12:20、13:55、14:45、15:45、16:30、17:30、18:40、19:30、20:10。ホテルの予約制無料送迎バスまたは小豆島オリーブバスへ乗換可能。",
  badgeLabel: portBadge,
};

const fukudaPortJa: PlaceTranslation = {
  name: "福田港",
  location: "小豆島北東岸・ランチ補給ポイント",
  description:
    "大部を経由して北東岸の港へ。海を眺めながら休憩・昼食をとり、東岸へ進みます。",
  badgeLabel: portBadge,
};

const osakaCastleStoneParkJa: PlaceTranslation = {
  name: "大坂城残石記念公園",
  location: "小豆島北岸・道の駅",
  description:
    "大坂城築城時の採石遺跡が残る公園。北岸サイクリング途中の休憩・給水にぴったりです。",
  badgeLabel: spotBadge,
};

const kankakeiJa: PlaceTranslation = {
  name: "寒霞渓（寒霞渓ロープウェイ山頂駅）",
  location: "小豆島",
  description:
    "日本三大渓谷の一つ。年中無休で、ロープウェイ山頂駅に2026年ヤドンスタンプラリーの丸スタンプを設置（悪天候時は運休の場合あり）。",
  badgeLabel: spotBadge,
};

const marukinMuseumJa: PlaceTranslation = {
  name: "マルキン醤油記念館",
  location: "醤の郷・09:00開館",
  ticketLabel: "公式開館時間・入館料",
  description: "合掌造りの木造醤油蔵を改装した記念館。12/29から年末年始休館。",
  badgeLabel: spotBadge,
};

const oliveParkJa: PlaceTranslation = {
  name: "道の駅 小豆島オリーブ公園",
  location: "小豆島南岸・道の駅",
  description:
    "ギリシャ風車と瀬戸内海の絶景が広がる公園。園内には少し上り坂があります。",
  badgeLabel: spotBadge,
};

const dofuchiStraitJa: PlaceTranslation = {
  name: "迷路のまち・土渕海峡",
  location: "土庄本町・永代橋",
  description: "迷路のまちから永代橋まで散策。橋の下を流れるのが土渕海峡です。",
  badgeLabel: spotBadge,
};

const angelRoadJa: PlaceTranslation = {
  name: "エンジェルロード",
  location: "小豆島土庄町",
  description:
    "1日2回、干潮時に現れる砂の道。土庄港から近く、訪問前に公式潮見表をご確認ください。",
  badgeLabel: spotBadge,
};

const sudaPortJa: PlaceTranslation = {
  name: "須田港",
  location: "粟島汽船のりば（粟島まで片道約15分）",
  description:
    "JR詫間駅から三豊市コミュニティバス（詫間線）でアクセスし、粟島汽船フェリーで粟島へ往復（片道約15分・現金払い。出発前に公式時刻表を確認）。",
  badgeLabel: portBadge,
};

const zenigataLookoutJa: PlaceTranslation = {
  name: "琴弾公園／銭形砂絵",
  location: "象ヶ鼻岩銭形展望台",
  description: "琴弾山の展望台から有明浜の「寛永通宝」の砂絵を一望できます。",
  badgeLabel: spotBadge,
};

const chichibugahamaJa: PlaceTranslation = {
  name: "父母ヶ浜",
  location: "香川・三豊市",
  description:
    "水鏡の絶景を撮るなら、事前に干潮時刻と日の入り時刻を確認しておきましょう。",
  badgeLabel: spotBadge,
};

const takayaShrineJa: PlaceTranslation = {
  name: "高屋神社 本宮（天空の鳥居）",
  location: "香川・観音寺市",
  description:
    "稲積山山頂にある本宮。訪問前に公式の交通規制・登山道案内をご確認ください。",
  badgeLabel: spotBadge,
};

const unpenjiRopewayJa: PlaceTranslation = {
  name: "雲辺寺ロープウェイ（雲辺寺山頂公園）",
  location: "観音寺市",
  description:
    "ロープウェイで山頂へ上り、天空のブランコや山頂公園を満喫。年中無休で、山麓駅に2026年ヤドンスタンプラリーの丸スタンプを設置（往復ロープウェイ大人¥2,200）。",
  badgeLabel: spotBadge,
};

const zentsujiTempleJa: PlaceTranslation = {
  name: "総本山善通寺",
  location: "善通寺境内",
  ticketLabel: "宝物館・戒壇めぐり拝観料",
  description: "南大門から境内へ入り、金堂と五重塔を歩いて見学します。",
  badgeLabel: spotBadge,
};

const marugameCastleJa: PlaceTranslation = {
  name: "丸亀城",
  location: "丸亀城天守周辺",
  ticketLabel: "天守公式観覧料",
  description:
    "石垣と現存天守が見どころ。登城前に本丸工事に伴う通行案内をご確認ください。",
  badgeLabel: spotBadge,
};

const marugamePlazaHotelJa: PlaceTranslation = {
  name: "丸亀プラザホテル（ヤドンのお宿）",
  location: "丸亀市",
  description:
    "丸亀城から徒歩約10分。「ヤドンのお宿」コラボルームがあり、ロビーでは宿泊者向けに2026年スタンプラリーの四角スタンプを設置。",
  badgeLabel: spotBadge,
};

const iinoYamaJa: PlaceTranslation = {
  name: "飯野山（讃岐富士）",
  location: "香川・丸亀市／坂出市",
  description:
    "マーカーは山頂位置。円錐形の山容から「讃岐富士」と呼ばれ、登山口は公式マップで確認できます。",
  badgeLabel: spotBadge,
};

const kotohiraguJa: PlaceTranslation = {
  name: "金刀比羅宮",
  location: "御本宮",
  ticketLabel: "宝物館・共通券料金",
  description: "琴平の参道から785段の石段を上って御本宮へ参拝します。",
  badgeLabel: spotBadge,
};

const mannoNationalParkJa: PlaceTranslation = {
  name: "国営讃岐まんのう公園",
  location: "まんのう町",
  description:
    "16:30ごろ点灯。大人のシャトルバス運賃は片道500円、入園料は450円で、往復と入園で計1,450円。渋滞により到着が遅れる場合があります。12/29–1/1は休園。中央案内所にヤドンスタンプラリーの丸スタンプがあります。夜間の押印可否は入園時にご確認ください。",
  badgeLabel: spotBadge,
};

const kotosankakuJa: PlaceTranslation = {
  name: "ことひら温泉 琴参閣（ヤドンのお宿）",
  location: "琴平町",
  description:
    "金刀比羅宮参道から徒歩約5分の温泉旅館。和洋室の「ヤドンのお宿」があり、ロビーでは宿泊者向けに2026年スタンプラリーの四角スタンプを設置。",
  badgeLabel: spotBadge,
};

const shikokuAquariumJa: PlaceTranslation = {
  name: "四国水族館",
  location: "宇多津臨海公園・JR宇多津駅北口から徒歩約12分",
  ticketLabel: "公式チケット・購入方法",
  description: "公式営業時間 09:00–18:00（最終入館17:30）、大人¥2,600。",
  badgeLabel: "水",
};

const setoOhashiParkJa: PlaceTranslation = {
  name: "瀬戸大橋記念公園",
  location: "坂出市",
  description:
    "瀬戸大橋のたもとに広がる総合公園。館内では橋の資料展示や海景を楽しめます（月曜休館）。",
  badgeLabel: spotBadge,
};

const washuzanLookoutJa: PlaceTranslation = {
  name: "鷲羽山展望台",
  location: "岡山・倉敷市（瀬戸大橋岡山側）",
  description: "瀬戸大橋の岡山側に位置し、瀬戸内海の多島美を一望できます。",
  badgeLabel: spotBadge,
};

const kotohiraAirportBusStopJa: PlaceTranslation = {
  name: "JR琴平駅・空港バスのりば",
  location: "JR琴平駅前・琴空バス",
  description:
    "D5–D9の宿泊拠点。1/1は09:45発の琴空バスに乗車し、10:36に高松空港へ到着。",
  badgeLabel: stationBadge,
};

const busTimetable = "https://www.city.mitoyo.lg.jp/kurashi/kotsu/11697.html";
const awashimaFerry = "https://www.city.mitoyo.lg.jp/bunka/jikoku/5332.html";
const airlineVouchers =
  "https://media.starlux-airlines.com/takamatsu/index.html";
const kotohiraAirportTimetable = "https://kinkuubus.com/R5-12/";
const helloCyclingKagawa = "https://www.hellocycling.jp/station/kagawa/";
const tonoshoFerry = "https://www.shikokuferry.com/route2";

export const dataJa: DataTranslationBundle = {
  lids: {
    takamatsu: { n: "高松市", loc: "南新町商店街" },
    sanuki: { n: "さぬき市", loc: "JR志度駅南口" },
    higashi: { n: "東かがわ市", loc: "ひとの駅さんぼんまつ" },
    miki: { n: "三木町", loc: "三木町役場" },
    ayagawaNew: { n: "綾川町・ヤドン公園", loc: "ヤドン公園" },
    ayagawa: { n: "綾川町・道の駅", loc: "道の駅滝宮" },
    manno: { n: "まんのう町", loc: "かりんの丘公園" },
    kotohira: { n: "琴平町", loc: "金刀比羅宮参道そば" },
    zentsuji: { n: "善通寺市", loc: "南大門前にぎわい広場" },
    tadotsu: { n: "多度津町", loc: "JR多度津駅そば" },
    sakaide: { n: "坂出市", loc: "JR坂出駅南口" },
    utazu: { n: "宇多津町", loc: "宇多津臨海公園" },
    marugame: { n: "丸亀市", loc: "JR丸亀駅バスターミナルそば" },
    mitoyo: { n: "三豊市・粟島", loc: "粟島海洋記念館入口" },
    kanonji: { n: "観音寺市", loc: "大正橋プラザ／JR駅そば" },
    tonosho: { n: "土庄町", loc: "迷路のまち" },
    shodoshima: { n: "小豆島町", loc: "小豆島ふるさと村" },
    naoshima: { n: "直島町", loc: "直島パヴィリオンそば" },
  },

  pokemonCenter: pokemonCenterJa,

  slowpokePost: slowpokePostJa,

  savedAttractions: [],

  days: [
    // D01
    {
      t: "高松到着",
      bike: "任意利用。栗林公園・高松駅地下・玉藻公園西・丸亀町・瓦町にステーションあり。本日の商店街ルートだけなら徒歩またはことでんで十分です。",
      night: "ホテルサンシャイン高松・1枚",
      h: "まずは栗林公園を散策し、ヤドン関連スポットと公式グッズを回収",
      sub: `日本時間 ${bookedTrip.arrivalTime} に高松空港へ到着。午後は空港バスで栗林公園周辺へ移動して荷物を預け、日没前にスターラックス特典チケットで栗林公園を散策。夕方は市街地でヤドンポスト、ポケモンセンターカガワ、南新町のポケふたを巡ります。`,
      transit: [
        "13:20–13:45｜高松空港2番のりば → ことでんリムジンバス「栗林公園前」（スターラックス特典）→ 徒歩約10–12分で荷物預け",
        "14:15–16:00｜徒歩約12分で栗林公園を散策（スターラックス特典・17:00閉園）",
        "16:00–18:00｜ことでん琴平線（栗林公園→瓦町、約5分）→ 徒歩でヤドンポスト・ポケモンセンター（20:00まで）・南新町ポケふたを巡回",
        "18:15–20:30｜JR高松駅9番のりば発バス（約20分）でイオンモール高松（21:00まで）往復 → ことでん／JRでホテルへ",
      ],
      stops: [
        {
          title: "台中国際空港でスターラックス特典チケット受取",
          m: "JX300出発3時間前にスターラックス航空チェックインカウンターでパスポートと航空券を提示し、スマホでQRコード読取またはNFCタッチ後、ログインしてアンケート回答。日本到着後にスマホ画面のチケットを提示して利用します。",
          linkLabels: ["スターラックス台中—高松 特典キャンペーン詳細"],
        },
        {
          title: "高松空港 → 栗林公園周辺",
          place: takamatsuAirportArrivalJa,
          m: "12/23は空港2番のりばからことでんリムジンバス（13:20発など）に乗車。市街地方面へ向かい「栗林公園前」（所要約25分）、瓦町（13:55）、JR高松駅（14:10）に停車します。往路はスターラックス特典の空港バス券を利用可能。入国や荷物受取に時間がかかった場合は次の便に乗車します。",
          linkLabels: ["ことでんバス｜高松駅方面 時刻表"],
        },
        {
          title: "ホテルサンシャイン高松（荷物預け）",
          place: hotelSunshineTakamatsuJa,
          m: "到着後にまず荷物を預けます（JR栗林駅から徒歩約1分、栗林公園まで徒歩約12分）。",
          linkLabels: ["ホテル公式サイト", "経路案内"],
        },
        {
          title: ritsurinGardenJa.name,
          place: ritsurinGardenJa,
          m: "D1は時間に余裕があるため、空港バス下車後に荷物を預けたら14:15–16:00の日没前にスターラックス特典チケットで入園散策（12月は07:00–17:00）。入国が遅れた場合は翌D2の朝07:30に回すこともできます。",
          linkLabels: ["栗林公園の入園案内", "経路案内"],
        },
        {
          title: ritsurinanJa.name,
          place: ritsurinanJa,
          m: ritsurinanJa.description,
          linkLabels: ["栗林庵 公式サイト", "経路案内"],
        },
        {
          title: "玉藻公園（高松城跡）",
          place: tamamoParkJa,
          m: "12月は17:00閉園のため、栗林公園のあと夕方になっていればスキップしてヤドンポストとポケモンセンターへ向かいます。",
          linkLabels: ["経路案内"],
        },
        {
          title: slowpokePostJa.name,
          place: slowpokePostJa,
          m: `玉藻公園から丸亀町商店街へ向かう途中、${slowpokePostJa.location}に立ち寄り。${slowpokePostJa.description}`,
          linkLabels: ["香川県観光協会 案内ページ", "経路案内"],
        },
        {
          title: pokemonCenterJa.name,
          place: {
            name: pokemonCenterJa.name,
            address: pokemonCenterJa.address,
            location: pokemonCenterJa.location,
            description: pokemonCenterJa.description,
            badgeLabel: pokemonCenterJa.badgeLabel,
          },
          m: `${pokemonCenterJa.address}。公式営業時間は毎日10:00–20:00。`,
          linkLabels: ["公式店舗ページ", "経路案内"],
        },
        {
          m: "ポケふたは南新町商店街にあり、瓦町駅のすぐ近くです。",
        },
        {
          title: montbellTakamatsuJa.name,
          place: montbellTakamatsuJa,
          m: "市街地散策後、バスでイオンモール高松（21:00まで営業）へ移動。モンベル高松店（1F・アウトレット併設＆免税対応）とWorkman Colorsをまとめてチェックし、小豆島サイクリング前に防寒・防風装備を揃えます。",
          linkLabels: [
            "モンベル高松店 公式ページ",
            "ワークマン香川県店舗検索",
            "経路案内",
          ],
        },
        {
          title: "高松市街の讃岐うどん",
          m: "昼間は松下製麺所やうどんバカ一代、夜遅めなら鶴丸やしんぺいうどんが候補（当日の営業状況を要確認）。夜にクリスマスマーケットへ寄る場合、高松港会場は21:00まで開催。",
        },
        {
          title: kagawaChristmasMarketJa.name,
          place: kagawaChristmasMarketJa,
          m: kagawaChristmasMarketJa.description,
          linkLabels: ["かがわクリスマスマーケット公式サイト", "経路案内"],
        },
        {
          title: yashimaSummitJa.name,
          place: yashimaSummitJa,
          m: yashimaSummitJa.description,
          linkLabels: ["やしまーる公式サイト", "経路案内"],
        },
        {
          title: "ホテルサンシャイン高松（チェックイン）",
          place: hotelSunshineTakamatsuJa,
          m: "ホテルサンシャイン高松へ戻ってチェックイン・休憩。",
          linkLabels: ["ホテル公式サイト", "経路案内"],
        },
      ],
      tip: "12/23–25はホテルサンシャイン高松に連泊（JR栗林駅から徒歩約1分）。栗林公園まで徒歩約12分で、JR高徳線・ことでんの両方にアクセス良好です。",
      field:
        "旅行記メモ：高松市街のうどん名店は朝早く開いて昼過ぎに閉まる店が多く、夜営業の店は少なめ。うどん巡りを夜だけに固めないよう注意。",
    },

    // D02
    {
      t: "東讃鉄道＋仏生山温泉",
      bike: "鉄道移動がメイン。三本松駅そばにシェアサイクルがありますが、ポケふたは徒歩圏内。志度・三木・仏生山温泉も徒歩と電車で問題ありません。",
      night: "ホテルサンシャイン高松・3枚",
      h: "JRで東讃のポケふたを巡り、小豆島へ渡る前に温泉でひと休み",
      sub: "午前はJRで三本松と志度を巡り、午後はことでんで三木町へ。夕方はことでん琴平線で仏生山温泉へ立ち寄り、栗林公園周辺のホテルへ戻ります。",
      transit: [
        "08:30–09:30｜徒歩1分でJR栗林駅へ → JR高徳線でJR三本松（普通約55分／特急約35分）",
        "10:30–11:00｜JR三本松 → JR志度（約25分）→ 徒歩10分で志度寺へ",
        "12:30–13:40｜ことでん志度 → 瓦町（約30分）→ ことでん長尾線で学園通り（約25分）→ 徒歩10分で三木町役場（ことでん1日フリーきっぷ¥1,400が便利）",
        "14:30–18:30｜学園通り → 瓦町 → ことでん琴平線で三条駅（徒歩10分）へ、ゆめタウン高松（エディオン＋ユニクロ）で買い物",
        "18:30–21:20｜三条駅 → 仏生山駅（約5分）徒歩10分で仏生山温泉 → ことでんで栗林公園駅へ戻り帰宿",
      ],
      stops: [
        {
          title: "ホテルサンシャイン高松（出発）",
          place: hotelSunshineTakamatsuJa,
          m: "ホテルサンシャイン高松を出発し、徒歩約1分のJR栗林駅からJR高徳線で東讃方面へ。",
          linkLabels: ["ホテル公式サイト", "経路案内"],
        },
        { m: "JR三本松駅から徒歩でアクセス。" },
        { m: "JR志度駅の南口を出てすぐの場所にあります。" },
        {
          title: "志度寺",
          place: shidojiJa,
          m: "JR志度駅から徒歩約10分。五重塔と仁王門を見学したあと、ことでん志度駅から瓦町へ戻ります。",
          linkLabels: ["志度寺アクセス案内", "経路案内"],
        },
        {
          title: "志度 → 瓦町 → 学園通り",
          m: "ことでん志度線で瓦町へ戻り、長尾線へ乗換。乗換時間に余裕を持たせて移動します。",
        },
        { m: "学園通り駅から三木町役場まで徒歩移動。" },
        {
          title: edionYoumeTownJa.name,
          place: edionYoumeTownJa,
          m: "三木町を回収して瓦町へ戻ったあと、ことでん琴平線で三条駅（徒歩約10分）へ。エディオン免税家電（南館1F）と中四国最大級のユニクロ（東館3F・どちらも免税対応・21:00まで営業）をまとめて見て回り、そのまま南へ1駅の仏生山駅で温泉へ向かいます。",
          linkLabels: [
            "エディオンゆめタウン高松店 公式ページ",
            "ユニクロゆめタウン高松店 検索",
            "経路案内",
          ],
        },
        {
          title: busshozanOnsenJa.name,
          place: busshozanOnsenJa,
          m: "三木町から瓦町経由でことでん琴平線に乗り、仏生山駅（徒歩約10分）の温泉でリラックス。翌日の直島・小豆島に備えます。12/24（木）は平日営業で24:00まで（最終受付23:00）。入浴後はことでんでホテルへ戻ります。",
          linkLabels: ["仏生山温泉 公式サイト", "経路案内"],
        },
        {
          title: sansyuIdutsuJa.name,
          place: sansyuIdutsuJa,
          m: sansyuIdutsuJa.description,
          linkLabels: ["讃州井筒屋敷 公式サイト", "経路案内"],
        },
        {
          title: tsudaMatsubaraJa.name,
          place: tsudaMatsubaraJa,
          m: tsudaMatsubaraJa.description,
          linkLabels: ["道の駅 津田の松原 公式ページ", "経路案内"],
        },
        {
          title: theatronJa.name,
          place: theatronJa,
          m: theatronJa.description,
          linkLabels: ["さぬき市観光協会", "経路案内"],
        },
        {
          title: "ホテルサンシャイン高松（連泊）",
          place: hotelSunshineTakamatsuJa,
          m: "ホテルサンシャイン高松へ戻って休憩。",
          linkLabels: ["ホテル公式サイト", "経路案内"],
        },
      ],
      tip: "仏生山温泉は毎週火曜定休ですが、12/24（木）は通常営業。瓦町からことでん琴平線に乗ると栗林公園駅を経由して仏生山駅へ行くため、一度ホテルに荷物を置いてから温泉へ向かうのもスムーズです。",
    },

    // D03
    {
      t: "直島＋小豆島へ移動",
      bike: "午前の直島は町営バスと無料シャトルバスを利用。小豆島は現地でHELLO CYCLINGを借りるため、この日は高松でのレンタサイクルや自転車の持ち込みは不要です。",
      night: "ベイリゾートホテル小豆島・1枚",
      h: "午前は直島を巡り、午後は高松港からフェリーでベイリゾートホテル小豆島へ",
      sub: "高松港〜宮浦港をフェリーで往復（大人片道¥680／往復¥1,360）して直島のポケふたと地中美術館を訪問。高松へ戻ったあと16:10発のフェリーで土庄港へ渡り、ホテルの予約制無料送迎バスまたはオリーブバスでチェックインします。",
      transit: [
        "07:20–07:50｜チェックアウト → JR栗林駅から1駅でJR高松駅（約5分）→ 徒歩5分で高松港へ移動し荷物を預ける（または琴平へ宅配便発送）",
        "08:12–09:02｜高松港 → 宮浦港（四国汽船フェリー50分・往復¥1,360 現金）",
        "09:40–13:30｜直島町営バス（¥100 現金・約15分）↔ つつじ荘 → 無料シャトルバスで地中美術館往復",
        "14:20–15:20｜宮浦港 → 高松港（フェリー60分）→ 預けた荷物を受取",
        "16:10–17:10｜高松港 → 土庄港（四国フェリー60分・スターラックス特典チケット／予備便17:20）",
        "17:20–18:00｜土庄港からホテル予約制無料送迎バス（12/24 18:00までに要予約）またはオリーブバスで「ベイリゾートホテル前」へ",
      ],
      stops: [
        {
          title: "ホテルサンシャイン高松（チェックアウト・出発）",
          place: hotelSunshineTakamatsuJa,
          m: "朝チェックアウトし、ことでんまたはJRで高松港・JR高松駅へ向かい荷物を預けます。",
          linkLabels: ["ホテル公式サイト", "経路案内"],
        },
        {
          title: "高松港（荷物預け・08:12発 直島行き）",
          place: takamatsuPortJa,
          m: "大きな荷物は高松港ターミナルまたはJR高松駅のコインロッカーへ。08:12発の四国汽船フェリー（09:02宮浦港着・大人片道¥680／往復¥1,360、先着順のため早めの乗船を推奨）に乗船。高速船は片道¥1,590かつ本数が少ないため往復ともフェリーを利用します。",
          linkLabels: ["四国汽船｜高松—宮浦 時刻表・運賃"],
        },
        {
          title: miyanouraPortJa.name,
          place: miyanouraPortJa,
          m: "09:02に宮浦港到着。帰りは14:20発のフェリー（15:20高松港着／他便は11:30・17:00）を利用します。",
          linkLabels: ["四国汽船｜高松—宮浦 時刻表・運賃"],
        },
        {
          title: naoshimaPavilionJa.name,
          place: naoshimaPavilionJa,
          m: naoshimaPavilionJa.description,
        },
        { m: "直島パヴィリオンのすぐそばでポケふたを回収。" },
        {
          title: "地中美術館",
          place: chichuMuseumJa,
          m: "08:12発のフェリーなら10:00–11:30頃の入館枠を予約しておくと、14:20発の高松行きフェリーに余裕を持って間に合います。町営バスでつつじ荘まで行き、無料シャトルバスに乗換。",
          linkLabels: ["直島アクセス・島内交通"],
        },
        {
          title: "高松港（15:20帰港・荷物受取・16:10発 土庄行き）",
          place: takamatsuPortJa,
          m: "14:20宮浦港発 → 15:20高松港着。預けた荷物を引き取って小豆島フェリーのりばへ移動し、16:10発のフェリーで土庄港へ（17:10着・スターラックス特典チケット利用。平日15:10発は危険物積載便のため乗船不可、予備便は17:20）。",
          linkLabels: ["小豆島フェリー 時刻表・運賃"],
        },
        {
          title: `${tonoshoPortJa.name}（17:10到着）`,
          place: tonoshoPortJa,
          m: "17:10に土庄港到着。事前予約したホテルの無料送迎バス（12/24 18:00までに要予約）または小豆島オリーブバス（坂手線／南廻り福田線）で「ベイリゾートホテル前」へ向かいます。",
          linkLabels: ["公式フェリー時刻表・運賃"],
        },
        {
          title: "ベイリゾートホテル小豆島（チェックイン）",
          place: bayResortShodoshimaJa,
          m: "12/25–12/27はベイリゾートホテル小豆島に2連泊。翌日は大きな荷物を置いたまま身軽に島一周サイクリングへ出発できます。",
          linkLabels: ["ホテル公式サイト・送迎案内", "経路案内"],
        },
      ],
      tip: "平日の高松15:10発・土庄行きは危険物指定便のため旅客は乗船不可。16:10発が最もスムーズな接続です（予備便17:20）。高松でレンタサイクルを借りずに済むため乗り継ぎも快適です。",
    },

    // D04
    {
      t: "小豆島一周① 東岸・北岸",
      bike: "ホテル周辺ステーションからHELLO CYCLINGを借りて反時計回りに身軽に出発（大荷物なし・12時間上限¥2,000）。福田港・大部港・大坂城残石・土庄港にもステーションがありバッテリー交換可能。土庄港で返却後、ホテル無料送迎バスまたは路線バスで帰宿します。",
      night: "ベイリゾートホテル小豆島",
      h: "古江／坂手 → 福田港 → 大坂城残石 → 土庄港（送迎バスで帰宿）",
      sub: `ベイリゾートホテル小豆島に2連泊するため、この日は荷物をホテルに置いたまま坂手／古江から反時計回りに東岸・北岸を走って土庄港へ（KG-2本線 約${shodoshimaNorthAndEastKm}km・最高標高約${shodoshimaNorthAndEastMaxElevation}m）。返却後は送迎バスまたはオリーブバスで楽にホテルへ戻れます。`,
      transit: [
        "08:30–15:45｜大荷物はホテルに預け、坂手／苗羽でHELLO CYCLINGを借りて東岸・北岸を反時計回りに走行：福田港 → 大部 → 大坂城残石 → 土庄港返却（12時間上限¥2,000）",
        "16:00–16:40｜土庄港からホテル予約制無料送迎バスまたは小豆島オリーブバス（約35分）で帰宿",
      ],
      stops: [
        {
          title: "ベイリゾートホテル小豆島（身軽に出発）",
          place: bayResortShodoshimaJa,
          m: "大荷物はホテルに置いたまま、08:30頃に坂手港・苗羽周辺のステーションで満充電のHELLO CYCLING電動アシスト自転車をレンタル（12時間上限約¥2,000）。東岸を反時計回りに福田港方面へ出発します。",
          linkLabels: [
            "HELLO CYCLING 香川ステーション一覧",
            "公式サイクリングルート",
            "KG-2 GPXデータをダウンロード",
          ],
        },
        {
          title: "福田海岸・福田港",
          place: fukudaPortJa,
          attraction: "福田海岸・福田港",
          m: "東岸沿いを走って北東岸の福田港へ到着。海を眺めて休憩とランチ補給。福田港・大部港のどちらにもHELLO CYCLINGのステーションがあるため、電池残量に応じて乗り換え可能です。",
          linkLabels: [
            "経路案内",
            "公式サイクリングルート",
            "KG-2 GPXデータをダウンロード",
          ],
        },
        {
          title: "大坂城残石記念公園",
          place: osakaCastleStoneParkJa,
          m: "大部を経て北岸沿いに公園へ。大坂城築城時の採石遺跡を見学しつつ休憩・給水。園内にもHELLO CYCLINGステーションがあります。",
          linkLabels: ["経路案内"],
        },
        {
          title: `${tonoshoPortJa.name}（返却・送迎バスで帰宿）`,
          place: tonoshoPortJa,
          m: "15:30–16:00を目安に土庄港のステーションへ到着しHELLO CYCLINGを返却（アプリで返却完了を確認）。その後、予約済みのホテル無料送迎バスまたは小豆島オリーブバス（約35分）でベイリゾートホテル小豆島へ戻ります。",
          linkLabels: [
            "ホテル公式サイト・送迎案内",
            "HELLO CYCLING 香川ステーション一覧",
          ],
        },
        {
          title: kankakeiJa.name,
          place: kankakeiJa,
          m: kankakeiJa.description,
          linkLabels: ["寒霞渓ロープウェイ公式サイト", "経路案内"],
        },
        {
          title: "ベイリゾートホテル小豆島（連泊）",
          place: bayResortShodoshimaJa,
          m: "ベイリゾートホテル小豆島へ戻り、温泉と夕食を楽しみます。",
          linkLabels: ["ホテル公式サイト・送迎案内", "経路案内"],
        },
      ],
      tip: "ホテルから反時計回りに出発することで朝の土庄港への移動を省け、大荷物を持たずに54.7kmを走れます。前日までに午後の土庄港発・ホテル無料送迎バスを予約しておきましょう。",
    },

    // D05
    {
      t: "小豆島一周② 南岸・西岸 → 琴平",
      bike: "坂手／苗羽周辺のステーションで満充電のHELLO CYCLINGを再度レンタル（12時間上限約¥2,000）。昼頃に土庄港で返却してフェリーに乗船します。",
      night: "コトリ コワーキング＆ホステル琴平・2枚",
      h: "島一周とランチを終えて離島し、午後はJR琴平駅周辺の宿へ移動",
      sub: `KG-2本線 約${shodoshimaSouthAndWestKm}km・最高標高約${shodoshimaSouthAndWestMaxElevation}m。南岸・西岸を走って土庄港で返却＆ランチ後、午後のフェリーで高松へ戻り、JRで琴平へ向かいます。`,
      transit: [
        "08:45–13:30｜チェックアウト（大荷物は事前に琴平へ宅配発送するか朝便で土庄港預け推奨）→ HELLO CYCLINGで南岸・西岸を走り土庄港返却＋ランチ",
        "13:55–14:55（または14:45–15:45）｜土庄港 → 高松港（四国フェリー60分・スターラックス特典チケット／予備便15:45→16:45）",
        "15:15–16:30｜高松港から徒歩5分でJR高松駅 → JR土讃線でJR琴平駅直通（約55–65分・¥970）→ 徒歩6分でチェックイン",
      ],
      stops: [
        {
          title: "ベイリゾートホテル小豆島（チェックアウト・出発）",
          place: bayResortShodoshimaJa,
          m: "朝チェックアウトし、坂手／苗羽のステーションで満充電のHELLO CYCLINGを借りて南岸・西岸ルートへ出発。",
          linkLabels: ["ホテル公式サイト・送迎案内", "経路案内"],
        },
        {
          title: "醤の郷・マルキン醤油記念館",
          place: marukinMuseumJa,
          m: "坂手／苗羽から満充電のHELLO CYCLINGで湾岸沿いに草壁方面へ進み、醤油蔵の旧倉庫群を見学。記念館は09:00開館（12/29から年末年始休館のため12/27は通常開館）。",
        },
        {
          title: "道の駅 小豆島オリーブ公園",
          place: oliveParkJa,
          m: "坂を上って風車広場で写真撮影。30分ほど滞在したあと、ふるさと村方面へ進みます。",
          linkLabels: ["経路案内"],
        },
        {
          m: "道の駅小豆島ふるさと村に駐輪して1枚目のポケふたを回収。",
        },
        {
          m: "土庄本町で2枚目を回収。自転車を停めて迷路のまちを散策します。",
        },
        {
          title: "迷路のまち・土渕海峡＆土庄ランチ",
          place: dofuchiStraitJa,
          m: "ポケふた回収後、古い町並みと土渕海峡を軽く散策。土庄本町または土庄港周辺で昼食をとり、土庄港ステーションでHELLO CYCLINGを返却します。",
          linkLabels: ["土庄町観光ガイド"],
        },
        {
          title: angelRoadJa.name,
          place: angelRoadJa,
          m: angelRoadJa.description,
          linkLabels: ["土庄町公式案内", "経路案内"],
        },
        {
          title: `${tonoshoPortJa.name}（13:55または14:45発 高松行き）`,
          place: tonoshoPortJa,
          m: "昼食後、13:55発（14:55高松着）または14:45発（15:45高松着）のフェリーで高松港へ（大人片道通常¥700・本旅程はスターラックス特典チケットの復路を利用。予備便15:45→16:45）。",
          linkLabels: [
            "公式フェリー時刻表・運賃",
            "公式サイクリングルート",
            "KG-2 GPXデータをダウンロード",
          ],
        },
        {
          title: `${takamatsuPortJa.name}（JRで琴平へ乗換）`,
          place: takamatsuPortJa,
          m: "高松港到着後、徒歩約5分でJR高松駅へ。JR土讃線（快速サンポート／普通 約55–65分・¥970）でJR琴平駅へ直通移動します。",
          linkLabels: ["JR四国 時刻表"],
        },
        {
          title: "コトリ コワーキング＆ホステル琴平（チェックイン）",
          place: kotoriKotohiraJa,
          m: "JR琴平駅から徒歩約6分でチェックイン。12/27–1/1の5連泊拠点です。",
          linkLabels: ["宿の公式サイト", "経路案内", "12/27 琴参バス時刻表"],
        },
      ],
      tip: "昼食後の帰港は時間に余裕があり、レンタサイクル店の閉店時間を気にする必要がありません。早めに琴平へ着いて休みたい場合は13:55便に乗れば16:30前に琴平入りできます。 前日にイルミネーションを見に行く場合は、チェックイン後にJR琴平駅17:35発または18:10発、帰りは公園20:00発（JR琴平駅20:27着）のシャトルバスを利用できます。",
    },

    // D06
    {
      t: "粟島＋観音寺＋まんのう公園イルミネーション",
      bike: "船・バス・JRでの移動。粟島海洋記念館も観音寺のポケふたも港・駅から徒歩でアクセスできます。",
      night: "コトリ コワーキング＆ホステル琴平・2枚",
      h: "昼は粟島と観音寺、夕方はまんのう公園へ",
      sub: "琴平からJR・コミュニティバス・フェリーを乗り継いで粟島へ。本土に戻ったら観音寺に立ち寄り、夕方にJR琴平駅からシャトルバスでまんのう公園へ向かいます。",
      transit: [
        "08:00–08:45｜JR琴平 → JR多度津（土讃線15分）→ JR予讃線乗換でJR詫間（15分）",
        "09:00–09:20｜JR詫間 → 三豊市コミュニティバス（詫間線・約15–20分・現金）→ 須田港",
        "09:30–11:30｜須田港 ↔ 粟島汽船フェリー（片道15分・現金）→ 徒歩5分でポケふた＆粟島海洋記念館",
        "11:45–12:30｜須田港からコミュニティバス（またはタクシー10分）でJR詫間 → JR予讃線でJR観音寺（12分）",
        "15:00–15:50｜JR観音寺 → JR多度津 → JR琴平（約45–50分）",
        "16:40–17:07｜JR琴平駅 → 国営讃岐まんのう公園（次の便は17:15 → 17:42）",
        "17:10–18:45｜まんのう公園のイルミネーションを見学",
        "18:55–19:22｜まんのう公園 → JR琴平駅（遅めの便は19:40 → 20:07）",
      ],
      stops: [
        {
          title: "コトリ コワーキング＆ホステル琴平（出発）",
          place: kotoriKotohiraJa,
          m: "コトリ コワーキング＆ホステル琴平を出発して駅へ向かいます。",
          linkLabels: ["宿の公式サイト", "経路案内"],
        },
        {
          title: "JR琴平 → JR詫間 → 須田港",
          place: sudaPortJa,
          m: "12/28（月）はまだ平日ダイヤのため、12/30–31の年末減便を回避できます。JR琴平から多度津経由でJR詫間へ行き、コミュニティバスで須田港へ。往復の船とバスの接続を事前に確認しておきます。",
          linkLabels: ["三豊市コミュニティバス", "粟島汽船"],
        },
        {
          attraction: "粟島海洋記念館",
          m: "粟島港から徒歩約5分で粟島海洋記念館へ。ポケふた回収後、旧海員学校の木造校舎外観を見学して港へ戻ります。",
        },
        {
          title: "須田港 → JR詫間 → JR観音寺",
          m: "帰りのバス接続が合わない場合は、須田港から詫間駅までタクシーを予約して移動できます。",
        },
        { m: "大正橋プラザ前。JR観音寺駅から徒歩約1分です。" },
        {
          title: "琴弾公園／銭形砂絵",
          place: zenigataLookoutJa,
          m: "帰りの乗り継ぎに余裕があれば、観音寺駅からタクシーで展望台へ。見学後はJRで多度津経由にて琴平へ戻ります。",
        },
        {
          title: chichibugahamaJa.name,
          place: chichibugahamaJa,
          m: chichibugahamaJa.description,
          linkLabels: ["父母ヶ浜 公式案内", "経路案内"],
        },
        {
          title: takayaShrineJa.name,
          place: takayaShrineJa,
          m: takayaShrineJa.description,
          linkLabels: ["観音寺市公式案内", "経路案内"],
        },
        {
          title: unpenjiRopewayJa.name,
          place: unpenjiRopewayJa,
          m: unpenjiRopewayJa.description,
          linkLabels: ["雲辺寺ロープウェイ公式サイト", "経路案内"],
        },
        {
          title: "国営讃岐まんのう公園｜ウィンターファンタジー",
          place: mannoNationalParkJa,
          m: mannoNationalParkJa.description,
          linkLabels: [
            "まんのう公園イルミネーション公式案内",
            "12/28 琴参バス時刻表",
            "経路案内",
          ],
        },
        {
          title: "コトリ コワーキング＆ホステル琴平（連泊）",
          place: kotoriKotohiraJa,
          m: "イルミネーションの後はシャトルバスでJR琴平駅へ戻り、宿まで歩きます。",
          linkLabels: ["宿の公式サイト", "経路案内"],
        },
      ],
      tip: "JR琴平駅16:40発のシャトルバスが目安。昼の行程が遅れたら任意の立ち寄り先を省くか、17:15発を利用します。粟島便が欠航の場合は12/29への振り替えを検討できます。",
      field:
        "旅行記メモ：高屋神社（天空の鳥居）のシャトルバスは定員制で繁忙日は早々に満席になりやすく、工事や季節運休もあるため必須スポットには入れていません。父母ヶ浜も干潮時刻と帰りの足の手配が必要なため任意候補としています。",
    },

    // D07
    {
      t: "善通寺＋多度津＋丸亀",
      bike: "JR線沿いに南から北へ移動。各駅からはすべて徒歩で回れます。",
      night: "コトリ コワーキング＆ホステル琴平・3枚",
      h: "善通寺の名店うどん・多度津・丸亀城をのんびり巡る",
      sub: "JR琴平から1駅の善通寺で総本山と名店うどんを楽しみ、午後は多度津と丸亀を巡って琴平へ戻ります。",
      transit: [
        "09:00–09:06｜JR琴平 → JR善通寺（JR土讃線6分）→ 徒歩18分で南大門＆総本山善通寺",
        "11:00–12:30｜徒歩20分（またはタクシー5分）で長田 in 香の香を往復（任意・火曜営業）",
        "12:45–13:15｜JR善通寺 → JR多度津（7分）→ JR丸亀（5分・丸亀城は徒歩12–15分）",
        "15:30–16:00｜JR丸亀 → JR琴平（JR予讃・土讃線 約25–30分）",
      ],
      stops: [
        {
          title: "コトリ コワーキング＆ホステル琴平（出発）",
          place: kotoriKotohiraJa,
          m: "コトリ コワーキング＆ホステル琴平を出発して駅へ向かいます。",
          linkLabels: ["宿の公式サイト", "経路案内"],
        },
        {
          title: "JR琴平 → JR善通寺",
          m: "JR琴平から乗車約6分でJR善通寺に到着。ポケふたは駅から徒歩約18分（従来の市民バスは2024年3月末で廃止済み）。",
        },
        { m: "南大門前にぎわい広場でポケふたを回収。" },
        {
          title: "総本山善通寺",
          place: zentsujiTempleJa,
          m: "ポケふたそばの南大門から境内へ入り、金堂と五重塔を散策。参拝後は徒歩または短距離タクシーでうどん店またはJR駅へ向かいます。",
          linkLabels: ["香川県観光案内"],
        },
        {
          title: "釜あげうどん 長田 in 香の香",
          m: "営業時間09:00–15:00（水・木定休）。12/30から年末休業と告知済みのため、12/29（火）ならちょうど営業日。正午前の到着がおすすめです。",
          linkLabels: ["長田 in 香の香｜年末営業のお知らせ"],
        },
        {
          m: "JR多度津駅そばでポケふたを回収。乗換の合間に駅北側に展示された蒸気機関車も見られます。",
        },
        { m: "JR丸亀駅のバスターミナルそばにあります。" },
        {
          title: "丸亀城",
          place: marugameCastleJa,
          m: "丸亀駅から徒歩で石垣と天守を見学。2026年12月から本丸で舗装工事があるため、登城当日に通行案内を確認してください。見学後はJRで琴平へ戻ります。",
          linkLabels: ["丸亀市 工事案内", "経路案内"],
        },
        {
          title: marugamePlazaHotelJa.name,
          place: marugamePlazaHotelJa,
          m: marugamePlazaHotelJa.description,
          linkLabels: ["丸亀プラザホテル公式サイト", "経路案内"],
        },
        {
          title: iinoYamaJa.name,
          place: iinoYamaJa,
          m: iinoYamaJa.description,
          linkLabels: ["丸亀市公式登山マップ", "経路案内"],
        },
        {
          title: "コトリ コワーキング＆ホステル琴平（連泊）",
          place: kotoriKotohiraJa,
          m: "JRでコトリ コワーキング＆ホステル琴平へ戻り休憩。",
          linkLabels: ["宿の公式サイト", "経路案内"],
        },
      ],
      tip: "善通寺・多度津・丸亀はいずれも同一鉄道路線上にあり琴平からも近いため、ゆとりあるペースで回れます。",
    },

    // D08
    {
      t: "まんのう＋綾川＋金刀比羅宮（日中）",
      bike: "まんのうは予約タクシー、綾川はことでん＋徒歩、午後は琴平へ戻って徒歩で金刀比羅宮へ。",
      night: "コトリ コワーキング＆ホステル琴平・4枚",
      h: "午前はまんのうと綾川、午後は明るい時間帯に金刀比羅宮を参拝",
      sub: "琴平からまんのうを往復したあと、ことでん琴平線で綾川へ移動し2枚のポケふたを回収。午後は琴平でポケふたを回収し、日中のうちに金刀比羅宮の表参道と御本宮を歩きます。",
      transit: [
        "09:00–10:15｜琴平で事前予約タクシーと合流し、かりんの丘公園を往復（片道約15分）",
        "10:30–11:05｜徒歩3分でことでん琴平駅 → ことでん琴平線で綾川駅（約25分）→ 徒歩5分でヤドン公園",
        "12:30–14:15｜徒歩1.5km（またはことでん1駅）で道の駅滝宮 → 滝宮駅からことでんで琴電琴平駅へ（約22分）",
        "14:30–17:00｜徒歩で琴平ポケふた（宿から60m）回収＋日中に金刀比羅宮の表参道と御本宮を参拝",
      ],
      stops: [
        {
          title: "コトリ コワーキング＆ホステル琴平（出発）",
          place: kotoriKotohiraJa,
          m: "午前、コトリ コワーキング＆ホステル琴平で予約タクシーと合流して出発します。",
          linkLabels: ["宿の公式サイト", "経路案内"],
        },
        {
          m: "午前中に琴平から事前予約の往復タクシーでかりんの丘公園へ行き、ポケふたを回収して琴平へ戻ります。",
        },
        {
          attraction: "ヤドン公園",
          m: "琴電琴平駅からことでん琴平線で約25分の綾川駅へ。ヤドン公園で遊具とポケふたを楽しんだあと、徒歩約1.5kmで道の駅滝宮へ向かいます。",
        },
        {
          attraction: "道の駅滝宮",
          m: "道の駅滝宮で2枚目のポケふたを回収し、滝宮駅からことでん琴平線で琴平へ戻ります。",
        },
        { m: "琴平へ戻り、金刀比羅宮参道そばのポケふたを回収。" },
        {
          title: "金刀比羅宮（日中の先行参拝）",
          place: kotohiraguJa,
          m: "明るい時間帯に表参道の店や山の景色、宝物館を見て回り、785段の御本宮まで歩いておきます。そうしておけば12/31の年越しは身軽に除夜祭と初詣の雰囲気に集中できます。",
          linkLabels: ["金刀比羅宮 参拝ガイド"],
        },
        {
          title: kotosankakuJa.name,
          place: kotosankakuJa,
          m: kotosankakuJa.description,
          linkLabels: ["ことひら温泉 琴参閣 公式サイト", "経路案内"],
        },
        {
          title: "コトリ コワーキング＆ホステル琴平（連泊）",
          place: kotoriKotohiraJa,
          m: "徒歩でコトリ コワーキング＆ホステル琴平へ戻り休憩。",
          linkLabels: ["宿の公式サイト", "経路案内"],
        },
      ],
      tip: "日中に一度金刀比羅宮と表参道を歩いておくと、石段の動線や昼営業の土産店・宝物館を把握でき、12/31の大晦日参拝もぐっと楽になります。",
    },

    // D09
    {
      t: "四国水族館＋坂出＋金刀比羅宮で年越し",
      bike: "宇多津駅から水族館は徒歩約12分、坂出駅は駅を出てすぐ。午後は早めに琴平へ戻って休み、夜は徒歩で御本宮へ上ります。",
      night: "コトリ コワーキング＆ホステル琴平・2枚",
      h: "日中は水族館と坂出をゆったり回り、夜は金刀比羅宮で年越し初詣",
      sub: "日中は宇多津と坂出だけに絞って体力を温存。午後はJR琴平の宿へ戻って仮眠と夕食をとり、年越し前に身軽な装備で金刀比羅宮へ参拝します。",
      transit: [
        "08:40–09:15｜JR琴平 → JR宇多津（約30–35分）→ 北口から徒歩12分でポケふた＋四国水族館（09:30–11:30）",
        "12:30–13:00｜JR宇多津 → JR坂出（5分）→ 南口で18枚目のポケふたを回収",
        "13:30–14:10｜JR坂出 → JR琴平（約35–40分）→ 宿へ戻って仮眠・夕食",
        "22:30–年越し後｜宿から徒歩で金刀比羅宮の年越し参拝へ → 徒歩で帰宿",
      ],
      stops: [
        {
          title: "コトリ コワーキング＆ホステル琴平（出発）",
          place: kotoriKotohiraJa,
          m: "コトリ コワーキング＆ホステル琴平を出発し、JR琴平駅からJRで宇多津へ向かいます。",
          linkLabels: ["宿の公式サイト", "経路案内"],
        },
        {
          m: "JR琴平からJR宇多津駅へ移動し、北口から宇多津臨海公園へ徒歩でアクセス。先にポケふたを回収してから水族館へ入館します（※海ホタル屋内施設は年末年始休館）。",
        },
        {
          title: shikokuAquariumJa.name,
          place: shikokuAquariumJa,
          m: `09:30–11:30の滞在がおすすめ。まず「綿津見の景」とクラゲゾーンを見てから、11:00のイルカプログラムへ（開催時間は当日案内を要確認）。${shikokuAquariumJa.description}`,
          linkLabels: [
            "公式サイト（繁体字）",
            "営業時間・スケジュール",
            "イルカプログラム時刻",
            "経路案内",
          ],
        },
        {
          title: "本格手打うどん おか泉",
          m: "宇多津の人気うどん店。旅行記では30人ほどの行列でも回転が早いとの声あり。当日の行列と年末営業予定を見て立ち寄るか判断します。",
          linkLabels: ["経路案内"],
        },
        {
          m: "宇多津から1駅のJR坂出駅へ。南口を出てすぐの場所で18枚目のポケふたを回収し、全制覇達成！そのままJRで琴平へ戻ります。",
        },
        {
          title: setoOhashiParkJa.name,
          place: setoOhashiParkJa,
          m: setoOhashiParkJa.description,
          linkLabels: ["瀬戸大橋記念公園公式サイト", "経路案内"],
        },
        {
          title: washuzanLookoutJa.name,
          place: washuzanLookoutJa,
          m: washuzanLookoutJa.description,
          linkLabels: ["岡山観光WEB", "経路案内"],
        },
        {
          title: "琴平へ戻って休憩・夕食",
          place: kotohiraAirportBusStopJa,
          m: "午後は早めにJR琴平駅周辺の宿へ戻って仮眠と夕食を済ませ、しっかり防寒着を重ねて深夜の参拝に備えます。",
        },
        {
          title: "金刀比羅宮 年越し参拝",
          place: kotohiraguJa,
          m: "深夜に表参道から身軽な装備で785段の石段を上り御本宮へ。混雑や参拝待ちを見込んで余裕を持って行動します。12/31は除夜祭が予定されており、終夜開門時間は最新の公式案内をご確認ください。",
          linkLabels: [
            "金刀比羅宮 参拝ガイド",
            "金刀比羅宮 年間行事",
            "JR四国 初詣臨時列車",
          ],
        },
        {
          title: "コトリ コワーキング＆ホステル琴平（年越し後帰宿）",
          place: kotoriKotohiraJa,
          m: "初詣を終えたら徒歩でコトリ コワーキング＆ホステル琴平へ戻り就寝。",
          linkLabels: ["宿の公式サイト", "経路案内"],
        },
      ],
      tip: "坂出を回収すれば香川県内18枚コンプリート！大晦日の夜は冷え込みやすく石段も混雑するため、滑りにくい歩きやすい靴と十分な防寒具が必須です。",
    },

    // D10
    {
      t: "JR琴平 → 高松空港",
      bike: "朝食後にチェックアウトし、徒歩でJR琴平駅前のりばへ向かい琴空バスで空港へ直行。",
      night: null,
      h: "JR琴平から高松空港へ直行（予備プラン付き）",
      sub: `日本時間 ${bookedTrip.takeoffTime} 高松空港発。メイン案は09:45発の琴空バスで10:36にターミナル着。搭乗手続きまで約2時間44分の余裕を確保します。`,
      transit: [
        "09:15–09:25｜チェックアウト → 徒歩約6分でJR琴平駅前バスのりばに並ぶ（自由席・予約不要）",
        "09:45–10:36｜琴空バス琴平線で高松空港へ直行（約51分・¥2,000現金またはスターラックス特典／13:20離陸）",
        "予備案｜08:00前後のJR琴平 → JR高松（60分）乗換で09:41発ことでんリムジンバス（10:26着）、またはタクシー約45–50分",
      ],
      stops: [
        {
          title: "コトリ コワーキング＆ホステル琴平（チェックアウト・出発）",
          place: kotoriKotohiraJa,
          m: "09:20–09:30頃までにチェックアウトを済ませ、徒歩約6分でJR琴平駅前バスのりばへ向かい並びます。",
          linkLabels: ["宿の公式サイト", "経路案内"],
        },
        {
          title: "JR琴平駅前バスのりばで待機",
          place: kotohiraAirportBusStopJa,
          m: "琴空バスは個人利用の場合予約不要・全席自由席。元日は初詣客で混み合う可能性があるため早めに並びます。",
        },
        {
          title: "メイン案｜琴空バスで高松空港へ直行（09:45 → 10:36）",
          m: "JR琴平駅前から09:45発の琴空バス琴平線に乗車（所要約51分・10:36高松空港着）。大人片道¥2,000（琴平側乗車時は車内現金払い）。琴空バス琴平線もスターラックス特典の対象路線ですが、往路ことでん・復路琴空の併用可否は出発日のチケット受取時に確認しておきます。",
          linkLabels: [
            "琴空バス｜2027年1月時刻表",
            "スターラックス台中—高松 特典キャンペーン詳細",
          ],
        },
        {
          title: "予備案｜鉄道＋リムジンバス、またはタクシー",
          m: "元日に琴空バスが満席・時刻変更の場合や早めに空港へ着きたい場合：①08:00前後のJR土讃線（またはことでん）で高松へ（約60分）、JR高松駅3番のりば09:41発のことでんリムジンバス（10:26空港着）に乗換。②緊急時はJR琴平駅からタクシーで高松空港へ直行（約45–50分）。",
          linkLabels: ["ことでんバス｜空港方面 時刻表", "JR四国 時刻表"],
        },
        {
          title: "高松空港でチェックイン・搭乗",
          place: takamatsuAirportJa,
          m: "10:36頃にターミナル着予定。13:20の離陸まで約2時間44分の余裕があるため、館内のお土産店やヤドンぬいぐるみ取扱店もゆっくり見て回れます。",
          linkLabels: ["高松空港公式サイト"],
        },
      ],
      tip: "元日は初詣による交通規制が琴平周辺で行われる場合があります。前日のうちに宿のフロントで1/1朝のJR琴平駅前バスのりばの通常停車を確認しておくと安心です。",
    },
  ],

  prepItems: [
    [
      "年末年始の ",
      {
        text: "JR",
        url: "https://www.jr-shikoku.co.jp/01_trainbus/jikoku/index.html",
      },
      "・",
      {
        text: "ことでん",
        url: "https://www.kotoden.co.jp/publichtm/kotoden/eg/train.html",
      },
      "・",
      { text: "コミュニティバス", url: busTimetable },
      "・離島フェリー（",
      { text: "粟島", url: awashimaFerry },
      "・",
      { text: "小豆島", url: "https://shodoshima.or.jp/access/" },
      "・",
      { text: "直島", url: "https://shikokukisen.com/routes/" },
      "）の時刻を確認する",
    ],
    ["12/30 琴平〜かりんの丘公園の往復タクシーを予約する"],
    [
      "出発日のチェックイン時に ",
      { text: "スターラックス台中—高松 特典チケット", url: airlineVouchers },
      " を受け取り、往路ことでん・復路琴空バスの併用可否を確認する",
    ],
    [
      "12/26に ",
      {
        text: "コトリ コワーキング＆ホステル琴平",
        url: "https://www.kotori-japan.com/",
      },
      " のチェックイン案内を受信したか確認し、",
      { text: "金刀比羅宮", url: "https://www.konpira.or.jp/" },
      " の終夜参拝時間と ",
      { text: "元日の琴空バス", url: kotohiraAirportTimetable },
      " の運行を確認する",
    ],
    [
      "12/24 18:00までに ",
      {
        text: "ベイリゾートホテル小豆島",
        url: "https://bayresort-shodoshima.jp/access/",
      },
      " の土庄港 ↔ ホテル無料送迎バスを予約する",
    ],
    [
      "12/28（月）の ",
      { text: "粟島", url: awashimaFerry },
      " 行程について、往復の ",
      { text: "バス", url: busTimetable },
      " と ",
      { text: "フェリー", url: awashimaFerry },
      " の接続を確認する",
    ],
    [
      "12/25 地中美術館の開館状況と午前枠の空き状況を確認・予約する（14:20高松行きフェリーに間に合う時間帯）",
    ],
    ["オフラインマップをダウンロードし、18枚のポケふた座標をスクショ保存する"],
    [
      "現金を用意する（一部のバス・フェリー・琴空バス・高速船はICカード非対応）",
    ],
    [
      { text: "HELLO CYCLING アプリ", url: helloCyclingKagawa },
      " を事前にインストール＆決済登録し、小豆島の土庄港・福田港・坂手周辺のステーションと12時間上限¥2,000の料金ルールを確認する",
    ],
    [
      { text: "小豆島一周 GPXデータ", url: shodoshimaGpx },
      " をダウンロードし、出発前に ",
      { text: "高松—土庄フェリー", url: tonoshoFerry },
      " と ",
      {
        text: "道路通行規制情報",
        url: "https://www.pref.kagawa.lg.jp/douro/tuukoukisei/tuukoukisei.html",
      },
      " を確認する",
    ],
  ],

  mascotShops: [
    { area: "JR高松駅・高松オルネ北館 1F" },
    { area: "高松港・マリタイムプラザ高松 1F" },
    { area: "瓦町駅・瓦町FLAG 2F" },
    { area: "高松市・丸亀町商店街" },
    { area: "高松市・ゆめタウン高松 1F" },
    { area: "高松市・上天神町" },
    { area: "高松市・ことでん屋島駅付近" },
    {
      area: "高松空港ターミナル 2F・2店舗",
      note: "四国空市場（YOSORA）は一般エリア、免税店は国際線出国制限エリア内。",
    },
    {
      area: "綾川町・ヤドン公園付近",
      note: "マーカーは三英貿易公式リスト記載の住所をもとに配置。",
    },
    { area: "綾川町・滝宮駅付近" },
    { area: "小豆島土庄町・エンジェルロードそば" },
    { area: "琴平町・金刀比羅宮参道" },
    { area: "丸亀市・大手町" },
    {
      area: "丸亀城・見返り坂入口",
      note: "大手門をくぐり、天守へ続く見返り坂の登り口にあります。",
    },
    { area: "坂出市・瀬戸大橋 与島プラザ" },
    { area: "さぬき市・徳島方面" },
    { area: "さぬき市・高松方面" },
    { area: "坂出市・岡山／松山方面" },
    { area: "観音寺市・高松／岡山方面" },
    { area: "観音寺市・松山／高知／徳島方面" },
  ],

  transport: [
    "空港リムジンバス（栗林公園前） → 市街地徒歩",
    "JR高徳線 → ことでん志度線／長尾線 → ことでん琴平線（仏生山温泉）",
    "高松港 ↔ 宮浦港フェリー（往復¥1,360） → 16:10 高松発・土庄行きフェリー",
    `HELLO CYCLINGで坂手／古江から反時計回りに東岸・北岸経由で土庄港へ（本線約${shodoshimaNorthAndEastKm}km） → 送迎バスで帰宿`,
    `HELLO CYCLINGで南岸・西岸経由にて土庄港へ（約${shodoshimaSouthAndWestKm}km） → 昼食後フェリーで高松へ → JR琴平`,
    "JR琴平 → JR詫間 → コミュニティバス → 粟島フェリー → JR観音寺 → JR琴平 → JR琴平駅から琴参バスでまんのう公園を往復",
    "JR琴平 → JR善通寺 → JR多度津 → JR丸亀 → JR琴平",
    "琴平〜まんのう往復タクシー → ことでん琴平線（綾川） → 金刀比羅宮（日中）",
    "JR琴平 → JR宇多津（四国水族館） → JR坂出 → 金刀比羅宮で年越し",
    "JR琴平駅前 → 琴空バス（09:45–10:36） → 高松空港",
  ],
};
