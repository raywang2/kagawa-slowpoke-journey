import { bookedTrip } from "../data";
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

const redPumpkinJa: PlaceTranslation = {
  name: "赤かぼちゃ（草間彌生）",
  location: "直島・宮浦港そば（常設屋外作品・無料）",
  description:
    "宮浦港フェリー乗り場から徒歩1分にある草間彌生氏の代表作。通年無料で中に入って撮影でき、直島パヴィリオンやポケふたへも徒歩約2分です。",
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
  location: "小豆島フェリー発着港・オリーブバス拠点",
  description:
    "【高松港行き フェリー（60分・片道¥700／スターラックス特典チケット対象）】06:36、07:35、08:35、09:25、10:20、11:25、12:20、13:55、14:45、15:45、16:30、17:30、18:40、19:30、20:10。ホテルの予約制無料送迎バスまたは小豆島オリーブバスへ乗換可能。",
  badgeLabel: portBadge,
};

const kankakeiJa: PlaceTranslation = {
  name: "寒霞渓（寒霞渓ロープウェイ山頂駅）",
  location: "小豆島・冬季08:30–16:30（12分間隔）",
  ticketLabel: "寒霞渓ロープウェイ 冬季運行・運賃",
  description:
    "日本三大渓谷の一つ。冬季（12/21–3/20）は08:30–16:30運行、大人往復¥2,160／片道¥1,200。山頂駅に2026年ヤドンスタンプラリーの丸スタンプを設置（強風・悪天候時は運休の場合あり）。",
  badgeLabel: spotBadge,
};

const twentyFourEyesJa: PlaceTranslation = {
  name: "二十四の瞳映画村",
  location: "小豆島南岸・09:00–17:00（冬季大人¥850）",
  ticketLabel: "公式営業時間・入場料",
  description:
    "昭和の木造校舎や屋内展示館が残る映画ロケ村。12月も通常営業しており、強風で寒霞渓ロープウェイが運休した際の屋内中心のバス代替案に最適です。",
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

const yokaiMuseumJa: PlaceTranslation = {
  name: "妖怪美術館（迷路のまち）",
  location: "土庄本町・09:00–18:00（最終受付17:30、水曜休）",
  ticketLabel: "公式開館カレンダー・WEB前売券（400円割引）",
  description:
    "迷路のまちに点在する古民家01〜04号館をスマホ音声ガイドで巡る現代アート美術館（所要約60〜90分）。大人当日2,900円／WEB前売2,500円。12月は「妖怪詣」を開催、12/27（日）は通常営業予定（訪問前に公式カレンダー確認推奨）。",
  badgeLabel: spotBadge,
};

const tamuraShrineJa: PlaceTranslation = {
  name: "田村神社（讃岐國一宮）",
  location: "ことでん一宮駅から徒歩約10分（仏生山駅の隣）",
  description:
    "讃岐國一宮で、ホトカミでも香川屈指の人気を誇る御朱印スポット。季節限定やカラフルな御朱印が豊富で、仏生山温泉の前に立ち寄るのがおすすめです（授与所は16:30〜17:00頃まで）。",
  badgeLabel: spotBadge,
};

const saikojiTempleJa: PlaceTranslation = {
  name: "西光寺（小豆島第58番）",
  location: "土庄本町・迷路のまち（妖怪美術館から徒歩1〜2分）",
  description:
    "小豆島八十八ヶ所霊場第58番札所。朱色の三重塔が迷路のまちのシンボルで、妖怪美術館のすぐそば。本堂納経所では直書き御朱印や繊細な切り絵御朱印をいただけます。",
  badgeLabel: spotBadge,
};

const jinneinKanonjiJa: PlaceTranslation = {
  name: "神恵院・観音寺（四国第68・69番）",
  location: "琴弾公園そば（JR観音寺駅から車で約5分）",
  description:
    "四国八十八ヶ所でも珍しい「一寺二霊場」。同じ境内の納経所で第68番神恵院と第69番観音寺の2ヶ寺分の御朱印を一度に拝受できます。",
  badgeLabel: spotBadge,
};

const takinomiyaTenmanguJa: PlaceTranslation = {
  name: "滝宮天満宮",
  location: "ことでん滝宮駅から徒歩約5分（道の駅滝宮そば）",
  description:
    "菅原道真が讃岐国司を務めた官舎跡に建つ神社。道の駅滝宮（綾川ポケふた②）から徒歩約5分で立ち寄れ、書置き御朱印をいただけます。",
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
    "16:30ごろ点灯。大人のシャトルバスは片道500円、入園料は450円、タクシー代は別途。渋滞により到着が遅れる場合があります。12/29–1/1は休園。中央案内所にヤドンスタンプラリーの丸スタンプがあります。夜間の押印可否は入園時にご確認ください。",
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
const shodoshimaOliveBus = "https://www.shodoshima-olive-bus.com/dia/";
const kankakeiWebsite = "https://www.kankakei.co.jp/";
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
        "13:20–13:48｜高松空港2番のりば → ことでんリムジンバス「栗林公園前」（スターラックス特典）→ 徒歩約10–12分で荷物預け",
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
          m: "12/23は空港2番のりばからことでんリムジンバス（13:20発など）に乗車。市街地方面へ向かい「栗林公園前」（所要約28分）、瓦町（13:55）、JR高松駅（14:10）に停車します。往路はスターラックス特典の空港バス券を利用可能。入国や荷物受取に時間がかかった場合は次の便に乗車します。",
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
          m: "市街地散策後、バスでイオンモール高松（21:00まで営業）へ移動。モンベル高松店（1F・アウトレット併設＆免税対応）とWorkman Colorsをまとめてチェックし、小豆島や年越し寒波に備えて防寒・防風装備を揃えます。",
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
        "08:42–09:50｜JR栗林 → JR高徳線の普通列車で三本松",
        "10:35–11:21｜JR三本松 → JR志度→ 徒歩10分で志度寺へ",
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
          title: tamuraShrineJa.name,
          place: tamuraShrineJa,
          m: tamuraShrineJa.description,
          linkLabels: ["田村神社 公式サイト", "経路案内"],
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
      bike: "午前の直島は町営バスと無料シャトルバスを利用。午後もフェリーで小豆島へ渡り、ホテル送迎またはオリーブバスで移動する完全公共交通プランです。",
      night: "ベイリゾートホテル小豆島・1枚",
      h: "午前は直島を巡り、午後は高松港からフェリーでベイリゾートホテル小豆島へ",
      sub: "仮予定：直島でポケふたと地中美術館を訪ね、高松で土庄行きフェリーに乗り換えます。地中美術館の入館枠と17:15のホテル送迎は要確認。",
      transit: [
        "07:20–07:50｜チェックアウト → JR栗林駅から1駅でJR高松駅（約5分）→ 徒歩5分で高松港へ移動し荷物を預ける（または琴平へ宅配便発送）",
        "08:12–09:02｜高松港 → 宮浦港（四国汽船フェリー50分・往復¥1,360 現金）",
        "10:30～11:00の入館枠（仮）｜地中美術館。帰りは13:15の場内シャトル、13:26の町営バスで宮浦港13:41着",
        "14:20–15:20｜宮浦港 → 高松港（フェリー60分）→ 預けた荷物を受取",
        "16:10–17:10｜高松港 → 土庄港（四国フェリー60分・スターラックス特典チケット／予備便17:20）",
        "17:15–17:50｜ホテル送迎バス（仮予定。17:10着の船から5分で乗り継げるか要確認）",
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
          title: redPumpkinJa.name,
          place: redPumpkinJa,
          m: "フェリー下船後徒歩1分の宮浦港そばにある草間彌生《赤かぼちゃ》（常設屋外作品・無料）。中に入って記念撮影してから徒歩約2分の直島パヴィリオン・ポケふたへ向かいます。",
          linkLabels: ["瀬戸内国際芸術祭 作品ページ", "ルート案内"],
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
          m: "10:30～11:00の入館枠を仮予定とします。町営バスでつつじ荘へ行き、無料シャトルに乗換。帰りは地中美術館13:15発、つつじ荘13:26発の町営バスで宮浦港13:41着が目安です。",
          linkLabels: [
            "地中美術館の予約案内",
            "直島町営バス時刻表",
            "ベネッセ場内シャトル時刻表",
          ],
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
          m: "高松16:10発の船で土庄17:10着、ホテル送迎は17:15発です。12/24 18:00までに船便と到着時刻を伝えて接続可否をご確認ください。遅い船に変更したり送迎に乗れなかったりした場合は、路線バスかタクシーを手配します。",
          linkLabels: ["公式フェリー時刻表・運賃"],
        },
        {
          title: "ベイリゾートホテル小豆島（チェックイン）",
          place: bayResortShodoshimaJa,
          m: "12/25–12/27はベイリゾートホテル小豆島に2連泊。玄関前にオリーブバス「ベイリゾートホテル前」停留所があり、翌日は大荷物を置いて身軽にバス観光できます。",
          linkLabels: ["ホテル公式サイト・送迎案内", "経路案内"],
        },
      ],
      tip: "16:10発を逃すと、17:20発の船は土庄18:20着です。路線バスかタクシーを先に確保します。平日15:10発は危険物指定便のため一般旅客は乗船できません。",
    },

    // D04
    {
      t: "小豆島バス① 寒霞渓＋オリーブ公園＋小豆島町ポケふた",
      bike: "年末寒波に備えサイクリングを取りやめ、路線バスとロープウェイで巡ります。小豆島オリーブバス1日フリー乗車券（¥1,600・町営三都西線含む）を活用し、草壁港↔紅雲亭は町営寒霞渓線またはタクシーを利用。",
      night: "ベイリゾートホテル小豆島・1枚",
      h: "寒霞渓ロープウェイ → オリーブ公園 → ふるさと村で小豆島町ポケふた回収",
      sub: "2連泊で荷物をホテルに置いたまま、目の前の「ベイリゾートホテル前」から坂手線で出発。午前は寒霞渓ロープウェイ、昼はオリーブ公園で屋内ランチ、午後は池田港から三都西線に乗り換えて小豆島町のポケふたを回収します。",
      transit: [
        "09:00–10:15｜「ベイリゾートホテル前」から坂手線（約15分）→ 草壁港で町営寒霞渓線へ乗換（約12分・1日券対象外のため現金払い／タクシーなら10–15分 約¥1,200–1,500）→ 紅雲亭",
        "10:15–12:00｜寒霞渓ロープウェイで山頂展望台を往復（冬季08:30–16:30・12分間隔・大人往復¥2,160）→ 町営バスで草壁港へ戻る",
        "12:15–13:45｜草壁港から坂手線（約5分）→ 小豆島オリーブ公園（風車広場＋屋内ランチで暖を取る）",
        "14:00–15:30｜オリーブ公園から坂手線（約10分）→ 池田港で町営三都西線へ乗換（約15–20分・1–2時間間隔・1日券適用／タクシー約5分）→ 道の駅小豆島ふるさと村でポケふた回収",
        "15:30–17:00｜池田港へ戻り坂手線で「ベイリゾートホテル前」へ帰宿（時間に余裕があれば16:00前にホテル近くのマルキン醤油記念館へ立ち寄り可）",
      ],
      stops: [
        {
          title: "ベイリゾートホテル小豆島（身軽に出発）",
          place: bayResortShodoshimaJa,
          m: "大きな荷物はホテルに預け、玄関前の「ベイリゾートホテル前」停留所から小豆島オリーブバス坂手線に乗車（草壁港まで約15分）。オリーブバス各線と町営三都西線が乗り放題の1日フリー乗車券（¥1,600）が便利です。",
          linkLabels: [
            "ホテル公式サイト・送迎案内",
            "小豆島オリーブバス時刻表",
            "経路案内",
          ],
        },
        {
          title: kankakeiJa.name,
          place: kankakeiJa,
          m: "草壁港から小豆島町営バス寒霞渓線（約12分・12〜3月は毎日運行・オリーブバス1日券対象外／代替タクシー10–15分 約¥1,200–1,500）で紅雲亭へ。冬季ロープウェイ（08:30–16:30・12分間隔・大人往復¥2,160）で山頂の絶景と2026年ヤドンスタンプを楽しみ、草壁港へ下山します。",
          linkLabels: [
            "寒霞渓ロープウェイ公式サイト",
            "オリーブバス・町営バス時刻表",
            "経路案内",
          ],
        },
        {
          title: "道の駅 小豆島オリーブ公園",
          place: oliveParkJa,
          m: "草壁港から坂手線で約5分。ギリシャ風車広場を散策したあと、冬の海風を避けて園内の屋内レストランでランチ休憩します。",
          linkLabels: ["経路案内"],
        },
        {
          m: "オリーブ公園から坂手線で池田港へ（約10分）、町営三都西線に乗り換え（約15–20分・1–2時間間隔・オリーブバス1日券利用可／接続が合わなければ池田港からタクシー約5分）道の駅小豆島ふるさと村で6枚目のポケふたを回収。※坂手線はふるさと村へ直通しません。",
        },
        {
          title: "醤の郷・マルキン醤油記念館",
          place: marukinMuseumJa,
          m: "ホテル近くの坂手線沿いにあり、09:00–16:00開館（12/29から年末年始休館のため12/26は通常営業）。午後の帰宿前に時間がある場合や、寒霞渓運休時の屋内見学に最適です。",
        },
        {
          title: twentyFourEyesJa.name,
          place: twentyFourEyesJa,
          m: "強風運休時の予備案：冬の強風で寒霞渓ロープウェイが運休した場合、バスで木造校舎と屋内展示館を巡る二十四の瞳映画村（09:00–17:00・冬季大人¥850）へ変更し、マルキン醤油記念館とふるさと村ポケふたを組み合わせます。",
          linkLabels: ["二十四の瞳映画村 公式サイト", "経路案内"],
        },
        {
          title: "ベイリゾートホテル小豆島（連泊）",
          place: bayResortShodoshimaJa,
          m: "池田港から坂手線で「ベイリゾートホテル前」へ戻り、温泉と夕食で温まります。",
          linkLabels: ["ホテル公式サイト・送迎案内", "経路案内"],
        },
      ],
      tip: "オリーブバス1日フリー乗車券（¥1,600）は坂手線と町営三都西線に使えますが、町営寒霞渓線（草壁港↔紅雲亭）は対象外のため現金またはタクシーを用意してください。朝に寒霞渓の運行状況を確認し、強風運休時はマルキン醤油記念館＋二十四の瞳映画村＋ふるさと村へ切り替えます。",
    },

    // D05
    {
      t: "小豆島バス② 土庄町ポケふた＋妖怪美術館 → 琴平",
      bike: "チェックアウト後にホテル無料送迎バス（または坂手線）で土庄港へ移動して荷物を預け、坂手線約8分で土庄本町のポケふたと妖怪美術館・迷路のまちを散策。自転車なしで快適に回れます。",
      night: "コトリ コワーキング＆ホステル琴平・1枚",
      h: "チェックアウト後に土庄町ポケふた＆妖怪美術館を巡り、午後の船で高松経由・琴平へ",
      sub: "朝に土庄港へ荷物を預け、身軽にバスで土庄本町へ向かい小豆島2枚目のポケふたと迷路のまち「妖怪美術館（01〜04号館）」・土渕海峡を満喫。港周辺で昼食をとってから高松行きフェリーとJRで琴平へ向かい5連泊します。",
      transit: [
        "08:30–09:05｜チェックアウト → 予約制ホテル無料送迎バス《ホテル発1便》（08:30発→09:05着／予備は08:43坂手線）で土庄港へ移動し荷物預け",
        "09:30–12:15｜土庄港から坂手線（約5–8分）→ 土庄本町でポケふた回収 → 妖怪美術館（01〜04号館・約60〜90分）＆迷路のまち・土渕海峡を散策",
        "12:15–13:30｜坂手線で土庄港へ戻る（約8分）→ 荷物受取＆港周辺で昼食（ゆったり回るなら14:45発の船も可）",
        "13:55–14:55（または14:45–15:45）｜土庄港 → 高松港（四国フェリー60分・スターラックス特典チケット／予備便15:45→16:45）",
        "15:13–16:12｜JR高松 → 多度津で乗換 → JR琴平（16:25発の直通列車あり）→ 徒歩6分でチェックイン",
      ],
      stops: [
        {
          title: "ベイリゾートホテル小豆島（チェックアウト・出発）",
          place: bayResortShodoshimaJa,
          m: "朝チェックアウトし、予約済みのホテル無料送迎バス《ホテル発1便》（08:30発 → 09:05土庄港着）に乗車。路線バスの場合は玄関前「ベイリゾートホテル前」08:43発の坂手線でも直通できます。",
          linkLabels: [
            "ホテル公式サイト・送迎案内",
            "小豆島オリーブバス時刻表",
            "経路案内",
          ],
        },
        {
          title: `${tonoshoPortJa.name}（荷物預け）`,
          place: tonoshoPortJa,
          m: "土庄港ターミナルのコインロッカーに荷物を預け（大荷物を事前に琴平へ宅配便発送していればさらに身軽）、坂手線（約8分）で土庄本町へ向かいます。",
          linkLabels: ["小豆島オリーブバス時刻表", "公式フェリー時刻表・運賃"],
        },
        {
          m: "坂手線は「土庄本町」に直通。下車してすぐの迷路のまちで小豆島2枚目のポケふた（累計7/18）を回収します。",
        },
        {
          title: yokaiMuseumJa.name,
          place: yokaiMuseumJa,
          m: "土庄本町・迷路のまち内（ポケふたから徒歩約2分）。古民家01〜04号館をスマホ音声ガイドで巡る所要約60〜90分の屋内施設で冬の観光にぴったり。09:00–18:00（水曜定休・12/27日曜は営業予定）、WEB前売券なら400円お得（大人2,500円／当日2,900円）。",
          linkLabels: ["妖怪美術館公式サイト（MeiPAM）", "経路案内"],
        },
        {
          title: "迷路のまち・土渕海峡＆土庄ランチ",
          place: dofuchiStraitJa,
          m: "妖怪美術館の後に世界一狭い土渕海峡を散策し、バス（約8分）で土庄港へ戻りつつ土庄本町または土庄港周辺で昼食をとります。",
          linkLabels: ["土庄町観光ガイド"],
        },
        {
          title: saikojiTempleJa.name,
          place: saikojiTempleJa,
          m: saikojiTempleJa.description,
          linkLabels: ["小豆島霊場会公式サイト", "経路案内"],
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
          m: "荷物を受け取り、13:55発（14:55高松着）または14:45発（15:45高松着）のフェリーで高松港へ（大人片道通常¥700・本旅程はスターラックス特典チケットの復路を利用。予備便15:45→16:45）。",
          linkLabels: ["公式フェリー時刻表・運賃"],
        },
        {
          title: `${takamatsuPortJa.name}（JRで琴平へ乗換）`,
          place: takamatsuPortJa,
          m: "高松港到着後、徒歩約5分でJR高松駅へ。15:13発の快速サンポートで多度津へ行き、JR土讃線に乗り換えて琴平へ。16:25と17:25には直通列車もあります。",
          linkLabels: ["JR四国 時刻表"],
        },
        {
          title: "コトリ コワーキング＆ホステル琴平（チェックイン）",
          place: kotoriKotohiraJa,
          m: "JR琴平駅から徒歩約6分でチェックイン。12/27–1/1の5連泊拠点です。",
          linkLabels: ["宿の公式サイト", "経路案内", "12/27 琴参バス時刻表"],
        },
      ],
      tip: "ホテル無料お送り《ホテル発1便》（08:30発→09:05土庄港着）は前日18:00までの要予約。時間が合わない場合は玄関前08:43発の坂手線も利用できます。13:55便なら余裕を持って琴平入りでき、前倒しでまんのう公園イルミネーションへ行く場合はJR琴平駅17:35発または18:10発（復路20:00発・20:27着）のシャトルバスを利用できます。",
    },

    // D06
    {
      t: "粟島＋観音寺＋まんのう公園イルミネーション",
      bike: "日中はJR・コミュニティバス・船。夕方は予約タクシーでまんのう町の両公園へ行き、シャトルで琴平に戻ります。",
      night: "コトリ コワーキング＆ホステル琴平・3枚",
      h: "朝の船で粟島へ、夕方はまんのう町のポケふたとイルミネーション",
      sub: "朝の船で粟島へ。戻りの接続が順調なら観音寺に寄り、夕方は琴平からタクシーでかりんの丘公園と国営讃岐まんのう公園を巡ります。",
      transit: [
        "朝｜JR琴平から多度津経由でJR詫間へ。07:59発のバスに接続する列車を選択",
        "07:59–08:16｜詫間線：JR詫間駅 → 須田バス停、徒歩で須田港へ",
        "09:10–09:25／11:15–11:30｜須田港 → 粟島／粟島 → 須田港",
        "11:40–11:59｜詫間線：須田バス停 → JR詫間駅、その後JRで観音寺へ",
        "午後｜観音寺でポケふたを回収してJR琴平へ戻り、タクシーと合流",
        "16:00ごろ｜JR琴平駅から予約タクシーでかりんの丘公園のポケふたへ。その後、国営讃岐まんのう公園へ",
        "夕方｜まんのう公園のイルミネーションを見学",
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
          m: "詫間駅07:59発のバスに接続するJRを優先。間に合わない場合は詫間駅から須田港までのタクシーを事前予約し、購入・乗船時間に余裕を持たせます。",
          linkLabels: ["三豊市詫間線時刻表", "粟島汽船", "JR四国時刻表"],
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
          title: jinneinKanonjiJa.name,
          place: jinneinKanonjiJa,
          m: jinneinKanonjiJa.description,
          linkLabels: ["香川県観光案内", "経路案内"],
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
          m: "12/29～1/3は休園のため12/28に訪問。入口を確認し、撮影中はタクシーに待ってもらい、そのまま国営讃岐まんのう公園へ向かいます。",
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
      tip: "09:10の船に間に合わない場合は10:50発、14:30復路に変更し、観音寺のポケふたを12/29へ。遅れた場合はまんのう町のポケふたとイルミネーションを優先します。",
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
      tip: "善通寺・多度津・丸亀は同じ鉄道軸上です。12/28に観音寺でポケふたを回収できなかった場合は、多度津からJRで観音寺を往復し、丸亀の滞在時間を短縮します。",
    },

    // D08
    {
      t: "綾川＋金刀比羅宮（日中）",
      bike: "綾川はことでんと徒歩。午後は琴平へ戻って徒歩で金刀比羅宮へ。",
      night: "コトリ コワーキング＆ホステル琴平・3枚",
      h: "午前は綾川と滝宮、午後は明るいうちに金刀比羅宮へ",
      sub: "ことでんで綾川と滝宮へ行ってポケふたを2枚回収。琴平に戻ってポケふたを回収し、日中に金刀比羅宮の表参道と御本宮を巡ります。",
      transit: [
        "10:30–11:05｜徒歩3分でことでん琴平駅 → ことでん琴平線で綾川駅（約25分）→ 徒歩5分でヤドン公園",
        "12:30–14:15｜徒歩1.5km（またはことでん1駅）で道の駅滝宮 → 滝宮駅からことでんで琴電琴平駅へ（約22分）",
        "14:30–17:00｜徒歩で琴平ポケふた（宿から60m）回収＋日中に金刀比羅宮の表参道と御本宮を参拝",
      ],
      stops: [
        {
          title: "コトリ コワーキング＆ホステル琴平（出発）",
          place: kotoriKotohiraJa,
          m: "朝は宿から琴電琴平駅へ歩き、琴平線で綾川へ向かいます。",
          linkLabels: ["宿の公式サイト", "経路案内"],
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
          title: takinomiyaTenmanguJa.name,
          place: takinomiyaTenmanguJa,
          m: takinomiyaTenmanguJa.description,
          linkLabels: ["滝宮天満宮 公式サイト", "経路案内"],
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
        "08:06–09:03｜JR琴平 → 多度津で乗換 → JR宇多津→ 北口から徒歩12分でポケふた＋四国水族館（09:30–11:30）",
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
    [
      "12/28のかりんの丘公園の入口を確認し、JR琴平駅 → かりんの丘公園 → 国営讃岐まんのう公園のタクシーを予約",
    ],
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
        url: "https://bayresort-shodoshima.jp/access/bus.php",
      },
      " の無料送迎バスを予約（12/25《土庄港発3便》17:15お迎え＋12/27《ホテル発1便》08:30土庄港お送り）",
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
      "12/25 地中美術館の10:30～11:00の入館枠を確認して予約（帰りは14:20発の船）",
    ],
    ["オフラインマップをダウンロードし、18枚のポケふた座標をスクショ保存する"],
    [
      "現金を用意する（一部のバス・フェリー・琴空バス・高速船はICカード非対応）",
    ],
    [
      "12/26（土）の ",
      { text: "小豆島オリーブバス・町営バス", url: shodoshimaOliveBus },
      " 土日祝時刻表（坂手線・寒霞渓線・三都西線）を確認し、1日フリー乗車券¥1,600と寒霞渓線用の現金を準備する",
    ],
    [
      "出発前に ",
      { text: "寒霞渓ロープウェイ", url: kankakeiWebsite },
      " の冬季運行・強風運休案内と ",
      { text: "高松—土庄フェリー", url: tonoshoFerry },
      " の運航状況を確認する",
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
    "オリーブバス坂手線 → 草壁港から町営寒霞渓線（ロープウェイ） → オリーブ公園 → 池田港から三都西線（ふるさと村） → 帰宿",
    "ホテル送迎／坂手線で土庄港（荷物預け） → 坂手線で土庄本町 → 昼食後フェリーで高松へ → JR琴平",
    "JR琴平 → JR詫間 → コミュニティバス → 粟島フェリー → JR観音寺 → JR琴平 → タクシーでかりんの丘公園・国営公園 → シャトルで琴平",
    "JR琴平 → JR善通寺 → JR多度津 → JR丸亀 → JR琴平",
    "ことでん琴平線（綾川・滝宮） → 金刀比羅宮（日中）",
    "JR琴平 → JR宇多津（四国水族館） → JR坂出 → 金刀比羅宮で年越し",
    "JR琴平駅前 → 琴空バス（09:45–10:36） → 高松空港",
  ],
};
