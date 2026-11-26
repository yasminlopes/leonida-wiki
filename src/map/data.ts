import { T, type Txt } from "../content";

// Base layer: the official "State of Leonida" map (Rockstar Games), 3446 x 3446 px, served by gta.wiki.
// It only prints the county names, so place names are drawn by the app on top of it.
export const MAP_W = 3446;
export const MAP_H = 3446;
export const SEA_COLOR = "#53aecb"; // sampled from the map, so the edges blend into the background

// Places were read from the official printable map (3000 px wide). This affine transform carries
// those positions onto the base map; fitted on six landmarks, error under 20 px.
const fromPrint = (x: number, y: number) => ({
  x: Math.round(0.9089 * x - 0.0295 * y + 430.7),
  y: Math.round(-0.0091 * x + 0.9235 * y - 109.4),
});

export type Region = { id: string; name: string; x: number; y: number };
export type Category = { id: string; group: string; color: string; name: Txt; icon: string; about: Txt };
export type Marker = { id: string; cat: string; x: number; y: number; r?: string; t?: Txt; d?: Txt; name?: string };

const REGIONS_PRINT: Region[] = [
  { id: "vice-city", name: "Vice City", x: 2060, y: 2150 },
  { id: "leonida-keys", name: "Leonida Keys", x: 1300, y: 3470 },
  { id: "grassrivers", name: "Grassrivers", x: 1352, y: 2719 },
  { id: "port-gellhorn", name: "Port Gellhorn", x: 914, y: 1467 },
  { id: "ambrosia", name: "Ambrosia", x: 1664, y: 1465 },
  { id: "mount-kalaga", name: "Mount Kalaga", x: 1492, y: 930 },
];

// Glyphs drawn for this project (24x24, filled, even-odd so inner shapes become holes).
export const REGIONS: Region[] = REGIONS_PRINT.map((r) => ({ ...r, ...fromPrint(r.x, r.y) }));

const ICON = {
  city: "M2 22V11h5V6h6v5h2V2h7v20H2zm3-3h2v-2H5v2zm0-4h2v-2H5v2zm5 4h2v-2h-2v2zm0-4h2v-2h-2v2zm0-4h2V9h-2v2zm8 8h2v-2h-2v2zm0-4h2v-2h-2v2zm0-4h2V9h-2v2zm0-4h2V5h-2v2z",
  hood: "M12 2.5 22.5 11H19v11h-5.5v-6.5h-3V22H5V11H1.5zM12 6.2 7 10.3V20h1.5v-6.5h7V20H17v-9.7z",
  island: "M11.3 10.6C9.6 9.1 7 8.8 4.9 9.9 5.5 7.4 8 5.9 10.5 6.4 10.2 5 10.7 3.6 11.8 2.8c.4 1.6 1.5 2.7 2.9 3.1 1.8-1.5 4.4-1.6 6.3-.3-2.1.2-3.8 1.2-4.8 2.8 2.2.1 4 1.6 4.6 3.6-2-1.4-4.4-1.7-6.4-.9L14.5 18H20a2 2 0 0 1 2 2v2H2v-2a2 2 0 0 1 2-2h8.3z",
  plane: "M21.5 16v-2.2L13.5 9V3.6a1.6 1.6 0 0 0-3.2 0V9l-8 4.8V16l8-2.5v5.2l-2.2 1.6V22l3.8-1.1 3.8 1.1v-1.7l-2.2-1.6v-5.2z",
  tree: "M12 1.5a6.5 6.5 0 0 1 6.1 8.7A5.5 5.5 0 0 1 15.2 20H13.2v2.5h-2.4V20H8.8a5.5 5.5 0 0 1-2.9-9.8A6.5 6.5 0 0 1 12 1.5z",
  poi: "M12 1.5 1.5 7v3h21V7zM3.5 11.5h3.2v7H3.5zm6.9 0h3.2v7h-3.2zm6.9 0h3.2v7h-3.2zM1.5 19.5h21v3h-21z",
  story: "M4 2.5h16A2.5 2.5 0 0 1 22.5 5v10.5A2.5 2.5 0 0 1 20 18H9.5l-5.5 4.5V18A2.5 2.5 0 0 1 1.5 15.5V5A2.5 2.5 0 0 1 4 2.5zM10.6 5.5v6.5h2.8V5.5zm0 8v2.5h2.8v-2.5z",
  pin: "M12 1.5a7.5 7.5 0 0 1 7.5 7.5c0 5.4-7.5 13.5-7.5 13.5S4.5 14.4 4.5 9A7.5 7.5 0 0 1 12 1.5zm0 4.2a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6z",
};

export const GROUPS: { id: string; name: Txt }[] = [
  { id: "places", name: T("Places", "Lugares") },
  { id: "landmarks", name: T("Landmarks", "Pontos de referência") },
  { id: "story", name: T("Story", "História") },
];

export const CATS: Category[] = [
  { id: "city", group: "places", color: "#ffffff", icon: ICON.city, name: T("Towns", "Cidades"), about: T("Town on the official Leonida map.", "Cidade no mapa oficial de Leonida.") },
  { id: "hood", group: "places", color: "#ffd6e0", icon: ICON.hood, name: T("Neighborhoods", "Bairros"), about: T("Neighborhood on the official Leonida map.", "Bairro no mapa oficial de Leonida.") },
  { id: "island", group: "places", color: "#ffe7a8", icon: ICON.island, name: T("Islands and keys", "Ilhas e keys"), about: T("Island on the official Leonida map.", "Ilha no mapa oficial de Leonida.") },
  { id: "airport", group: "landmarks", color: "#bfe3ff", icon: ICON.plane, name: T("Airports", "Aeroportos"), about: T("Airport or airfield on the official map.", "Aeroporto ou pista de pouso no mapa oficial.") },
  { id: "nature", group: "landmarks", color: "#9fe39a", icon: ICON.tree, name: T("Nature", "Natureza"), about: T("Park, lake or wild area on the official map.", "Parque, lago ou área selvagem no mapa oficial.") },
  { id: "poi", group: "landmarks", color: "#e0c8ff", icon: ICON.poi, name: T("Attractions", "Atrações"), about: T("Landmark named on the official map.", "Ponto marcado no mapa oficial.") },
  { id: "story", group: "story", color: "#ffd27a", icon: ICON.story, name: T("Spots (approx.)", "Locais (aprox.)"), about: T("Revealed before launch. Exact spot not confirmed.", "Revelado antes do lançamento. Ponto exato não confirmado.") },
  { id: "mine", group: "story", color: "#ffc2d0", icon: ICON.pin, name: T("My markers", "Meus marcadores"), about: T("Your own marker.", "Seu marcador.") },
];

// [id, category, name, x, y]
const PLACES: [string, string, string, number, number][] = [
  // towns
  ["vice-city", "city", "Vice City", 2009, 2134], ["vice-beach", "city", "Vice Beach", 2554, 2007], ["hamlet", "city", "Hamlet", 1681, 2811],
  ["port-gellhorn", "city", "Port Gellhorn", 914, 1467], ["capri", "city", "Capri", 862, 2163], ["ambrosia", "city", "Ambrosia", 1664, 1465],
  ["belville", "city", "Belville", 1972, 1624], ["waning-sands", "city", "Waning Sands", 2217, 1326], ["watson-bay", "city", "Watson Bay", 1296, 2886],
  ["key-lento", "city", "Key Lento", 1704, 3415], ["southwind", "city", "Southwind", 984, 3503], ["bonanza", "city", "Bonanza", 1444, 583],
  ["grayson", "city", "Grayson", 1141, 894], ["millport", "city", "Millport", 1953, 944], ["moreau", "city", "Moreau", 1546, 681],
  ["draper-island", "city", "Draper Island", 740, 1230], ["grassrivers", "city", "Grassrivers", 1352, 2719], ["frogswater", "city", "Frogswater", 1330, 1409],
  ["gellhorn", "city", "Gellhorn", 1058, 1834], ["emerald-springs", "city", "Emerald Springs", 1379, 1725], ["big-pine", "city", "Big Pine", 1181, 2554],
  ["bluegrass", "city", "Bluegrass", 1681, 2595], ["pelican-valley", "city", "Pelican Valley", 1565, 3005], ["belpoint", "city", "Belpoint", 528, 2252],
  ["sabal-palms", "city", "Sabal Palms", 2111, 1325], ["cellerica", "city", "Cellerica", 1957, 1672], ["wild-hog-point", "city", "Wild Hog Point", 740, 1598],
  // Vice City and Vice Beach neighborhoods
  ["little-cuba", "hood", "Little Cuba", 1981, 2186], ["downtown", "hood", "Downtown", 2104, 2193], ["salton", "hood", "Salton", 1864, 2218],
  ["balsero", "hood", "Balsero", 1758, 2050], ["rockridge", "hood", "Rockridge", 1957, 2041], ["crosstown", "hood", "Crosstown", 2093, 2036],
  ["la-perle", "hood", "La Perle", 2038, 1906], ["bayside", "hood", "Bayside", 2155, 1937], ["stockyard", "hood", "Stockyard", 2169, 1845],
  ["decor-district", "hood", "Decor District", 2178, 1778], ["southside", "hood", "Southside", 1871, 2665], ["peacock-bay", "hood", "Peacock Bay", 1993, 2622],
  ["peacock-estates", "hood", "Peacock Estates", 1979, 2707], ["tequesta", "hood", "Tequesta", 2020, 2441], ["tequesta-retreat", "hood", "Tequesta Retreat", 2185, 2430],
  ["washington-beach", "hood", "Washington Beach", 2594, 1823], ["ocean-beach", "hood", "Ocean Beach", 2584, 2144], ["port-vice-city", "hood", "Port Vice City", 2416, 2282],
  // islands and keys
  ["featherstone", "island", "Featherstone Islands", 1132, 644], ["saint-attaway", "island", "Saint Attaway Islands", 1584, 541], ["hyde-island", "island", "Hyde Island", 1724, 473],
  ["frampton", "island", "Frampton Islands", 1929, 601], ["little-hardin", "island", "Little Hardin Island", 2323, 1019], ["zephyr", "island", "Zephyr Islands", 750, 1046],
  ["crude-islands", "island", "Crude Islands", 566, 1793], ["sandbars", "island", "Sandbars", 427, 1661], ["washington-island", "island", "Washington Island", 2487, 1778],
  ["penmarch-isle", "island", "Penmarch Isle", 2395, 1816], ["oldby-island", "island", "Oldby Island", 2507, 1877], ["rialto-islands", "island", "Rialto Islands", 2297, 1917],
  ["casanova-island", "island", "Casanova Island", 2386, 1942], ["catalan-island", "island", "Catalan Island", 2241, 1976], ["vespucci-island", "island", "Vespucci Island", 2323, 1996],
  ["starfish-island", "island", "Starfish Island", 2356, 2108], ["waxman-island", "island", "Waxman Island", 2312, 2186], ["dalton-island", "island", "Dalton Island", 2594, 2441],
  ["gloriana-key", "island", "Gloriana Key", 2390, 2565], ["catalan-key", "island", "Catalan Key", 2185, 2634], ["corsair-key", "island", "Corsair Key", 2026, 3027],
  ["shoeless-keys", "island", "Shoeless Keys", 1814, 3112], ["bobcat-key", "island", "Bobcat Key", 985, 2633], ["riquezas-keys", "island", "Riquezas Keys", 656, 3403],
  ["goose-key", "island", "Goose Key", 836, 3472], ["permit-keys", "island", "Permit Keys", 1092, 3460], ["maroon-key", "island", "Maroon Key", 1350, 3528],
  ["abismo-key", "island", "Abismo Key", 1350, 3660],
  // airports
  ["vcia", "airport", "Vice City International Airport", 1698, 2340], ["mile-zero", "airport", "Mile Zero Air Station", 829, 3568],
  ["wild-hog-airfield", "airport", "Wild Hog Airfield", 798, 1545], ["henry-j-edwards", "airport", "Henry J Edwards Airport", 1094, 2698],
  // parks and nature
  ["kalaga", "nature", "Mount Kalaga National Park", 1492, 930], ["lake-leonida", "nature", "Lake Leonida", 1814, 1287], ["lake-tallaloko", "nature", "Lake Tallaloko", 1893, 839],
  ["tortoise-lake", "nature", "Tortoise Lake", 938, 2135], ["three-toe-lake", "nature", "Three Toe Lake", 1438, 2281], ["cottonmouth-lake", "nature", "Cottonmouth Lake", 1528, 3145],
  ["buckskin-swamp", "nature", "Buckskin Swamp", 1441, 1941], ["gullet-marsh", "nature", "Gullet Marsh", 1496, 2926], ["barebone", "nature", "Richard Barebone State Park", 2145, 1089],
  ["manifest-canyon", "nature", "Manifest Canyon", 1169, 1209], ["courtland-park", "nature", "Courtland Park", 2143, 2576], ["vinewood-beach", "nature", "Vinewood Beach", 2369, 1373],
  ["leaf-links", "nature", "Leaf Links", 2323, 1714],
  // points of interest
  ["state-prison", "poi", "Leonida State Prison", 1207, 1889], ["hamlet-correctional", "poi", "Hamlet Correctional Institution", 1652, 2757],
  ["allied-crystal", "poi", "Allied Crystal Sugar Refinery", 1646, 1529], ["thrillbilly", "poi", "Thrillbilly Mud Club", 1440, 1288],
  ["ambrosia-raceway", "poi", "Ambrosia Raceway Park", 1619, 1255], ["ambrosia-rodeo", "poi", "Ambrosia Rodeo Association", 1584, 1356],
  ["gellhorn-raceway", "poi", "Gellhorn Raceway", 901, 1785], ["boone-speedway", "poi", "Boone Speedway", 1644, 2863], ["macalister-mine", "poi", "MacAlister Gold Mine", 1411, 695],
  ["tallaloko-resort", "poi", "Tallaloko Lakeside Resort", 1810, 754], ["red-apple-orchard", "poi", "Father Scrumpy's Red Apple Orchard", 1047, 1192],
  ["howe-dairy", "poi", "Howe Dairy", 1309, 1545], ["tuckers-citrus", "poi", "Tucker's Citrus Farms", 1419, 1569], ["chateau-cellerica", "poi", "Chateau Cellerica", 1928, 1563],
  ["mount-hailes", "poi", "Mount Hailes Country Club", 1993, 1121], ["evergreen-mall", "poi", "Evergreen Mall of Waning Sands", 2159, 1415],
  ["tisha-wocka", "poi", "Tisha-Wocka Flea Market", 1659, 2055], ["fleeca-field", "poi", "Fleeca Field", 1906, 2000], ["sahara-arena", "poi", "Sahara Arena", 2164, 2114],
  ["flam", "poi", "FLAM", 2154, 2068], ["salton-memorial", "poi", "Salton Memorial Island", 2347, 2041], ["oceanarium", "poi", "Vice City Oceanarium", 2213, 2516],
  ["breakwater-quarry", "poi", "Breakwater Quarry", 1300, 2391], ["sahara-data", "poi", "Sahara Network Data Center", 1381, 2545],
  ["paradise-rv", "poi", "Paradise RV Park", 1413, 2787], ["th-power", "poi", "T.H. Power Station", 1889, 2917],
];

const nearestRegion = ({ x, y }: { x: number; y: number }) =>
  REGIONS.reduce((best, r) => (Math.hypot(r.x - x, r.y - y) < Math.hypot(best.x - x, best.y - y) ? r : best)).id;

export const MARKERS: Marker[] = [
  ...PLACES.map(([id, cat, name, px, py]) => ({ id, cat, ...fromPrint(px, py), r: nearestRegion(fromPrint(px, py)), t: T(name, name) })),
  { id: "brian", cat: "story", ...fromPrint(1760, 3330), r: "leonida-keys", t: T("Brian Heder's place", "Casa do Brian Heder"), d: T("Where Jason rents a room. Exact spot not confirmed.", "Onde o Jason aluga um quarto. Ponto exato não confirmado.") },
  { id: "onlyraw", cat: "story", ...fromPrint(2060, 2100), r: "vice-city", t: T("Only Raw Records", "Only Raw Records"), d: T("Boobie and Dre'Quan's studio. Exact spot not confirmed.", "Estúdio do Boobie e do Dre'Quan. Ponto exato não confirmado.") },
  { id: "club", cat: "story", ...fromPrint(2120, 2240), r: "vice-city", t: T("Boobie Ike's club", "Clube do Boobie Ike"), d: T("One of Boobie's businesses. Exact spot not confirmed.", "Um dos negócios do Boobie. Ponto exato não confirmado.") },
];

/** Map pixels <-> the fake lng/lat MapLibre works in. Near the equator Mercator is close to flat at this size. */
export const K = 0.0001;
export const toLngLat = (x: number, y: number): [number, number] => [x * K, -y * K];
export const fromLngLat = (lng: number, lat: number) => ({ x: Math.round(lng / K), y: Math.round(-lat / K) });

/** How a place name is drawn on the map, following the label kinds of the big game maps. */
export type LabelKind = "place" | "district" | "area" | "nature" | "lake";
export const labelKind = (m: Marker): LabelKind | null => {
  if (m.cat === "city") return "place";
  if (m.cat === "hood") return "district";
  if (m.cat === "island" || m.cat === "airport" || m.cat === "poi") return "area";
  if (m.cat === "nature") return m.id.includes("lake") ? "lake" : "nature";
  return null;
};
