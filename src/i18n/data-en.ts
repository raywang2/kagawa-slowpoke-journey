import { bookedTrip } from "../data";
import type { DataTranslationBundle, PlaceTranslation } from "./types";

const tonoshoFerry = "https://www.shikokuferry.com/route2";
const shodoshimaOliveBus = "https://www.shodoshima-olive-bus.com/dia/";
const kankakeiWebsite = "https://www.kankakei.co.jp/";
const airlineVouchers =
  "https://media.starlux-airlines.com/takamatsu/index.html";
const kotohiraAirportTimetable = "https://kinkuubus.com/R5-12/";
const busTimetable = "https://www.city.mitoyo.lg.jp/kurashi/kotsu/11697.html";
const awashimaFerry = "https://www.city.mitoyo.lg.jp/bunka/jikoku/5332.html";
const kotoriWebsite = "https://www.kotori-japan.com/";

const tamamoParkEn: PlaceTranslation = {
  name: "Tamamo Park (Takamatsu Castle Ruins)",
  location: "Next to Kotoden Takamatsu-Chikko Station",
  description:
    "Stroll along the seawater moat to see Takamatsu Castle ruins and turrets.",
  ticketLabel: "Official Hours & Admission",
  badgeLabel: "Spot",
};

const dofuchiStraitEn: PlaceTranslation = {
  name: "MeiRo no Machi (Maze Town) & Dofuchi Strait",
  location: "Tonosho Honmachi · Eitai Bridge",
  description:
    "Walk from Maze Town to Eitai Bridge, which spans the world's narrowest strait, Dofuchi Strait.",
  badgeLabel: "Spot",
};

const yokaiMuseumEn: PlaceTranslation = {
  name: "Yokai Art Museum (Maze Town)",
  location: "Tonosho Honmachi · 09:00–18:00 (last entry 17:30, closed Wed)",
  ticketLabel: "Official Calendar & Advance Web Tickets (Save ¥400)",
  description:
    "Four renovated historic buildings (01–04) tucked inside Maze Town, explored with a smartphone audio guide (~60–90 min). Adult ¥2,900 at the door or ¥2,500 advance online (hosts winter 'Yokai-mode' event in Dec; open Sun Dec 27, confirm calendar before going).",
  badgeLabel: "Spot",
};

const tamuraShrineEn: PlaceTranslation = {
  name: "Tamura Shrine (Sanuki Ichinomiya)",
  location:
    "10 min walk from Kotoden Ichinomiya Station (next stop from Busshozan)",
  description:
    "Sanuki Province's first shrine and a Hotokami favorite in Kagawa for colorful and seasonal goshuin. The stamp office typically closes around 16:30–17:00—visit before Busshozan Onsen.",
  badgeLabel: "Spot",
};

const saikojiTempleEn: PlaceTranslation = {
  name: "Saiko-ji Temple (Shodoshima No. 58)",
  location: "Tonosho Honmachi · Maze Town (1–2 min walk from Yokai Art Museum)",
  description:
    "Temple No. 58 of the Shodoshima 88 Pilgrimage, famed for its vermilion three-story pagoda right next to the Yokai Art Museum. Offers handwritten goshuin and intricate paper-cut (kirie) goshuin.",
  badgeLabel: "Spot",
};

const jinneinKanonjiEn: PlaceTranslation = {
  name: "Jinnein & Kannon-ji Temple (Shikoku No. 68 & 69)",
  location: "Next to Kotohiki Park (~5 min by taxi from JR Kanonji Station)",
  description:
    "A rare dual-pilgrimage precinct on the Shikoku 88 route where one temple office issues goshuin for both Temple No. 68 (Jinnein) and No. 69 (Kannon-ji), right beside Kotohiki Park.",
  badgeLabel: "Spot",
};

const takinomiyaTenmanguEn: PlaceTranslation = {
  name: "Takinomiya Tenmangu Shrine",
  location:
    "5 min walk from Kotoden Takinomiya Station (near Michi-no-Eki Takinomiya)",
  description:
    "Historic site of Sugawara no Michizane's residence as Governor of Sanuki, a 5 min walk from Michi-no-Eki Takinomiya (Ayagawa Lid ②); offers pre-written (kakioki) goshuin.",
  badgeLabel: "Spot",
};

const zenigataLookoutEn: PlaceTranslation = {
  name: "Kotohiki Park / Zenigata Sand Coin",
  location: "Zogahana Zenigata Observatory",
  description:
    "Overlook the giant Kan'ei Tsuho coin sand sculpture on Ariake Beach from Mt. Kotohiki Observatory.",
  badgeLabel: "Spot",
};

const kotohiraguEn: PlaceTranslation = {
  name: "Kotohira-gu Shrine (Konpira-san)",
  location: "Main Shrine (Gohon-gu)",
  description:
    "Climb 785 stone steps up from the Kotohira approach to the Main Shrine.",
  ticketLabel: "Treasure Hall & Combined Tickets",
  badgeLabel: "Spot",
};

const zentsujiTempleEn: PlaceTranslation = {
  name: "Sohonzan Zentsu-ji Temple",
  location: "Zentsu-ji Temple Grounds",
  description:
    "Enter through the South Great Gate (Nandaimon) to explore the Main Hall and Five-Story Pagoda.",
  ticketLabel: "Treasure Hall & Kaidan-meguri Tickets",
  badgeLabel: "Spot",
};

const naoshimaPavilionEn: PlaceTranslation = {
  name: "Naoshima Pavilion",
  location: "Next to Miyanoura Port",
  description:
    "Check out the white mesh art installation right beside Miyanoura Port upon arrival.",
  badgeLabel: "Spot",
};

const redPumpkinEn: PlaceTranslation = {
  name: "Red Pumpkin (Yayoi Kusama)",
  location: "Next to Miyanoura Port, Naoshima (Permanent outdoor work · Free)",
  description:
    "Yayoi Kusama's iconic Red Pumpkin stands 1 min from the Miyanoura ferry pier. Open year-round for free—step inside for photos, then walk ~2 min to Naoshima Pavilion and the Poké Lid.",
  badgeLabel: "Spot",
};

const marugameCastleEn: PlaceTranslation = {
  name: "Marugame Castle",
  location: "Around Marugame Castle Keep",
  description:
    "Admire the towering stone walls and original wooden keep; check access notices for Honmaru paving work before climbing.",
  ticketLabel: "Official Castle Keep Admission",
  badgeLabel: "Spot",
};

const busshozanOnsenEn: PlaceTranslation = {
  name: "Busshozan Onsen (Tenpyoyu)",
  location: "About 10 min walk from Kotoden Busshozan Station",
  description:
    "Weekdays 11:00–24:00 (last entry 23:00; closed Tuesdays), with indoor and open-air baths. Easy direct ride on the Kotoden Kotohira Line from Ritsurin-Koen Station.",
  ticketLabel: "Bathing Fees & Hours",
  badgeLabel: "Spot",
};

const ritsurinGardenEn: PlaceTranslation = {
  name: "Ritsurin Garden",
  location: "Takamatsu City · STARLUX Voucher Eligible (Dec 07:00–17:00)",
  description:
    "Special Place of Scenic Beauty; eligible for the STARLUX free-admission voucher. Easy walk right after dropping bags on Day 1 (open until 17:00 in December).",
  ticketLabel: "Ritsurin Garden Hours & Admission Info",
  badgeLabel: "Spot",
};

const hotelSunshineTakamatsuEn: PlaceTranslation = {
  name: "Hotel Sunshine Takamatsu",
  location: "About 1 min walk from JR Ritsurin Station",
  description: "Stay for 12/23–12/25.",
  badgeLabel: "Stay",
};

const bayResortShodoshimaEn: PlaceTranslation = {
  name: "Bay Resort Hotel Shodoshima",
  location: "Furue, Shodoshima · Near Sakate Port",
  description: "Stay for 12/25–12/27.",
  badgeLabel: "Stay",
};

const kotoriKotohiraEn: PlaceTranslation = {
  name: "Kotori Coworking & Hostel Kotohira",
  location:
    "Next to Kotohira-gu Approach · About 6 min walk from JR Kotohira Station",
  description: "Stay for 12/27–1/1.",
  badgeLabel: "Stay",
};

const edionYoumeTownEn: PlaceTranslation = {
  name: "youme Town Takamatsu (EDION Tax-Free Electronics + Large UNIQLO)",
  location:
    "Takamatsu City · 10:00–21:00 (Both Tax-Free · ~10 min walk from Kotoden Sanjo Station)",
  description:
    "South Bldg. 1F has tax-free EDION (appliances, electronics, beauty devices, Apple shop); East Bldg. 3F has one of Chugoku-Shikoku's largest tax-free UNIQLO stores (with UTme!); 1F also has KIDDY LAND carrying Slowpoke plushies. Note: UNIQLO at AEON MALL Takamatsu closed on 2026/2/28.",
  badgeLabel: "Spot",
};

const montbellTakamatsuEn: PlaceTranslation = {
  name: "AEON MALL Takamatsu (mont-bell + Workman Colors)",
  location:
    "Takamatsu City · 10:00–21:00 (mont-bell with Factory Outlet & Tax-Free)",
  description:
    "1F features mont-bell Takamatsu with a Factory Outlet and tax-free shopping, plus Workman Colors in the same mall. ~20 min by bus from JR Takamatsu Station Stop 9 or Kotoden Takamatsu-Chikko Station Stop 1; also has a HELLO CYCLING station.",
  badgeLabel: "Spot",
};

const kagawaChristmasMarketEn: PlaceTranslation = {
  name: "Kagawa Christmas Market 2026",
  location: "Takamatsu Port · Open during 12/23–12/25 of this trip",
  description:
    "2026/12/3–12/25 daily 15:00–21:00, illuminations at 17:00 (JST). Free entry, some activities charged separately; fireworks only on select dates—check official website.",
  ticketLabel: "Ice Skating Fees & Reservations",
  badgeLabel: "Spot",
};

const takayaShrineEn: PlaceTranslation = {
  name: "Takaya Shrine Main Sanctuary (Torii in the Sky)",
  location: "Kagawa · Kanonji City",
  description:
    "Mountaintop sanctuary atop Mt. Inazumi; check official shuttle and trail notices before visiting.",
  badgeLabel: "Spot",
};

const washuzanLookoutEn: PlaceTranslation = {
  name: "Mt. Washuzan Observatory",
  location: "Okayama · Kurashiki City (Okayama side of Seto Ohashi Bridge)",
  description:
    "Located on the Okayama side of the Seto Ohashi Bridge with panoramic views of the Seto Inland Sea.",
  badgeLabel: "Spot",
};

const chichibugahamaEn: PlaceTranslation = {
  name: "Chichibugahama Beach",
  location: "Kagawa · Mitoyo City",
  description:
    "Check low tide and sunset times in advance for mirror-like tidal pool reflections.",
  badgeLabel: "Spot",
};

const iinoYamaEn: PlaceTranslation = {
  name: "Mt. Iino (Sanuki Fuji)",
  location: "Kagawa · Marugame / Sakaide City",
  description:
    "Pin marks the summit. Known as 'Sanuki Fuji' for its conical shape; check the official map for trailheads.",
  badgeLabel: "Spot",
};

const ritsurinanEn: PlaceTranslation = {
  name: "Kagawa Bussankan Ritsurinan",
  location: "Takamatsu City (Next to Ritsurin Garden East Gate)",
  description:
    "Specialty shop for Kagawa souvenirs and 'Udon Prefecture × Slowpoke' collab goods, plus a 2026 Slowpoke Stamp Rally square stamp spot. Nov–Jan 09:00–17:00, open daily.",
  badgeLabel: "Spot",
};

const yashimaSummitEn: PlaceTranslation = {
  name: "Yashima (Summit / Yashimaru)",
  location: "Takamatsu City (Mt. Yashima Summit)",
  description:
    "Lava plateau and observation pavilion overlooking downtown Takamatsu and the Seto Inland Sea; 2026 Slowpoke Stamp Rally round stamp spot (closed Tuesdays).",
  badgeLabel: "Spot",
};

const angelRoadEn: PlaceTranslation = {
  name: "Angel Road",
  location: "Tonosho Town, Shodoshima",
  description:
    "Sandbar that appears twice a day at low tide, very close to Tonosho Port. Check the official tide chart beforehand.",
  badgeLabel: "Spot",
};

const kankakeiEn: PlaceTranslation = {
  name: "Kankakei Gorge (Ropeway Summit Station)",
  location: "Shodoshima · Winter 08:30–16:30 (every 12 min)",
  description:
    "One of Japan's three most scenic gorges. Winter hours (Dec 21–Mar 20): 08:30–16:30, adult ¥2,160 round-trip / ¥1,200 one-way. The summit station has a 2026 Slowpoke Stamp Rally round stamp spot (may suspend in high winds).",
  ticketLabel: "Kankakei Ropeway Winter Hours & Fares",
  badgeLabel: "Spot",
};

const twentyFourEyesEn: PlaceTranslation = {
  name: "Twenty-Four Eyes Movie Studio",
  location: "Shodoshima South Coast · 09:00–17:00 (Winter adult ¥850)",
  description:
    "Retro film-set village featuring a wooden Showa schoolhouse and indoor galleries, open daily in December. Great indoor-friendly bus backup if Kankakei Ropeway suspends due to high winds.",
  ticketLabel: "Official Hours & Admission",
  badgeLabel: "Spot",
};

const theatronEn: PlaceTranslation = {
  name: "Sanuki Outdoor Amphitheater Theatron",
  location: "Sanuki City (Inside Ogushi Nature Park)",
  description:
    "Ancient Greek-style open-air amphitheater overlooking the Seto Inland Sea inside Ogushi Nature Park; free to stroll on foot.",
  badgeLabel: "Spot",
};

const tsudaMatsubaraEn: PlaceTranslation = {
  name: "Michi-no-Eki Tsuda-no-Matsubara",
  location: "Sanuki City (Route 11)",
  description:
    "Roadside station inside Kinrin Prefectural Park; the local products center has a 2026 Slowpoke Stamp Rally round stamp spot (09:00–17:00, closed Jan 1).",
  badgeLabel: "Spot",
};

const sansyuIdutsuEn: PlaceTranslation = {
  name: "Sansyu Idutsu Yashiki",
  location: "Higashikagawa City (Hiketa)",
  description:
    "Historic Edo-period soy sauce merchant residence offering Wasanbon sugar-molding workshops; 2026 Slowpoke Stamp Rally round stamp spot (closed Wednesdays & year-end/New Year).",
  badgeLabel: "Spot",
};

const setoOhashiParkEn: PlaceTranslation = {
  name: "Seto Ohashi Commemorative Park",
  location: "Sakaide City",
  description:
    "Park at the foot of the Seto Ohashi Bridge featuring bridge exhibits and sea views (closed Mondays).",
  badgeLabel: "Spot",
};

const mannoNationalParkEn: PlaceTranslation = {
  name: "Sanuki Manno National Park",
  location: "Manno Town",
  description:
    "Lights come on around 16:30. The adult shuttle costs ¥500 one way and admission is ¥450. Taxi fares are separate. Traffic may delay shuttles. The park is closed Dec 29–Jan 1. The round Slowpoke Rally stamp is at the Central Information Center. Ask on arrival if stamping is available after dark.",
  badgeLabel: "Spot",
};

const unpenjiRopewayEn: PlaceTranslation = {
  name: "Unpenji Ropeway (Unpenji Summit Park)",
  location: "Kanonji City",
  description:
    "Ride the ropeway to the summit park and Sky Swing; open year-round. Base station has a 2026 Slowpoke Stamp Rally round stamp spot (round-trip adult ¥2,200).",
  badgeLabel: "Spot",
};

const marugamePlazaHotelEn: PlaceTranslation = {
  name: "Marugame Plaza Hotel (Slowpoke Room)",
  location: "Marugame City",
  description:
    "About 10 min walk from Marugame Castle; features 'Yadon no Oyado' Slowpoke-themed rooms and a 2026 Stamp Rally square stamp in the lobby for guests.",
  badgeLabel: "Spot",
};

const kotosankakuEn: PlaceTranslation = {
  name: "Kotohira Onsen Kotosankaku (Slowpoke Room)",
  location: "Kotohira Town",
  description:
    "Onsen ryokan about 5 min walk from the Kotohira-gu approach; features Japanese-Western 'Yadon no Oyado' Slowpoke-themed rooms and a 2026 Stamp Rally square stamp in the lobby for guests.",
  badgeLabel: "Spot",
};

const slowpokePostEn: PlaceTranslation = {
  name: "Slowpoke Postbox (Yadon no Post)",
  location: "In front of Takamatsu Central Post Office",
  description:
    "Great for photos or mailing postcards. Located outdoors—easy to spot when passing by.",
  badgeLabel: "Post",
};

const pokemonCenterPlaceEn: PlaceTranslation = {
  name: "Pokémon Center KAGAWA",
  location: "Marugamemachi Shopping Street",
  description: "Located on 1F of Marugamemachi Green East Building.",
  badgeLabel: "Spot",
};

const shikokuAquariumEn: PlaceTranslation = {
  name: "Shikoku Aquarium",
  location:
    "Utazu Rinkai Park · About 12 min walk from JR Utazu Station North Exit",
  description:
    "Official hours 09:00–18:00 (last entry 17:30), adult admission ¥2,600.",
  ticketLabel: "Official Tickets & Purchase Info",
  badgeLabel: "Aqua",
};

const shidojiEn: PlaceTranslation = {
  name: "Shido-ji Temple",
  location: "About 10 min walk from JR Shido Station",
  description:
    "Temple No. 86 of the Shikoku 88 Temple Pilgrimage, featuring a Five-Story Pagoda and Nio Gate.",
  badgeLabel: "Spot",
};

const takamatsuPortEn: PlaceTranslation = {
  name: "Takamatsu Port",
  location:
    "Naoshima & Shodoshima Ferry Terminals (~5 min walk from JR Takamatsu Station)",
  description:
    "[To Naoshima · Miyanoura Port Standard Ferry (50 min · ¥680 one-way / ¥1,360 round-trip)] 08:12, 10:14, 12:40, 15:35, 18:05\n[To Shodoshima · Tonosho Port Standard Ferry (60 min · ¥700 one-way / STARLUX voucher eligible)] 06:25, 07:20, 08:02, 09:00, 10:00, 10:40, 11:35, 12:45, 13:40, (15:10 weekday hazmat sailing—no passengers), 16:10, 17:20, 17:50, 18:50, 20:20",
  badgeLabel: "Port",
};

const miyanouraPortEn: PlaceTranslation = {
  name: "Miyanoura Port (Naoshima)",
  location: "Gateway Port of Naoshima · Ferry Pier to/from Takamatsu Port",
  description:
    "[Return to Takamatsu Port Standard Ferry (60 min · ¥680 one-way)] 07:00, 09:07, 11:30, 14:20, 17:00 (High-speed boat only at 06:45, 08:40, 19:45). Naoshima Pavilion and the manhole lid are right outside the pier.",
  badgeLabel: "Port",
};

const tonoshoPortEn: PlaceTranslation = {
  name: "Tonosho Port (Shodoshima)",
  location: "Shodoshima Ferry Gateway · Olive Bus Hub",
  description:
    "[Return to Takamatsu Port Standard Ferry (60 min · ¥700 one-way / STARLUX voucher eligible)] 06:36, 07:35, 08:35, 09:25, 10:20, 11:25, 12:20, 13:55, 14:45, 15:45, 16:30, 17:30, 18:40, 19:30, 20:10. Transfer to the hotel's reserved free shuttle bus or Shodoshima Olive Bus.",
  badgeLabel: "Port",
};

const marukinMuseumEn: PlaceTranslation = {
  name: "Marukin Soy Sauce Historical Museum",
  location: "Hishio-no-Sato (Soy Sauce Village) · Opens 09:00",
  description:
    "Museum housed in a historic gassho-zukuri wooden soy sauce brewery; closed for New Year holidays from 12/29.",
  ticketLabel: "Official Hours & Admission",
  badgeLabel: "Spot",
};

const oliveParkEn: PlaceTranslation = {
  name: "Shodoshima Olive Park",
  location: "Shodoshima South Coast · Roadside Station",
  description:
    "Greek windmill plaza with Seto Inland Sea views; includes a short uphill climb into the park.",
  badgeLabel: "Spot",
};

const sudaPortEn: PlaceTranslation = {
  name: "Suda Port",
  location: "Awashima Kisen Ferry Pier (~15 min to/from Awashima)",
  description:
    "Reached via Mitoyo City Community Bus (Takuma Line) from JR Takuma Station, then transfer to the Awashima Kisen ferry (~15 min one-way, cash only; check the official timetable before departure).",
  badgeLabel: "Port",
};

const chichuMuseumEn: PlaceTranslation = {
  name: "Chichu Art Museum",
  location: "Naoshima South Coast · Timed Reservation Required",
  description:
    "Subterranean museum designed by Tadao Ando; take the town bus from Miyanoura Port and transfer to the shuttle.",
  ticketLabel: "Official Tickets & Timed Entry",
  badgeLabel: "Spot",
};

const kotohiraAirportBusStopEn: PlaceTranslation = {
  name: "JR Kotohira Station · Airport Bus Stop",
  location: "In front of JR Kotohira Station · Kinku Bus",
  description:
    "Base for Days 5–9. On 1/1, take the 09:45 Kinku Bus arriving at Takamatsu Airport at 10:36.",
  badgeLabel: "Stn",
};

const takamatsuAirportArrivalEn: PlaceTranslation = {
  name: "Takamatsu Airport (Arrival)",
  location: `International Arrival ${bookedTrip.arrivalTime} · Limousine Bus at Stop 2`,
  description:
    "Arrive at Takamatsu Airport on 12/23 and board the Kotoden Limousine Bus at Stop 2 bound for 'Ritsurin-Koen-mae'.",
  badgeLabel: "Air",
};

const takamatsuAirportEn: PlaceTranslation = {
  name: "Takamatsu Airport",
  location: "Return International Flight Departure 13:20",
  description:
    "Take the 09:45 Kinku Bus arriving at the terminal at 10:36 for check-in.",
  badgeLabel: "Air",
};

export const dataEn: DataTranslationBundle = {
  lids: {
    takamatsu: {
      n: "Takamatsu City",
      loc: "Minami-Shinmachi Shopping Street",
    },
    sanuki: {
      n: "Sanuki City",
      loc: "JR Shido Station South Exit",
    },
    higashi: {
      n: "Higashikagawa City",
      loc: "Hito-no-Eki Sanbonmatsu",
    },
    miki: {
      n: "Miki Town",
      loc: "Miki Town Hall",
    },
    ayagawaNew: {
      n: "Ayagawa Town · Slowpoke Park",
      loc: "Yadon Park (Slowpoke Park)",
    },
    ayagawa: {
      n: "Ayagawa Town · Roadside Station",
      loc: "Michi-no-Eki Takinomiya",
    },
    manno: {
      n: "Manno Town",
      loc: "Karin-no-Oka Park",
    },
    kotohira: {
      n: "Kotohira Town",
      loc: "Along Kotohira-gu Approach",
    },
    zentsuji: {
      n: "Zentsuji City",
      loc: "Nandaimon-mae Nigiwai Plaza",
    },
    tadotsu: {
      n: "Tadotsu Town",
      loc: "Next to JR Tadotsu Station",
    },
    sakaide: {
      n: "Sakaide City",
      loc: "JR Sakaide Station South Exit",
    },
    utazu: {
      n: "Utazu Town",
      loc: "Utazu Rinkai Park",
    },
    marugame: {
      n: "Marugame City",
      loc: "Next to JR Marugame Station Bus Terminal",
    },
    mitoyo: {
      n: "Mitoyo City · Awashima",
      loc: "Awashima Maritime Museum Entrance",
    },
    kanonji: {
      n: "Kanonji City",
      loc: "Taishobashi Plaza / Next to JR Station",
    },
    tonosho: {
      n: "Tonosho Town",
      loc: "MeiRo no Machi (Maze Town)",
    },
    shodoshima: {
      n: "Shodoshima Town",
      loc: "Shodoshima Furusato Village",
    },
    naoshima: {
      n: "Naoshima Town",
      loc: "Next to Naoshima Pavilion",
    },
  },
  pokemonCenter: {
    name: "Pokémon Center KAGAWA",
    address: "Marugamemachi Green East Bldg. 1F, 8-23 Marugamemachi, Takamatsu",
    location: "Marugamemachi Shopping Street",
    description: "Located on 1F of Marugamemachi Green East Building.",
    badgeLabel: "Spot",
  },
  slowpokePost: slowpokePostEn,
  savedAttractions: [],
  days: [
    // D01
    {
      t: "Arrive in Takamatsu",
      bike: "Optional. Bike stations are available at Ritsurin Garden, Takamatsu Station Underground, Tamamo Park West, Marugamemachi, and Kawaramachi. Walking or riding Kotoden is plenty for today's shopping arcade route.",
      night: "Hotel Sunshine Takamatsu · 1 lid",
      h: "Stroll Ritsurin Garden first, then collect the Slowpoke icons & merch",
      sub: `Arrive at Takamatsu Airport at ${bookedTrip.arrivalTime} JST. Take the airport bus to drop bags near Ritsurin Garden, explore the garden before dusk with the STARLUX voucher, and head downtown in the evening for the Slowpoke Postbox, Pokémon Center, and Minami-Shinmachi manhole lid.`,
      transit: [
        "13:20–13:48｜Takamatsu Airport Stop 2 → Kotoden Limousine Bus to 'Ritsurin-Koen-mae' (STARLUX voucher) → ~10–12 min walk to drop bags",
        "14:15–16:00｜~12 min walk to Ritsurin Garden (STARLUX voucher · closes 17:00)",
        "16:00–18:00｜Kotoden Kotohira Line (Ritsurin-Koen → Kawaramachi, ~5 min) → Walk to Slowpoke Postbox, Pokémon Center (20:00), and Minami-Shinmachi lid",
        "18:15–20:30｜Bus from JR Takamatsu Station Stop 9 (~20 min) round-trip to AEON MALL Takamatsu (21:00) → Kotoden / JR back to hotel",
      ],
      stops: [
        {
          title: "Claim STARLUX Vouchers at Taichung International Airport",
          m: "Up to 3 hours before JX300 departure, show your passport and flight details at the STARLUX check-in counter, scan the QR code or tap NFC on your phone, log in, and complete the survey. Open the digital vouchers in Japan for redemption.",
          linkLabels: ["STARLUX Taichung–Takamatsu Voucher Campaign"],
        },
        {
          title: "Takamatsu Airport → Near Ritsurin Garden",
          place: takamatsuAirportArrivalEn,
          m: "On 12/23, board the Kotoden Limousine Bus at Airport Stop 2 (e.g., 13:20 departure). It stops at 'Ritsurin-Koen-mae' (~28 min) before continuing to Kawaramachi (13:55) and JR Takamatsu Station (14:10). Eligible for the STARLUX outbound airport bus voucher; if immigration or baggage takes longer, just catch the next bus.",
          linkLabels: ["Kotoden Bus｜Timetable to Takamatsu Station"],
        },
        {
          title: "Hotel Sunshine Takamatsu (Bag Drop)",
          place: hotelSunshineTakamatsuEn,
          m: "Drop off luggage upon arrival (~1 min walk from JR Ritsurin Station, ~12 min walk to Ritsurin Garden).",
          linkLabels: ["Hotel Website", "Directions"],
        },
        {
          title: "Ritsurin Garden",
          place: ritsurinGardenEn,
          m: "Day 1 has the most flexible schedule—right after dropping bags, use the STARLUX voucher for a 14:15–16:00 stroll before sunset (open 07:00–17:00 in December). If arrival runs late, shift it to an early 07:30 walk on Day 2.",
          linkLabels: ["Ritsurin Garden Admission Info", "Directions"],
        },
        {
          title: "Kagawa Bussankan Ritsurinan",
          place: ritsurinanEn,
          m: ritsurinanEn.description,
          linkLabels: ["Ritsurinan Website", "Directions"],
        },
        {
          title: "Tamamo Park (Takamatsu Castle Ruins)",
          place: tamamoParkEn,
          m: "Closes at 17:00 in December; if it's already near dusk after Ritsurin Garden, skip this and head straight to the Slowpoke Postbox and Pokémon Center.",
          linkLabels: ["Directions"],
        },
        {
          title: "Slowpoke Postbox (Yadon no Post)",
          place: slowpokePostEn,
          m: "On the way from Tamamo Park to Marugamemachi Shopping Street, stop in front of Takamatsu Central Post Office. Great for photos or mailing postcards—located outdoors and easy to spot.",
          linkLabels: ["Kagawa Tourism Info", "Directions"],
        },
        {
          title: "Pokémon Center KAGAWA",
          place: pokemonCenterPlaceEn,
          m: "Marugamemachi Green East Bldg. 1F, 8-23 Marugamemachi, Takamatsu; official hours are 10:00–20:00 daily.",
          linkLabels: ["Official Store Page", "Directions"],
        },
        {
          m: "Located in Minami-Shinmachi Shopping Street, near Kawaramachi Station.",
        },
        {
          title: "AEON MALL Takamatsu (mont-bell + Workman Colors)",
          place: montbellTakamatsuEn,
          m: "After downtown, take the bus to AEON MALL Takamatsu (open until 21:00) to hit both mont-bell (1F, with Factory Outlet & tax-free) and Workman Colors—ideal for picking up warm windproof layers before Shodoshima and the year-end cold front.",
          linkLabels: [
            "mont-bell Takamatsu Official Page",
            "Workman Kagawa Store Locator",
            "Directions",
          ],
        },
        {
          title: "Downtown Udon",
          m: "For daytime, try Matsushita Seimensho or Udon Baka Ichidai; for late night, check Tsurumaru or Shinpei Udon (verify daily hours). If visiting the Christmas Market, the Takamatsu Port venue stays open until 21:00.",
        },
        {
          title: "Kagawa Christmas Market 2026",
          place: kagawaChristmasMarketEn,
          m: kagawaChristmasMarketEn.description,
          linkLabels: ["Kagawa Christmas Market Website", "Directions"],
        },
        {
          title: "Yashima (Summit / Yashimaru)",
          place: yashimaSummitEn,
          m: yashimaSummitEn.description,
          linkLabels: ["Yashimaru Official Website", "Directions"],
        },
        {
          title: "Hotel Sunshine Takamatsu (Check-in)",
          place: hotelSunshineTakamatsuEn,
          m: "Return to Hotel Sunshine Takamatsu to rest.",
          linkLabels: ["Hotel Website", "Directions"],
        },
      ],
      tip: "Staying 12/23–25 at Hotel Sunshine Takamatsu (~1 min walk from JR Ritsurin Station, ~12 min walk to Ritsurin Garden), with easy access to both JR Kotoku Line and Kotoden.",
      field:
        "Recent traveler reports: famous downtown Takamatsu udon shops open early and close early; late-night udon spots are rare, so don't save all your udon meals for evening.",
    },
    // D02
    {
      t: "Eastern Sanuki Rail + Busshozan Onsen",
      bike: "Primarily rail. Shared bikes exist near Sanbonmatsu Station, but the lid is walkable. Shido, Miki, and Busshozan Onsen all connect cleanly on foot and by train.",
      night: "Hotel Sunshine Takamatsu · 3 lids",
      h: "Ride JR east for Eastern Sanuki lids, then soak at an onsen before Shodoshima",
      sub: "Take JR to Sanbonmatsu and Shido in the morning, switch to Kotoden for Miki Town in the afternoon, soak at Busshozan Onsen along the Kotoden Kotohira Line in the evening, and return to the hotel near Ritsurin Garden.",
      transit: [
        "08:42–09:50｜JR Ritsurin → JR Kotoku Line local train to Sanbonmatsu",
        "10:35–11:21｜JR Sanbonmatsu → JR Shido → 10 min walk to Shido-ji Temple",
        "12:30–13:40｜Kotoden Shido → Kawaramachi (~30 min) → Kotoden Nagao Line to Gakuen-dori (~25 min) → 10 min walk to Miki Town Hall (Kotoden 1-Day Pass ¥1,400 optional)",
        "14:30–18:30｜Gakuen-dori → Kawaramachi → Kotoden Kotohira Line to Sanjo Station (10 min walk) for youme Town Takamatsu (EDION + UNIQLO)",
        "18:30–21:20｜Sanjo Station → Busshozan Station (~5 min), 10 min walk to Busshozan Onsen → Kotoden back to Ritsurin-Koen Station & hotel",
      ],
      stops: [
        {
          title: "Hotel Sunshine Takamatsu (Departure)",
          place: hotelSunshineTakamatsuEn,
          m: "Depart from Hotel Sunshine Takamatsu and walk ~1 min to JR Ritsurin Station for the JR Kotoku Line eastbound.",
          linkLabels: ["Hotel Website", "Directions"],
        },
        {
          m: "Walk from JR Sanbonmatsu Station.",
        },
        {
          m: "Right outside JR Shido Station South Exit.",
        },
        {
          title: "Shido-ji Temple",
          place: shidojiEn,
          m: "About 10 min walk from JR Shido Station. After seeing the Five-Story Pagoda and Nio Gate, ride the Kotoden Shido Line back to Kawaramachi.",
          linkLabels: ["Temple Access", "Directions"],
        },
        {
          title: "Shido → Kawaramachi → Gakuen-dori",
          m: "Ride the Kotoden Shido Line back to Kawaramachi and transfer to the Nagao Line; leave a little buffer for the transfer.",
        },
        {
          m: "Walk from Gakuen-dori Station to Miki Town Hall.",
        },
        {
          title:
            "youme Town Takamatsu (EDION Tax-Free Electronics + Large UNIQLO)",
          place: edionYoumeTownEn,
          m: "After Miki Town, return to Kawaramachi and ride the Kotoden Kotohira Line to Sanjo Station (~10 min walk) to hit tax-free EDION (South 1F) and Chugoku-Shikoku's largest UNIQLO (East 3F, open until 21:00), then ride one stop south to Busshozan for the onsen.",
          linkLabels: [
            "EDION youme Town Takamatsu Page",
            "UNIQLO youme Town Takamatsu Locator",
            "Directions",
          ],
        },
        {
          title: "Busshozan Onsen (Tenpyoyu)",
          place: busshozanOnsenEn,
          m: "Ride the Kotoden Kotohira Line to Busshozan Station (~10 min walk) for a relaxing soak before tomorrow's Naoshima and Shodoshima legs. Open until 24:00 (last entry 23:00) on Thursday 12/24; take Kotoden back to the hotel afterward.",
          linkLabels: ["Busshozan Onsen Website", "Directions"],
        },
        {
          title: "Tamura Shrine (Sanuki Ichinomiya)",
          place: tamuraShrineEn,
          m: tamuraShrineEn.description,
          linkLabels: ["Tamura Shrine Website", "Directions"],
        },
        {
          title: "Sansyu Idutsu Yashiki",
          place: sansyuIdutsuEn,
          m: sansyuIdutsuEn.description,
          linkLabels: ["Sansyu Idutsu Yashiki Website", "Directions"],
        },
        {
          title: "Michi-no-Eki Tsuda-no-Matsubara",
          place: tsudaMatsubaraEn,
          m: tsudaMatsubaraEn.description,
          linkLabels: ["Tsuda-no-Matsubara Website", "Directions"],
        },
        {
          title: "Sanuki Outdoor Amphitheater Theatron",
          place: theatronEn,
          m: theatronEn.description,
          linkLabels: ["Sanuki City Tourism", "Directions"],
        },
        {
          title: "Hotel Sunshine Takamatsu (Staying Over)",
          place: hotelSunshineTakamatsuEn,
          m: "Return to Hotel Sunshine Takamatsu to rest.",
          linkLabels: ["Hotel Website", "Directions"],
        },
      ],
      tip: "Busshozan Onsen is closed every Tuesday, so it operates normally on Thursday 12/24. The Kotoden Kotohira Line from Kawaramachi passes Ritsurin-Koen Station on the way to Busshozan, making it easy to drop shopping bags at the hotel first.",
    },
    // D03
    {
      t: "Naoshima + Ferry to Shodoshima",
      bike: "Use island buses and shuttles on Naoshima in the morning, then ferry to Shodoshima and transfer by hotel shuttle or Olive Bus—100% public transit.",
      night: "Bay Resort Hotel Shodoshima · 1 lid",
      h: "Explore Naoshima in the morning, then ferry from Takamatsu to Bay Resort Hotel Shodoshima",
      sub: "Tentative plan: collect the Naoshima lid and visit Chichu Art Museum, then transfer in Takamatsu for Tonosho. Confirm the museum slot and 17:15 hotel shuttle first.",
      transit: [
        "07:20–07:50｜Check out → 1 stop from JR Ritsurin to JR Takamatsu (~5 min) → 5 min walk to Takamatsu Port to store luggage (or courier to Kotohira)",
        "08:12–09:02｜Takamatsu Port → Miyanoura Port (Shikoku Kisen standard ferry, 50 min · ¥1,360 round-trip cash)",
        "10:30–11:00 entry (tentative)｜Chichu Art Museum; return on the 13:15 shuttle and 13:26 town bus to arrive at Miyanoura at 13:41",
        "14:20–15:20｜Miyanoura Port → Takamatsu Port (standard ferry 60 min) → Retrieve stored luggage",
        "16:10–17:10｜Takamatsu Port → Tonosho Port (Shikoku Ferry standard ferry 60 min · STARLUX voucher; backup 17:20)",
        "17:15–17:50｜Tentative hotel shuttle (ferry arrives at 17:10; confirm the five-minute transfer with the hotel)",
      ],
      stops: [
        {
          title: "Hotel Sunshine Takamatsu (Check-out)",
          place: hotelSunshineTakamatsuEn,
          m: "Check out in the morning and take Kotoden or JR to Takamatsu Port / JR Takamatsu Station to store large luggage.",
          linkLabels: ["Hotel Website", "Directions"],
        },
        {
          title: "Takamatsu Port (Luggage Storage · 08:12 to Naoshima)",
          place: takamatsuPortEn,
          m: "Store large bags in lockers at Takamatsu Port or JR Takamatsu Station. Board the 08:12 Shikoku Kisen standard ferry (arrives Miyanoura 09:02; adult ¥680 one-way, ¥1,360 round-trip—tickets are first-come, first-served, so arrive early). High-speed boats cost ¥1,590 one-way with very few sailings; stick to the standard ferry both ways.",
          linkLabels: ["Shikoku Kisen｜Takamatsu–Miyanoura Schedule & Fares"],
        },
        {
          title: "Miyanoura Port (Naoshima)",
          place: miyanouraPortEn,
          m: "Arrive at Miyanoura Port at 09:02; return on the 14:20 standard ferry (arrives Takamatsu Port 15:20; other sailings at 11:30 and 17:00).",
          linkLabels: ["Shikoku Kisen｜Takamatsu–Miyanoura Schedule & Fares"],
        },
        {
          title: redPumpkinEn.name,
          place: redPumpkinEn,
          m: "Just 1 min from the ferry pier—Yayoi Kusama's permanent outdoor Red Pumpkin is free to visit and enter for photos, only ~2 min on foot from Naoshima Pavilion and the Poké Lid.",
          linkLabels: ["Setouchi Triennale Artwork Page", "Directions"],
        },
        {
          title: "Naoshima Pavilion",
          place: naoshimaPavilionEn,
          m: naoshimaPavilionEn.description,
        },
        {
          m: "Collect the manhole lid right next to Naoshima Pavilion.",
        },
        {
          title: "Chichu Art Museum",
          place: chichuMuseumEn,
          m: "Aim for a 10:30–11:00 entry slot. Take the town bus to Tsutsuji-so and transfer to the free museum shuttle. For the return, aim for the 13:15 museum shuttle and the 13:26 town bus to reach Miyanoura Port at 13:41.",
          linkLabels: [
            "Chichu Art Museum Booking",
            "Naoshima Town Bus Timetable",
            "Benesse Museum Shuttle Timetable",
          ],
        },
        {
          title:
            "Takamatsu Port (15:20 Return & Bag Pickup · 16:10 to Tonosho)",
          place: takamatsuPortEn,
          m: "Depart Miyanoura at 14:20 → arrive Takamatsu Port at 15:20. Pick up stored luggage, walk to the Shodoshima ferry pier, and board the 16:10 standard ferry to Tonosho Port (arrives 17:10, STARLUX voucher; note the weekday 15:10 sailing carries hazardous cargo and is closed to passengers; backup 17:20).",
          linkLabels: ["Shodoshima Ferry Schedule & Fares"],
        },
        {
          title: "Tonosho Port (Shodoshima) (17:10 Arrival)",
          place: tonoshoPortEn,
          m: "The 16:10 ferry arrives at 17:10, five minutes before the 17:15 hotel shuttle. Before 18:00 on Dec 24, give the hotel your sailing and arrival time and confirm the transfer. If arriving later or missing the shuttle, confirm an Olive Bus departure or book a taxi.",
          linkLabels: ["Official Ferry Schedule & Fares"],
        },
        {
          title: "Bay Resort Hotel Shodoshima (Check-in)",
          place: bayResortShodoshimaEn,
          m: "Stay two nights (12/25–12/27) at Bay Resort Hotel Shodoshima. The Olive Bus 'Bay Resort Hotel-mae' stop is right outside, so you can explore the island light by bus tomorrow.",
          linkLabels: ["Hotel Website & Shuttle", "Directions"],
        },
      ],
      tip: "If you miss the 16:10 ferry, the 17:20 sailing reaches Tonosho at 18:20. Arrange an onward bus or taxi first. The weekday 15:10 sailing carries hazardous cargo and is closed to passengers.",
    },
    // D04
    {
      t: "Shodoshima Bus ① Kankakei + Olive Park + Shodoshima Lid",
      bike: "Switched from cycling to public transit due to the late-December cold front. Use the Shodoshima Olive Bus 1-Day Pass (¥1,600, includes Town Bus Mito-Nishi Line); Kusakabe Port ↔ Kountei uses the Town Bus Kankakei Line (cash) or a short taxi.",
      night: "Bay Resort Hotel Shodoshima · 1 lid",
      h: "Kankakei Ropeway → Olive Park → Furusato Village for Shodoshima Lid",
      sub: "Staying two nights lets you travel light from the 'Bay Resort Hotel-mae' bus stop right outside: ride the Kankakei Ropeway in the morning, warm up with indoor lunch at Olive Park, and transfer at Ikeda Port to collect the Shodoshima Town lid.",
      transit: [
        "09:00–10:15｜'Bay Resort Hotel-mae' Sakate Line (~15 min) → Kusakabe Port → Town Bus Kankakei Line (~12 min, cash—not covered by 1-Day Pass; or taxi 10–15 min ~¥1,200–1,500) → Kountei",
        "10:15–12:00｜Kankakei Ropeway round-trip to summit (winter 08:30–16:30, every 12 min, adult ¥2,160) → Town Bus back to Kusakabe Port",
        "12:15–13:45｜Kusakabe Port → Sakate Line (~5 min) → Shodoshima Olive Park (windmill plaza + indoor lunch to warm up)",
        "14:00–15:30｜Olive Park → Sakate Line (~10 min) → Ikeda Port → Town Bus Mito-Nishi Line (~15–20 min, 1–2 hr headways, covered by 1-Day Pass; or ~5 min taxi) → Furusato Village lid",
        "15:30–17:00｜Return to Ikeda Port → Sakate Line back to 'Bay Resort Hotel-mae' (optional stop at nearby Marukin Soy Sauce Museum before 16:00)",
      ],
      stops: [
        {
          title: "Bay Resort Hotel Shodoshima (Light Departure)",
          place: bayResortShodoshimaEn,
          m: "Leave big bags at the hotel and board the Shodoshima Olive Bus Sakate Line right outside at 'Bay Resort Hotel-mae' (~15 min to Kusakabe Port). Buy the Olive Bus 1-Day Pass (¥1,600; covers Olive Bus routes + Town Bus Mito-Nishi Line).",
          linkLabels: [
            "Hotel Website & Shuttle",
            "Shodoshima Olive Bus Timetables",
            "Directions",
          ],
        },
        {
          title: "Kankakei Gorge (Ropeway Summit Station)",
          place: kankakeiEn,
          m: "From Kusakabe Port, transfer to the Town Bus Kankakei Line (~12 min, daily Dec–Mar, not covered by the 1-Day Pass; fallback taxi ~10–15 min, ¥1,200–1,500) to Kountei, then ride the winter ropeway (08:30–16:30, every 12 min, adult ¥2,160 round-trip) for gorge views and the 2026 Slowpoke stamp before heading back down to Kusakabe Port.",
          linkLabels: [
            "Kankakei Ropeway Website",
            "Olive Bus / Town Bus Timetables",
            "Directions",
          ],
        },
        {
          title: "Shodoshima Olive Park",
          place: oliveParkEn,
          m: "Ride the Sakate Line ~5 min from Kusakabe Port to visit the Greek windmill plaza and warm up over indoor lunch out of the winter wind.",
          linkLabels: ["Directions"],
        },
        {
          m: "Take the Sakate Line from Olive Park to Ikeda Port (~10 min), then transfer to the Town Bus Mito-Nishi Line (~15–20 min, 1–2 hr headways, covered by the Olive Bus 1-Day Pass; or take a ~5 min taxi from Ikeda Port) to Michi-no-Eki Shodoshima Furusato Village for Lid #6. Note: the Sakate Line does not stop at Furusato Village directly.",
        },
        {
          title: "Hishio-no-Sato · Marukin Soy Sauce Historical Museum",
          place: marukinMuseumEn,
          m: "Located near the hotel along the Sakate Line (open 09:00–16:00; open normally on 12/26, closed for New Year from 12/29). Easy afternoon add-on or indoor stop if Kankakei Ropeway is suspended.",
        },
        {
          title: "Twenty-Four Eyes Movie Studio",
          place: twentyFourEyesEn,
          m: "High-wind backup: if strong winter winds suspend the Kankakei Ropeway, take the bus to this indoor-friendly wooden schoolhouse & gallery complex (09:00–17:00, winter adult ¥850) paired with Marukin Museum and the Furusato Village lid.",
          linkLabels: ["Twenty-Four Eyes Movie Studio Website", "Directions"],
        },
        {
          title: "Bay Resort Hotel Shodoshima (Staying Over)",
          place: bayResortShodoshimaEn,
          m: "Return via Ikeda Port on the Sakate Line to 'Bay Resort Hotel-mae' for an onsen soak and dinner.",
          linkLabels: ["Hotel Website & Shuttle", "Directions"],
        },
      ],
      tip: "The ¥1,600 Olive Bus 1-Day Pass covers the Sakate Line and Town Bus Mito-Nishi Line, but NOT the Town Bus Kankakei Line (bring cash or take a taxi from Kusakabe Port). Check Kankakei Ropeway wind notices in the morning; if suspended, switch to Marukin Museum + Twenty-Four Eyes Movie Studio + Furusato Village lid.",
    },
    // D05
    {
      t: "Shodoshima Bus ② Tonosho Lid + Yokai Art Museum → Kotohira",
      bike: "Check out and take the hotel's reserved free shuttle (or Sakate Line) to Tonosho Port to store bags, then ride the Sakate Line ~8 min to Tonosho Honmachi for the lid, Yokai Art Museum, and Maze Town—zero cycling needed.",
      night: "Kotori Coworking & Hostel Kotohira · 1 lid",
      h: "Check out, collect Tonosho lid & visit Yokai Art Museum, then ferry to Takamatsu & JR Kotohira",
      sub: "After check-out, store bags at Tonosho Port and ride the bus light to Tonosho Honmachi for Shodoshima's second Poké Lid, the Yokai Art Museum (Buildings 01–04) in Maze Town, and Dofuchi Strait. Have lunch by the port, then ferry to Takamatsu and ride JR to Kotohira for 5 nights.",
      transit: [
        "08:30–09:05｜Check out → Reserved free hotel shuttle #1 (08:30 → 09:05; backup 08:43 Sakate Line) to Tonosho Port to store luggage",
        "09:30–12:15｜Tonosho Port → Sakate Line (~5–8 min) → Tonosho Honmachi lid → Visit Yokai Art Museum (Buildings 01–04, ~60–90 min) & walk Maze Town / Dofuchi Strait",
        "12:15–13:30｜Sakate Line back to Tonosho Port (~8 min) → Pick up luggage & lunch near the port (or take the 14:45 ferry for a more relaxed pace)",
        "13:55–14:55 (or 14:45–15:45)｜Tonosho Port → Takamatsu Port (Shikoku Ferry standard ferry 60 min · STARLUX voucher; backup 15:45→16:45)",
        "15:13–16:12｜JR Takamatsu → transfer at Tadotsu → JR Kotohira (direct train at 16:25) → 6 min walk to check in",
      ],
      stops: [
        {
          title: "Bay Resort Hotel Shodoshima (Check-out)",
          place: bayResortShodoshimaEn,
          m: "Check out in the morning and board the reserved free hotel drop-off shuttle #1 (08:30 → 09:05 to Tonosho Port), or take the 08:43 Sakate Line from 'Bay Resort Hotel-mae' outside.",
          linkLabels: [
            "Hotel Website & Shuttle",
            "Shodoshima Olive Bus Timetables",
            "Directions",
          ],
        },
        {
          title: "Tonosho Port (Shodoshima) (Luggage Storage)",
          place: tonoshoPortEn,
          m: "Store bags in lockers at Tonosho Port terminal (even lighter if large suitcases were couriered ahead to Kotohira), then ride the Sakate Line ~8 min to Tonosho Honmachi.",
          linkLabels: [
            "Shodoshima Olive Bus Timetables",
            "Official Ferry Schedule & Fares",
          ],
        },
        {
          m: "The Sakate Line stops directly at 'Tonosho Honmachi'—walk right into Maze Town for Shodoshima's second lid (7/18 total).",
        },
        {
          title: yokaiMuseumEn.name,
          place: yokaiMuseumEn,
          m: "Right inside Maze Town (~2 min walk from the lid), spanning 4 historic buildings (01–04) with smartphone audio guide (~60–90 min) — ideal warm indoor galleries for winter. Open 09:00–18:00 (closed Wed; open Sun Dec 27). Advance web tickets save ¥400 (¥2,500 vs ¥2,900 at the door).",
          linkLabels: ["Yokai Art Museum Official Site (MeiPAM)", "Directions"],
        },
        {
          title: "Maze Town, Dofuchi Strait & Lunch in Tonosho",
          place: dofuchiStraitEn,
          m: "After the Yokai Art Museum, stroll past the world's narrowest strait, then ride the bus (~8 min) back to Tonosho Port and enjoy lunch around Tonosho Honmachi or the port.",
          linkLabels: ["Tonosho Town Guide"],
        },
        {
          title: saikojiTempleEn.name,
          place: saikojiTempleEn,
          m: saikojiTempleEn.description,
          linkLabels: ["Shodoshima 88 Pilgrimage Official Site", "Directions"],
        },
        {
          title: "Angel Road",
          place: angelRoadEn,
          m: angelRoadEn.description,
          linkLabels: ["Tonosho Town Official Info", "Directions"],
        },
        {
          title: "Tonosho Port (Shodoshima) (13:55 or 14:45 to Takamatsu)",
          place: tonoshoPortEn,
          m: "Retrieve your bags and board the 13:55 (arrives 14:55) or 14:45 (arrives 15:45) standard ferry back to Takamatsu Port (regular adult fare ¥700; using STARLUX return voucher; backup 15:45→16:45).",
          linkLabels: ["Official Ferry Schedule & Fares"],
        },
        {
          title: "Takamatsu Port (Transfer to JR for Kotohira)",
          place: takamatsuPortEn,
          m: "Walk ~5 min from Takamatsu Port to JR Takamatsu Station and take the 15:13 Rapid Sunport and transfer at Tadotsu for Kotohira. Direct trains leave at 16:25 and 17:25.",
          linkLabels: ["JR Shikoku Timetables"],
        },
        {
          title: "Kotori Coworking & Hostel Kotohira (Check-in)",
          place: kotoriKotohiraEn,
          m: "Walk ~6 min from JR Kotohira Station to check in for a 5-night stay (12/27–1/1).",
          linkLabels: [
            "Hotel Website",
            "Directions",
            "Dec 27 Kotosan Bus Timetable",
          ],
        },
      ],
      tip: "Reserve the free hotel drop-off shuttle #1 (08:30 → 09:05 to Tonosho Port) by 18:00 the day before; backup is the 08:43 Sakate Line right outside. Take the 13:55 ferry for a relaxed arrival in Kotohira—or catch the 17:35/18:10 shuttle from JR Kotohira Station for an early visit to Manno Park lights (20:00 return shuttle arrives 20:27).",
    },
    // D06
    {
      t: "Awashima + Kanonji + Manno Park Lights",
      bike: "Travel by JR, community bus and ferry during the day. Take a pre-booked taxi to both Manno parks and the shuttle back to Kotohira.",
      night: "Kotori Coworking & Hostel Kotohira · 3 lids",
      h: "Take the early ferry to Awashima, then collect the Manno lid and see the lights",
      sub: "Take the early ferry to Awashima. Stop in Kanonji if connections allow, then take a taxi from Kotohira to Karin-no-Oka Park and Sanuki Manno National Park.",
      transit: [
        "Morning｜JR Kotohira via Tadotsu to JR Takuma; pick a train that connects to the 07:59 bus",
        "07:59–08:16｜Takuma Line: JR Takuma Station → Suda bus stop, then walk to the port",
        "09:10–09:25 / 11:15–11:30｜Suda Port → Awashima / Awashima → Suda Port",
        "11:40–11:59｜Takuma Line: Suda bus stop → JR Takuma Station, then take JR to Kanonji",
        "Afternoon｜Collect the Kanonji lid and take JR back to Kotohira to meet the taxi",
        "Around 16:00｜Pre-booked taxi from JR Kotohira Station via Karin-no-Oka Park for the lid, then on to Sanuki Manno National Park",
        "Evening｜Walk through the Manno Park winter illuminations",
        "18:55–19:22｜Manno Park → JR Kotohira Station (later shuttle: 19:40 → 20:07)",
      ],
      stops: [
        {
          title: "Kotori Coworking & Hostel Kotohira (Departure)",
          place: kotoriKotohiraEn,
          m: "Depart from Kotori Coworking & Hostel Kotohira for the station.",
          linkLabels: ["Hotel Website", "Directions"],
        },
        {
          title: "JR Kotohira → JR Takuma → Suda Port",
          place: sudaPortEn,
          m: "Pick a JR train that connects to the 07:59 bus at Takuma. If that connection does not work, book a taxi from JR Takuma Station to Suda Port and leave time to buy tickets and board.",
          linkLabels: [
            "Mitoyo Takuma Line Timetable",
            "Awashima Kisen Ferry",
            "JR Shikoku Timetables",
          ],
        },
        {
          attraction: "Awashima Maritime Museum",
          m: "Walk ~5 min from Awashima Port to Awashima Maritime Museum. Collect the lid, admire the historic wooden nautical school building, and walk back to the pier.",
        },
        {
          title: "Suda Port → JR Takuma → JR Kanonji",
          m: "If the return community bus doesn't line up with the ferry, call a taxi from Suda Port to Takuma Station.",
        },
        {
          m: "In front of Taishobashi Plaza, ~1 min walk from JR Kanonji Station.",
        },
        {
          title: "Kotohiki Park / Zenigata Sand Coin",
          place: zenigataLookoutEn,
          m: "If return connections allow, take a taxi from Kanonji Station up to the observatory, then ride JR via Tadotsu back to Kotohira.",
        },
        {
          title: jinneinKanonjiEn.name,
          place: jinneinKanonjiEn,
          m: jinneinKanonjiEn.description,
          linkLabels: ["Kagawa Tourism Guide", "Directions"],
        },
        {
          title: "Chichibugahama Beach",
          place: chichibugahamaEn,
          m: chichibugahamaEn.description,
          linkLabels: ["Chichibugahama Official Info", "Directions"],
        },
        {
          title: "Takaya Shrine Main Sanctuary (Torii in the Sky)",
          place: takayaShrineEn,
          m: takayaShrineEn.description,
          linkLabels: ["Kanonji City Official Notice", "Directions"],
        },
        {
          title: "Unpenji Ropeway (Unpenji Summit Park)",
          place: unpenjiRopewayEn,
          m: unpenjiRopewayEn.description,
          linkLabels: ["Unpenji Ropeway Website", "Directions"],
        },
        {
          m: "Move this stop to Dec 28 because the park closes Dec 29–Jan 3. Check which entrance to use, and ask the taxi to wait while you photograph the lid before continuing to Sanuki Manno National Park.",
        },
        {
          title: "Sanuki Manno National Park | Winter Fantasy",
          place: mannoNationalParkEn,
          m: mannoNationalParkEn.description,
          linkLabels: [
            "Manno Park Winter Lights",
            "Dec 28 Kotosan Bus Timetable",
            "Directions",
          ],
        },
        {
          title: "Kotori Coworking & Hostel Kotohira (Staying Over)",
          place: kotoriKotohiraEn,
          m: "After the lights, take the shuttle back to JR Kotohira Station and walk to the hostel.",
          linkLabels: ["Hotel Website", "Directions"],
        },
      ],
      tip: "If you miss the 09:10 ferry, take the 10:50 outbound and 14:30 return, and move the Kanonji lid to Dec 29. If running late, prioritize the Manno lid and park lights.",
      field:
        "Traveler note: Takaya Shrine's Torii-in-the-Sky shuttle has strict capacity limits, sells out early on peak days, and may close for roadwork or seasonal schedules—treated as optional here. Chichibugahama also requires tide alignment and booked return transport, so it's listed as an alternative.",
    },
    // D07
    {
      t: "Zentsuji + Tadotsu + Marugame",
      bike: "Link south-to-north along the JR line; every stop is walkable from its station.",
      night: "Kotori Coworking & Hostel Kotohira · 3 lids",
      h: "Visit Zentsu-ji Temple & famous udon, Tadotsu, and Marugame Castle",
      sub: "Ride JR one stop from Kotohira to Zentsuji for the grand temple and famous udon, then collect Tadotsu and Marugame in the afternoon before returning to Kotohira.",
      transit: [
        "09:00–09:06｜JR Kotohira → JR Zentsuji (JR Dosan Line 6 min) → 18 min walk to Nandaimon & Sohonzan Zentsu-ji",
        "11:00–12:30｜20 min walk (or 5 min taxi) round-trip to Nagata in Kanoka (optional · open Tuesdays)",
        "12:45–13:15｜JR Zentsuji → JR Tadotsu (7 min) → JR Marugame (5 min; Marugame Castle 12–15 min walk)",
        "15:30–16:00｜JR Marugame → JR Kotohira (JR Yosan / Dosan Line ~25–30 min)",
      ],
      stops: [
        {
          title: "Kotori Coworking & Hostel Kotohira (Departure)",
          place: kotoriKotohiraEn,
          m: "Depart from Kotori Coworking & Hostel Kotohira for the station.",
          linkLabels: ["Hotel Website", "Directions"],
        },
        {
          title: "JR Kotohira → JR Zentsuji",
          m: "Only ~6 min by train from JR Kotohira to JR Zentsuji. The manhole lid is an ~18 min walk from the station (the former municipal bus was discontinued at the end of March 2024).",
        },
        {
          m: "Collect the lid at Nandaimon-mae Nigiwai Plaza.",
        },
        {
          title: "Sohonzan Zentsu-ji Temple",
          place: zentsujiTempleEn,
          m: "Enter through the South Great Gate next to the lid to stroll past the Main Hall and Five-Story Pagoda, then walk or take a short taxi to the udon shop or back to the JR station.",
          linkLabels: ["Kagawa Tourism Info"],
        },
        {
          title: "Kamaage Udon Nagata in Kanoka",
          m: "Open 09:00–15:00 (closed Wed & Thu), with year-end closure starting 12/30; Tuesday 12/29 is open—arrive before noon if possible.",
          linkLabels: ["Nagata in Kanoka｜Year-End Holiday Notice"],
        },
        {
          m: "Collect the lid next to JR Tadotsu Station; check out the steam locomotive on display north of the station while waiting for the train.",
        },
        {
          m: "Next to the JR Marugame Station Bus Terminal.",
        },
        {
          title: "Marugame Castle",
          place: marugameCastleEn,
          m: "Walk from Marugame Station to see the stone walls and castle keep. Honmaru paving work begins in December 2026—check access notices on the day, then take JR back to Kotohira.",
          linkLabels: ["Marugame City Construction Notice", "Directions"],
        },
        {
          title: "Marugame Plaza Hotel (Slowpoke Room)",
          place: marugamePlazaHotelEn,
          m: marugamePlazaHotelEn.description,
          linkLabels: ["Marugame Plaza Hotel Website", "Directions"],
        },
        {
          title: "Mt. Iino (Sanuki Fuji)",
          place: iinoYamaEn,
          m: iinoYamaEn.description,
          linkLabels: ["Marugame City Official Trail Map", "Directions"],
        },
        {
          title: "Kotori Coworking & Hostel Kotohira (Staying Over)",
          place: kotoriKotohiraEn,
          m: "Take JR back to Kotori Coworking & Hostel Kotohira to rest.",
          linkLabels: ["Hotel Website", "Directions"],
        },
      ],
      tip: "Zentsuji, Tadotsu and Marugame share the same rail corridor. If you missed the Kanonji lid on Dec 28, make a JR round trip from Tadotsu and shorten the Marugame stop.",
    },
    // D08
    {
      t: "Ayagawa + Kotohira-gu (Daytime)",
      bike: "Take Kotoden and walk in Ayagawa. Back in Kotohira, walk to the shrine.",
      night: "Kotori Coworking & Hostel Kotohira · 3 lids",
      h: "Visit Ayagawa and Takinomiya, then see Kotohira-gu in daylight",
      sub: "Take Kotoden to Ayagawa and Takinomiya for two lids. Return to Kotohira for the town lid and a daytime walk up to the main shrine.",
      transit: [
        "10:30–11:05｜3 min walk to Kotoden Kotohira Station → Kotoden Kotohira Line to Ayagawa (~25 min) → 5 min walk to Slowpoke Park",
        "12:30–14:15｜1.5 km walk (or 1 Kotoden stop) to Michi-no-Eki Takinomiya → Kotoden Takinomiya back to Kotoden Kotohira (~22 min)",
        "14:30–17:00｜Walk to Kotohira lid (60 m from hostel) + daytime stroll along Kotohira-gu approach and Main Shrine",
      ],
      stops: [
        {
          title: "Kotori Coworking & Hostel Kotohira (Departure)",
          place: kotoriKotohiraEn,
          m: "Walk from the hostel to Kotoden Kotohira Station and take the Kotohira Line to Ayagawa.",
          linkLabels: ["Hotel Website", "Directions"],
        },
        {
          attraction: "Slowpoke Park (Yadon Park)",
          m: "Ride the Kotoden Kotohira Line ~25 min from Kotoden Kotohira to Ayagawa Station, enjoy the Slowpoke playground equipment and lid, then walk ~1.5 km to Michi-no-Eki Takinomiya.",
        },
        {
          attraction: "Michi-no-Eki Takinomiya",
          m: "Collect the second Ayagawa lid at Michi-no-Eki Takinomiya, then ride the Kotoden Kotohira Line from Takinomiya Station back to Kotohira.",
        },
        {
          m: "Back in Kotohira, collect the lid along the Kotohira-gu approach.",
        },
        {
          title: "Kotohira-gu Shrine (Daytime Visit)",
          place: kotohiraguEn,
          m: "Explore the approach shops, mountain views, and Treasure Hall in daylight—or test-climb the 785 steps to the Main Shrine—so you can travel light and enjoy the New Year's Eve festival and Hatsumode atmosphere on 12/31 night.",
          linkLabels: ["Kotohira-gu Visitor Guide"],
        },
        {
          title: takinomiyaTenmanguEn.name,
          place: takinomiyaTenmanguEn,
          m: takinomiyaTenmanguEn.description,
          linkLabels: ["Takinomiya Tenmangu Website", "Directions"],
        },
        {
          title: "Kotohira Onsen Kotosankaku (Slowpoke Room)",
          place: kotosankakuEn,
          m: kotosankakuEn.description,
          linkLabels: ["Kotohira Onsen Kotosankaku Website", "Directions"],
        },
        {
          title: "Kotori Coworking & Hostel Kotohira (Staying Over)",
          place: kotoriKotohiraEn,
          m: "Walk back to Kotori Coworking & Hostel Kotohira to rest.",
          linkLabels: ["Hotel Website", "Directions"],
        },
      ],
      tip: "Visiting Kotohira-gu in daylight lets you see the stone steps clearly and visit daytime souvenir shops and the Treasure Hall, making New Year's Eve much smoother.",
    },
    // D09
    {
      t: "Shikoku Aquarium + Sakaide + Kotohira-gu New Year's Eve",
      bike: "About 12 min walk from Utazu Station to the aquarium; Sakaide lid is right outside the station. Return to Kotohira early to rest, then walk up to the Main Shrine at night.",
      night: "Kotori Coworking & Hostel Kotohira · 2 lids",
      h: "Relaxed daytime aquarium & Sakaide finale, then New Year's Eve at Kotohira-gu",
      sub: "Keep daytime light with just Utazu and Sakaide to save energy, return to Kotohira for a nap and dinner, then walk up lightly to Kotohira-gu for New Year's Eve.",
      transit: [
        "08:06–09:03｜JR Kotohira → transfer at Tadotsu → JR Utazu → 12 min walk from North Exit for lid + Shikoku Aquarium (09:30–11:30)",
        "12:30–13:00｜JR Utazu → JR Sakaide (5 min) → South Exit for Lid #18",
        "13:30–14:10｜JR Sakaide → JR Kotohira (~35–40 min) → Rest & dinner at hostel",
        "22:30–Past Midnight｜Walk from hostel up to Kotohira-gu for New Year's Eve Hatsumode → Walk back to hostel",
      ],
      stops: [
        {
          title: "Kotori Coworking & Hostel Kotohira (Departure)",
          place: kotoriKotohiraEn,
          m: "Depart from Kotori Coworking & Hostel Kotohira and walk to JR Kotohira Station for the train to Utazu.",
          linkLabels: ["Hotel Website", "Directions"],
        },
        {
          m: "Take JR from Kotohira to JR Utazu Station, walk from the North Exit to Rinkai Park to collect the lid before entering the aquarium. Note: Umihotaru indoor facilities are closed over New Year.",
        },
        {
          title: "Shikoku Aquarium",
          place: shikokuAquariumEn,
          m: "Recommended 09:30–11:30: start with the Watatsumi tank and jellyfish zone, then catch the 11:00 dolphin show (confirm daily schedule). Official hours 09:00–18:00 (last entry 17:30), adult ¥2,600.",
          linkLabels: [
            "Official Website",
            "Opening Hours",
            "Dolphin Show Schedule",
            "Directions",
          ],
        },
        {
          title: "Honkaku Teuchi Udon Okasen",
          m: "Popular Utazu udon shop; travelers report lines of ~30 people but fast turnover. Decide on the day based on the queue and year-end hours.",
          linkLabels: ["Directions"],
        },
        {
          m: "Ride one stop from Utazu to JR Sakaide Station—right outside the South Exit for Lid #18! Then take JR back to Kotohira.",
        },
        {
          title: "Seto Ohashi Commemorative Park",
          place: setoOhashiParkEn,
          m: setoOhashiParkEn.description,
          linkLabels: ["Seto Ohashi Commemorative Park Website", "Directions"],
        },
        {
          title: "Mt. Washuzan Observatory",
          place: washuzanLookoutEn,
          m: washuzanLookoutEn.description,
          linkLabels: ["Okayama Tourism Info", "Directions"],
        },
        {
          title: "Return to Kotohira for Rest & Dinner",
          place: kotohiraAirportBusStopEn,
          m: "Head back to your stay near JR Kotohira Station early to nap, eat dinner, and bundle up in warm layers for the late-night shrine climb.",
        },
        {
          title: "Kotohira-gu New Year's Eve Hatsumode",
          place: kotohiraguEn,
          m: "Walk lightly up the 785 steps from the approach late at night, allowing extra time for crowds and queues. The shrine has announced the 12/31 New Year's Eve ceremony (Joya-sai); confirm overnight gate hours in this year's notice.",
          linkLabels: [
            "Kotohira-gu Visitor Guide",
            "Kotohira-gu Annual Events",
            "JR Shikoku New Year Special Trains",
          ],
        },
        {
          title: "Kotori Coworking & Hostel Kotohira (Return After Midnight)",
          place: kotoriKotohiraEn,
          m: "Walk back to Kotori Coworking & Hostel Kotohira to rest after Hatsumode.",
          linkLabels: ["Hotel Website", "Directions"],
        },
      ],
      tip: "Collecting Sakaide completes all 18 lids! New Year's Eve gets cold and the stone steps get crowded—wear warm layers and grippy, comfortable shoes.",
    },
    // D10
    {
      t: "JR Kotohira → Takamatsu Airport",
      bike: "Check out after breakfast and walk to the bus stop in front of JR Kotohira Station for the direct Kinku Bus to the airport.",
      night: null,
      h: "Direct from JR Kotohira to Takamatsu Airport (with backups)",
      sub: `Depart Takamatsu Airport at ${bookedTrip.takeoffTime} JST. Primary plan: board the 09:45 Kinku Bus arriving at 10:36, leaving ~2 hr 44 min for check-in.`,
      transit: [
        "09:15–09:25｜Check out → ~6 min walk to JR Kotohira Station bus stop to queue (unreserved seating)",
        "09:45–10:36｜Kinku Bus Kotohira Line direct to Takamatsu Airport (~51 min · ¥2,000 cash or STARLUX voucher; flight 13:20)",
        "Backup｜Around 08:00 JR Kotohira → JR Takamatsu (60 min), transfer to 09:41 Kotoden Limousine Bus (arrives 10:26); or taxi ~45–50 min",
      ],
      stops: [
        {
          title: "Kotori Coworking & Hostel Kotohira (Check-out)",
          place: kotoriKotohiraEn,
          m: "Aim to check out by 09:20–09:30 and walk ~6 min to the bus stop in front of JR Kotohira Station to line up.",
          linkLabels: ["Hotel Website", "Directions"],
        },
        {
          title: "Queue at JR Kotohira Station Bus Stop",
          place: kotohiraAirportBusStopEn,
          m: "Kinku Bus requires no reservation for individuals and is open seating; arrive early to queue due to New Year's Day Hatsumode crowds.",
        },
        {
          title:
            "Primary｜Kinku Bus Direct to Takamatsu Airport (09:45 → 10:36)",
          m: "Board the 09:45 Kinku Bus Kotohira Line in front of JR Kotohira Station (~51 min, arrives Takamatsu Airport 10:36). Adult one-way ¥2,000 (pay cash on board from Kotohira); the Kinku Bus Kotohira Line is listed as eligible for STARLUX vouchers—confirm on departure day whether one voucher set can split Kotoden outbound and Kinku return.",
          linkLabels: [
            "Kinku Bus｜January 2027 Timetable",
            "STARLUX Taichung–Takamatsu Voucher Campaign",
          ],
        },
        {
          title: "Backup｜Rail + Limousine Bus or Taxi",
          m: "If the New Year's Day Kinku Bus is full, rescheduled, or you prefer arriving earlier: (1) take JR Dosan Line (or Kotoden) around 08:00 to Takamatsu (~60 min) and connect to the 09:41 Kotoden Limousine Bus from JR Takamatsu Station Stop 3 (arrives 10:26); (2) in a pinch, take a taxi direct from JR Kotohira Station (~45–50 min).",
          linkLabels: [
            "Kotoden Bus｜Timetable to Airport",
            "JR Shikoku Timetables",
          ],
        },
        {
          title: "Check-in & Boarding at Takamatsu Airport",
          place: takamatsuAirportEn,
          m: "Estimated terminal arrival 10:36, leaving ~2 hr 44 min before the 13:20 departure. Browse terminal souvenirs and Slowpoke plushie counters before flying home.",
          linkLabels: ["Takamatsu Airport Website"],
        },
      ],
      tip: "New Year's Day Hatsumode traffic controls may apply around Kotohira—confirm with the hostel front desk the day before that the JR Kotohira Station bus stop is operating normally on 1/1 morning.",
    },
  ],
  prepItems: [
    [
      "Confirm year-end/New Year timetables for ",
      {
        text: "JR",
        url: "https://www.jr-shikoku.co.jp/01_trainbus/jikoku/index.html",
      },
      ", ",
      {
        text: "Kotoden",
        url: "https://www.kotoden.co.jp/publichtm/kotoden/eg/train.html",
      },
      ", ",
      { text: "Community Bus", url: busTimetable },
      ", and island ferries (",
      { text: "Awashima", url: awashimaFerry },
      ", ",
      { text: "Shodoshima", url: "https://shodoshima.or.jp/access/" },
      ", ",
      { text: "Naoshima", url: "https://shikokukisen.com/routes/" },
      ")",
    ],
    [
      "Check the Karin-no-Oka Park entrance and book a Dec 28 taxi from JR Kotohira Station via Karin-no-Oka Park to Sanuki Manno National Park",
    ],
    [
      "Claim the ",
      { text: "STARLUX Taichung–Takamatsu Vouchers", url: airlineVouchers },
      " at check-in on departure day and confirm using Kotoden outbound & Kinku Bus return",
    ],
    [
      "Confirm receiving the 12/26 check-in email from ",
      { text: "Kotori Coworking & Hostel Kotohira", url: kotoriWebsite },
      ", plus verify ",
      { text: "Kotohira-gu", url: "https://www.konpira.or.jp/" },
      " overnight visiting hours and the ",
      { text: "New Year's Day Kinku Bus", url: kotohiraAirportTimetable },
    ],
    [
      "Book the free hotel shuttle with ",
      {
        text: "Bay Resort Hotel Shodoshima",
        url: "https://bayresort-shodoshima.jp/access/bus.php",
      },
      " by Dec 24, 18:00 (Dec 25 17:15 pickup #3 + Dec 27 08:30 drop-off #1 to Tonosho Port)",
    ],
    [
      "Verify full outbound and return ",
      { text: "bus", url: busTimetable },
      " and ",
      { text: "ferry", url: awashimaFerry },
      " connections for ",
      { text: "Awashima", url: awashimaFerry },
      " on Mon 12/28",
    ],
    [
      "Check and reserve a 10:30–11:00 entry at Chichu Art Museum on Dec 25, leaving time for the 14:20 ferry",
    ],
    ["Download offline maps and screenshot all 18 manhole lid coordinates"],
    [
      "Carry cash: some buses, ferries, Kinku Bus, and high-speed boats do not accept IC cards",
    ],
    [
      "Check Sat 12/26 weekend timetables for ",
      { text: "Shodoshima Olive Bus & Town Buses", url: shodoshimaOliveBus },
      " (Sakate, Kankakei, Mito-Nishi lines); plan for the ¥1,600 Olive Bus 1-Day Pass plus cash for the Kankakei Line",
    ],
    [
      "Check ",
      { text: "Kankakei Ropeway", url: kankakeiWebsite },
      " winter operations and high-wind notices, plus ",
      { text: "Takamatsu–Tonosho ferries", url: tonoshoFerry },
      " before departure",
    ],
  ],
  mascotShops: [
    { area: "JR Takamatsu Station · Takamatsu ORNE North Bldg. 1F" },
    { area: "Takamatsu Port · Maritime Plaza Takamatsu 1F" },
    { area: "Kawaramachi Station · Kawaramachi FLAG 2F" },
    { area: "Takamatsu City · Marugamemachi Shopping Street" },
    { area: "Takamatsu City · youme Town Takamatsu 1F" },
    { area: "Takamatsu City · Kamitenjincho" },
    { area: "Takamatsu City · Near Kotoden Yashima Station" },
    {
      area: "Takamatsu Airport Terminal 2F · Two Counters",
      note: "Shikoku Sora Ichiba (YOSORA) is landside; the Duty-Free Shop is in the international departure restricted area.",
    },
    {
      area: "Ayagawa Town · Near Slowpoke Park",
      note: "Pin placed using the street address from the San-ei Boeki official list.",
    },
    { area: "Ayagawa Town · Near Takinomiya Station" },
    { area: "Tonosho Town, Shodoshima · Next to Angel Road" },
    { area: "Kotohira Town · Kotohira-gu Approach" },
    { area: "Marugame City · Otemachi" },
    {
      area: "Marugame Castle · Foot of Mikaerizaka Slope",
      note: "Through Otemon Gate, at the foot of the Mikaerizaka slope leading up to the keep.",
    },
    { area: "Sakaide City · Seto Ohashi Bridge Yoshima Plaza" },
    { area: "Sanuki City · Eastbound (toward Tokushima)" },
    { area: "Sanuki City · Westbound (toward Takamatsu)" },
    { area: "Sakaide City · Westbound (toward Okayama / Matsuyama)" },
    { area: "Kanonji City · Eastbound (toward Takamatsu / Okayama)" },
    { area: "Kanonji City · Westbound (toward Matsuyama / Kochi / Tokushima)" },
  ],
  transport: [
    "Airport Bus (Ritsurin-Koen-mae) → Downtown Walking",
    "JR Kotoku Line → Kotoden Shido / Nagao Line → Kotoden Kotohira Line (Busshozan Onsen)",
    "Takamatsu Port ↔ Miyanoura Port Standard Ferry (¥1,360 round-trip) → 16:10 Takamatsu–Tonosho Ferry",
    "Olive Bus Sakate Line → Kusakabe Port → Town Bus Kankakei Line (Ropeway) → Olive Park → Ikeda Port → Mito-Nishi Line (Furusato Village) → Hotel",
    "Hotel Shuttle / Sakate Line to Tonosho Port (luggage drop) → Sakate Line to Tonosho Honmachi → Ferry to Takamatsu after lunch → JR Kotohira",
    "JR Kotohira → JR Takuma → Community Bus → Awashima Ferry → JR Kanonji → JR Kotohira → Taxi via Karin-no-Oka Park to Manno Park → shuttle to Kotohira",
    "JR Kotohira → JR Zentsuji → JR Tadotsu → JR Marugame → JR Kotohira",
    "Kotoden Kotohira Line (Ayagawa and Takinomiya) → Kotohira-gu (Daytime)",
    "JR Kotohira → JR Utazu (Shikoku Aquarium) → JR Sakaide → Kotohira-gu New Year's Eve",
    "JR Kotohira Station → Kinku Bus (09:45–10:36) → Takamatsu Airport",
  ],
};
