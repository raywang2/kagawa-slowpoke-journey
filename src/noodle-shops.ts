import { nearbyNoodleShops } from "./nearby-noodle-shops";

export const noodleLabels = { udon: "烏龍麵", ramen: "拉麵" };

export type NoodleShop = {
  id: string;
  kind: keyof typeof noodleLabels;
  name: string;
  region: string;
  address: string;
  coordinates: [number, number];
  hours?: string;
  closed?: string;
  source: string;
};

export const noodleShops: NoodleShop[] = [
  {
    id: "matsushita",
    kind: "udon",
    name: "松下製麺所",
    region: "高松市",
    address: "高松市中野町2-2",
    coordinates: [34.335007, 134.044862],
    hours: "07:00–15:00，售完提早打烊",
    closed: "週日",
    source: "https://www.matsushita-seimen.jp/",
  },
  {
    id: "baka-ichidai",
    kind: "udon",
    name: "手打十段 うどんバカ一代",
    region: "高松市",
    address: "高松市多賀町1-6-7",
    coordinates: [34.336802, 134.058532],
    hours: "06:00–18:00",
    source: "https://www.udonbakaichidai.co.jp/company.html",
  },
  {
    id: "ayagawa-noodle-station",
    kind: "udon",
    name: "さぬきうどんの駅 綾川",
    region: "綾川町",
    address: "綾歌郡綾川町滝宮1578（道の駅 滝宮）",
    coordinates: [34.250399, 133.917073],
    hours: "09:00–15:00，週日到 15:30",
    closed: "週二，遇國定假日照常營業",
    source: "https://michinoeki-takinomiya.com/",
  },
  {
    id: "nagata-kanoka",
    kind: "udon",
    name: "釜あげうどん 長田 in 香の香",
    region: "善通寺市",
    address: "善通寺市金蔵寺町1180",
    coordinates: [34.250988, 133.779503],
    hours: "09:00–15:00",
    closed: "週三、週四",
    source: "https://www.kanoka.jp/html/page6.html",
  },
  {
    id: "okasen",
    kind: "udon",
    name: "本格手打うどん おか泉",
    region: "宇多津町",
    address: "綾歌郡宇多津町浜八番丁129-10",
    coordinates: [34.309295, 133.821002],
    hours: "11:00 開始營業，19:00 最後點餐",
    closed: "週一、週二，遇國定假日照常營業",
    source: "https://www.okasen.com/honten/info/",
  },
  {
    id: "meguru-kitchen",
    kind: "ramen",
    name: "shikoku meguru kitchen（高松オルネ）",
    region: "高松市",
    address: "高松市浜ノ町1-20（TAKAMATSU ORNE 北館 1F）",
    coordinates: [34.351254, 134.045955],
    hours: "08:00–10:00 早餐拉麵；10:00–21:00 一般營業，20:30 最後點餐",
    source: "https://takamatsu-orne.jp/facility/",
  },
  {
    id: "ippudo-matsushima",
    kind: "ramen",
    name: "一風堂 高松松島店",
    region: "高松市",
    address: "高松市松島町2丁目7-1",
    coordinates: [34.339347, 134.066967],
    hours: "11:00–21:00，20:30 最後點餐",
    source: "https://stores.ippudo.com/1163",
  },
  {
    id: "hamando-mitoyo",
    kind: "ramen",
    name: "讃岐らーめん はまんど",
    region: "三豊市",
    address: "三豊市三野町大見3873-1",
    coordinates: [34.210984, 133.715235],
    hours: "11:00–15:00",
    closed: "週三",
    source: "https://hamando.com/tenpo/ichiran.html",
  },
  ...nearbyNoodleShops,
];
