/** Declares which files exist under public/brand-art/. Missing files must not be listed. */

export const MASTHEAD_ART = "/brand-art/masthead.webp";
/** Finer repaint for the large home masthead. */
export const HOME_MASTHEAD_ART = "/brand-art/home-masthead.webp";

export const BRAND_ART_IDS = new Set<string>([
  "akitakomachi",
  "haenuki",
  "hinohikari-nagasaki",
  "hitomebore",
  "koshihikari-uonuma",
  "milky-queen",
  "nanatsuboshi",
  "natsuhonoka",
  "nikomaru",
  "sagabiyori",
  "sasanishiki",
  "tentakaku",
  "tsuyahime",
  "yumepirika",
  "seiten-no-hekireki",
  "ginga-no-shizuku",
  "sakihokore",
  "yukiwakamaru",
  "ichihomare",
  "kinumusume",
  "genki-tsukushi",
  "akihonami",
  "fukumaru",
  "tsubusuke",
  "tenkomori",
  "mizukagami",
  "hoshizoramai",
  "yume-shizuku",
  "mineasahi",
  "shinnosuke",
  "mori-no-kumasan",
  "hazuki-minori",
  "nijinokirameki",
  "hanaechizen",
  "yumemizuho",
  "fusaotome",
  "koshiibuki",
  "ryu-no-hitomi",
  "nitamai",
  "emihokoro",
  "koshihikari-bl",
  "hinohikari",
  "kirara397",
  "koshihikari-sado",
  "fukkurinko",
  "masshigura",
  "date-masayume",
  "ten-no-tsubu",
  "aichi-no-kaori",
  "fufufu",
  "gin-no-mikazuki",
  "akebono",
  "akiroman",
  "ai-hitotsubu",
  "akisakari",
  "asahi-no-yume",
  "daichi-no-hoshi",
  "fukuhibiki",
  "fusakogane",
  "fuku-warai",
  "goropikari",
  "harumi",
  "hatsushimo",
  "hikari-shinseiki",
  "himenorin",
  "hoshijirushi",
  "hoshinoyume",
  "hyakumangoku",
  "ichibanboshi",
  "inochi-no-ichi",
  "iwatekko",
  "kazesayaka",
  "kinnoibuki",
  "kinuhikari",
  "konohoshi",
  "yukimanten",
  "kitakurin",
  "koi-no-yokan",
  "konjiki-no-kaze",
  "kumasan-no-chikara",
  "kumasan-no-kagayaki",
  "kyoshikibu",
  "manamusume",
  "menkoina",
  "mie-no-yume",
  "milky-princess",
  "mizuhonokagayaki",
  "moeminori",
  "musubi-no-kami",
  "nasuhikari",
  "natsuhime",
  "norin48",
  "oborozuki",
  "oidemai",
  "pikamaru",
  "sai-no-kagayaki",
  "sai-no-kizuna",
  "satoyama-no-tsubu",
  "tochigi-no-hoshi",
  "tsubuzoroi",
  "tsugaru-roman",
  "tsukiakari",
  "yosakoi-bijin",
  "yudai21",
  "yukihotaka",
  "yukinko-mai",
  "yukisayaka",
  "yume-tsukushi",
  "yumegokochi",
  "yumeobako",
]);

export const REGION_ART_IDS = new Set<string>([
  "hokkaido-tohoku",
  "kanto-koshinetsu",
  "tokai-hokuriku",
  "kansai",
  "chugoku-shikoku",
  "kyushu-okinawa",
  "national",
]);

export const COLLECTION_ART_FILES = new Set<string>([
  "bento.webp",
  "shinmai.webp",
  "nabe.webp",
  "toku-a.webp",
  "shio-musubi.webp",
  "jugatsu-wase.webp",
  "yakizakana.webp",
  "furusato-nozei.webp",
]);

/** Basenames under public/brand-art/pairings/. */
export const PAIRING_ART_FILES = new Set<string>([
  "pair-curry.webp",
  "pair-sashimi.webp",
  "pair-bento.webp",
  "pair-nabe.webp",
  "pair-sushi.webp",
  "pair-donburi.webp",
  "pair-onigiri.webp",
  "pair-karaage.webp",
  "pair-chahan.webp",
  "pair-tamagokake.webp",
  "pair-tamagokake-sappari.webp",
  "pair-sukiyaki.webp",
  "pair-yakizakana.webp",
]);

export function brandArtPath(id: string): string {
  return `/brand-art/brands/${id}.webp`;
}

export function regionArtPath(regionId: string): string {
  return `/brand-art/regions/${regionId}.webp`;
}

/** `file` is the basename declared in collections data, e.g. `shinmai.webp`. */
export function collectionArtPath(file: string): string {
  return `/brand-art/collections/${file}`;
}

/** `file` is the basename declared on pairing pages, e.g. `pair-curry.webp`. */
export function pairingArtPath(file: string): string {
  return `/brand-art/pairings/${file}`;
}
