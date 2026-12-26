/**
 * Registry metadata for every catalogue row (docs/28-data-model.md).
 *
 * One explicit row per brand: entity type, parent cultivar, evidence level,
 * promotion body, created/updated dates. validate:rice fails when a brand
 * has no row here, so new brands cannot slip in unregistered.
 *
 * Evidence levels as of 2026-12-24: all 110 rows are official_estimate —
 * scores derived from official descriptions, none yet tasted at home.
 * When a rice is bought and cooked at home, set tasted_home + tasted_at.
 *
 * created_at is the earliest verifiable in-repo date for the row (the
 * encyclopedia generation date for the original 106 rows, the actual
 * addition date for later rows), not necessarily the day scoring began.
 * updated_at is the last registry review date for the row.
 */
import type { EvidenceLevel, MarketStatus, RiceEntityType } from "@/types/rice";

export type RiceRegistryRow = {
  entity_type: RiceEntityType;
  parent_cultivar?: string;
  evidence_level: EvidenceLevel;
  tasted_at?: string;
  promotion_body_id?: string;
  market_status: MarketStatus;
  market_note?: string;
  created_at: string;
  updated_at: string;
};

const UPDATED = "2026-12-24";
const ESTIMATE: EvidenceLevel = "official_estimate";

// [id, entity_type, parent_cultivar, promotion_body_id, created_at]
type Tuple = [
  string,
  RiceEntityType,
  string | null,
  string | null,
  string,
];

const ROWS: Tuple[] = [
  ["aichi-no-kaori", "cultivar", null, "ja-aichi-keizairen", "2026-08-30"],
  ["akisakari", "cultivar", null, "fukui-brand-rice-promotion-council", "2026-08-30"],
  ["akitakomachi", "cultivar", null, "akita-rice-brand-honbu", "2026-08-30"],
  ["akihonami", "cultivar", null, "kagoshima-rice-wheat-council", "2026-08-30"],
  ["akiroman", "cultivar", null, "hiroshima-zennoh", "2026-08-30"],
  ["akebono", "cultivar", null, "okayama-ja-chuokai", "2026-08-30"],
  ["asahi-no-yume", "cultivar", null, "tochigi-pref-kouhou", "2026-08-30"],
  ["ichihomare", "cultivar", null, "fukui-brand-rice-promotion-council", "2026-08-30"],
  ["inochi-no-ichi", "cultivar", null, "ja-zennoh-gifu", "2026-08-30"],
  ["iwatekko", "cultivar", null, "iwate-kome-brand-council", "2026-08-30"],
  ["emihokoro", "cultivar", null, "saitama-kome-shohi-kyogikai", "2026-08-30"],
  ["oidemai", "cultivar", null, "kagawa-oidemai-committee", "2026-08-30"],
  ["oborozuki", "cultivar", null, "hokkaido-kome", "2026-08-30"],
  ["kitakurin", "cultivar", null, "hokkaido-kome", "2026-08-30"],
  ["kinuhikari", "cultivar", null, null, "2026-08-30"],
  ["kinumusume", "cultivar", null, null, "2026-08-30"],
  ["kirara397", "cultivar", null, "hokkaido-kome", "2026-08-30"],
  ["kumasan-no-kagayaki", "cultivar", null, "kumamoto-ja-keizairen", "2026-08-30"],
  ["kumasan-no-chikara", "cultivar", null, "kumamoto-ja-keizairen", "2026-08-30"],
  ["konohoshi", "cultivar", null, "ja-zennoh-hyogo", "2026-12-17"],
  ["koshiibuki", "cultivar", null, "niigata-pref-shokuhin-ryutsu", "2026-08-30"],
  ["koshihikari-bl", "cultivar", null, "niigata-pref-shokuhin-ryutsu", "2026-08-30"],
  ["koshihikari-uonuma", "origin_branch", "コシヒカリ", "niigata-pref-shokuhin-ryutsu", "2026-08-30"],
  ["koshihikari-sado", "origin_branch", "コシヒカリ", "niigata-pref-shokuhin-ryutsu", "2026-08-30"],
  ["goropikari", "cultivar", null, "gunma-pref-brand-suishin", "2026-08-30"],
  ["sagabiyori", "cultivar", null, "saga-pref-engei-nousan", "2026-08-30"],
  ["sakihokore", "cultivar", null, "akita-rice-brand-honbu", "2026-08-30"],
  ["sasanishiki", "cultivar", null, "miyagi-rice-marketing", "2026-08-30"],
  ["date-masayume", "cultivar", null, "miyagi-rice-marketing", "2026-08-30"],
  ["tsugaru-roman", "cultivar", null, "aomori-kome-honbu", "2026-08-30"],
  ["tsukiakari", "cultivar", null, "niigata-pref-shokuhin-ryutsu", "2026-08-30"],
  ["tsubuzoroi", "cultivar", null, "akita-rice-brand-honbu", "2026-08-30"],
  ["tsuyahime", "cultivar", null, "yamagata-tsuyahime-yukiwakamaru", "2026-08-30"],
  ["tenkomori", "cultivar", null, "toyama-market-strategy-division", "2026-08-30"],
  ["tentakaku", "cultivar", null, "toyama-market-strategy-division", "2026-08-30"],
  ["tochigi-no-hoshi", "cultivar", null, "tochigi-pref-kouhou", "2026-08-30"],
  ["nasuhikari", "cultivar", null, "tochigi-pref-kouhou", "2026-08-30"],
  ["natsuhime", "cultivar", null, "niigata-pref-shokuhin-ryutsu", "2026-11-07"],
  ["natsuhonoka", "cultivar", null, "nagasaki-zennoh", "2026-08-30"],
  ["nanatsuboshi", "cultivar", null, "hokkaido-kome", "2026-08-30"],
  ["nikomaru", "cultivar", null, "nagasaki-zennoh", "2026-08-30"],
  ["nijinokirameki", "cultivar", null, null, "2026-08-30"],
  ["haenuki", "cultivar", null, "yamagata-tsuyahime-yukiwakamaru", "2026-08-30"],
  ["hatsushimo", "cultivar", null, "ja-zennoh-gifu", "2026-08-30"],
  ["hanaechizen", "cultivar", null, "fukui-brand-rice-promotion-council", "2026-08-30"],
  ["harumi", "cultivar", null, "ja-zennoh-kanagawa", "2026-08-30"],
  ["pikamaru", "cultivar", null, "fukuoka-pref-suiden-nogyo", "2026-08-30"],
  ["hikari-shinseiki", "cultivar", null, null, "2026-08-30"],
  ["hitomebore", "cultivar", null, "miyagi-rice-marketing", "2026-08-30"],
  ["hinohikari", "cultivar", null, null, "2026-08-30"],
  ["hinohikari-nagasaki", "origin_branch", "ヒノヒカリ", "nagasaki-zennoh", "2026-11-07"],
  ["himenorin", "cultivar", null, "ehime-pref-nousan-engei", "2026-08-30"],
  ["hyakumangoku", "cultivar", null, "ja-zennoh-ishikawa", "2026-08-30"],
  ["fukuhibiki", "cultivar", null, "fukushima-original-rice-honbu", "2026-08-30"],
  ["fukumaru", "cultivar", null, "ja-zennoh-ibaraki", "2026-08-30"],
  ["fusaotome", "cultivar", null, "chiba-kome-juyo-kyogikai", "2026-08-30"],
  ["fusakogane", "cultivar", null, "chiba-kome-juyo-kyogikai", "2026-08-30"],
  ["fukkurinko", "cultivar", null, "hokkaido-kome", "2026-08-30"],
  ["hoshijirushi", "cultivar", null, "ja-zennoh-ibaraki", "2026-08-30"],
  ["hoshinoyume", "cultivar", null, "hokkaido-kome", "2026-08-30"],
  ["masshigura", "cultivar", null, "aomori-kome-honbu", "2026-08-30"],
  ["manamusume", "cultivar", null, "miyagi-rice-marketing", "2026-08-30"],
  ["mie-no-yume", "cultivar", null, "mie-nousan-engei-division", "2026-08-30"],
  ["mizukagami", "cultivar", null, "ohmi-rice-promotion-association", "2026-08-30"],
  ["mizuhonokagayaki", "cultivar", null, "niigata-pref-shokuhin-ryutsu", "2026-08-30"],
  ["mineasahi", "cultivar", null, "ja-aichi-keizairen", "2026-08-30"],
  ["milky-queen", "cultivar", null, null, "2026-08-30"],
  ["milky-princess", "cultivar", null, null, "2026-08-30"],
  ["menkoina", "cultivar", null, "akita-rice-brand-honbu", "2026-08-30"],
  ["yudai21", "cultivar", null, "utsunomiya-univ-yudai21", "2026-08-30"],
  ["yukisayaka", "cultivar", null, "hokkaido-kome", "2026-08-30"],
  ["yukimanten", "cultivar", null, "yamagata-tsuyahime-yukiwakamaru", "2026-12-18"],
  ["yukinko-mai", "cultivar", null, "niigata-pref-shokuhin-ryutsu", "2026-08-30"],
  ["yumeobako", "cultivar", null, "akita-rice-brand-honbu", "2026-08-30"],
  ["yumepirika", "cultivar", null, "hokkaido-kome", "2026-08-30"],
  ["yumemizuho", "cultivar", null, "ja-zennoh-ishikawa", "2026-08-30"],
  ["yosakoi-bijin", "cultivar", null, "kochi-pref-agri-marketing", "2026-08-30"],
  ["ai-hitotsubu", "cultivar", null, "ja-aichi-keizairen", "2026-08-30"],
  ["ichibanboshi", "cultivar", null, "ja-zennoh-ibaraki", "2026-08-30"],
  ["kyoshikibu", "cultivar", null, "kyoto-nosan-division", "2026-08-30"],
  ["kinnoibuki", "cultivar", null, "miyagi-rice-marketing", "2026-08-30"],
  ["konjiki-no-kaze", "cultivar", null, "iwate-kome-brand-council", "2026-08-30"],
  ["gin-no-mikazuki", "brand", "いのちの壱", "ja-zennoh-gifu", "2026-08-30"],
  ["ginga-no-shizuku", "cultivar", null, "iwate-kome-brand-council", "2026-08-30"],
  ["musubi-no-kami", "brand", "三重23号", "mie-nousan-engei-division", "2026-08-30"],
  ["genki-tsukushi", "cultivar", null, "fukuoka-pref-suiden-nogyo", "2026-08-30"],
  ["sai-no-kagayaki", "cultivar", null, "saitama-kome-shohi-kyogikai", "2026-08-30"],
  ["sai-no-kizuna", "cultivar", null, "saitama-kome-shohi-kyogikai", "2026-08-30"],
  ["shinnosuke", "cultivar", null, "niigata-pref-shokuhin-ryutsu", "2026-08-30"],
  ["mori-no-kumasan", "cultivar", null, "kumamoto-ja-keizairen", "2026-08-30"],
  ["nitamai", "origin_branch", "コシヒカリ", "shimane-ja-shimane", "2026-08-30"],
  ["hoshizoramai", "cultivar", null, "tottori-hoshizoramai-council", "2026-08-30"],
  ["seiten-no-hekireki", "cultivar", null, "aomori-kome-honbu", "2026-08-30"],
  ["yukihotaka", "brand", "コシヒカリ", "gunma-pref-brand-suishin", "2026-08-30"],
  ["yukiwakamaru", "cultivar", null, "yamagata-tsuyahime-yukiwakamaru", "2026-08-30"],
  ["daichi-no-hoshi", "cultivar", null, "hokkaido-kome", "2026-08-30"],
  ["ten-no-tsubu", "cultivar", null, "fukushima-original-rice-honbu", "2026-08-30"],
  ["norin48", "cultivar", null, "ja-zennoh-yamanashi", "2026-08-30"],
  ["fufufu", "cultivar", null, "toyama-market-strategy-division", "2026-08-30"],
  ["kazesayaka", "cultivar", null, "ja-zennoh-nagano", "2026-08-30"],
  ["fuku-warai", "cultivar", null, "fukushima-original-rice-honbu", "2026-08-30"],
  ["moeminori", "cultivar", null, "miyagi-rice-marketing", "2026-08-30"],
  ["yumegokochi", "cultivar", null, "ohmi-rice-promotion-association", "2026-08-30"],
  ["yume-shizuku", "cultivar", null, "saga-pref-engei-nousan", "2026-08-30"],
  ["yume-tsukushi", "cultivar", null, "fukuoka-pref-suiden-nogyo", "2026-08-30"],
  ["hazuki-minori", "cultivar", null, "niigata-pref-shokuhin-ryutsu", "2026-08-30"],
  ["satoyama-no-tsubu", "cultivar", null, "fukushima-original-rice-honbu", "2026-08-30"],
  ["tsubusuke", "cultivar", null, "chiba-kome-juyo-kyogikai", "2026-08-30"],
  ["ryu-no-hitomi", "brand", "いのちの壱", "ja-zennoh-gifu", "2026-08-30"],
  ["koi-no-yokan", "cultivar", null, "yamaguchi-okome-ryutsu-council", "2026-08-30"],
];

/**
 * Rows not yet in general retail circulation (verified 2026-12-26).
 * ゆきまんてん: 2026-10-10 pre-debut limited sale only, formal debut
 * autumn 2027; no general retail yet, so no shop links anywhere.
 * Everything else in the catalogue is on sale (incl. なつひめ and
 * えみほころ, both selling 2026 crop; コ・ノ・ホ・シ debuted
 * 2025-09 and 2026 crop is listed on JA Town / Rakuten).
 */
const PRE_DEBUT: Record<string, string> = {
  yukimanten:
    "2027年秋に正式デビュー予定です。2026年産はプレデビューの少量のみで、一般販売はこれからです。",
};

export const riceRegistry: Record<string, RiceRegistryRow> = Object.fromEntries(
  ROWS.map(([id, entity_type, parent, body, created_at]) => [
    id,
    {
      entity_type,
      ...(parent ? { parent_cultivar: parent } : {}),
      evidence_level: ESTIMATE,
      ...(body ? { promotion_body_id: body } : {}),
      market_status: PRE_DEBUT[id] ? ("pre_debut" as const) : ("on_sale" as const),
      ...(PRE_DEBUT[id] ? { market_note: PRE_DEBUT[id] } : {}),
      created_at,
      updated_at: UPDATED,
    },
  ])
);
