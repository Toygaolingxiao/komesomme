export type ReadingCategoryId = "shokutaku" | "shin-hinshu" | "kaikata";

/** Shelves of the shared 読みもの index (articles and collections). */
export const READING_CATEGORIES: {
  id: ReadingCategoryId;
  label: string;
  note: string;
}[] = [
  {
    id: "shokutaku",
    label: "季節と食卓",
    note: "旬のおかずや食べ方に合わせて、銘柄を並べています。",
  },
  {
    id: "shin-hinshu",
    label: "新品種",
    note: "新しく生まれた品種の来歴と、産地での広がり方を見ます。",
  },
  {
    id: "kaikata",
    label: "買い方と道具",
    note: "売れている米や返礼品の選び方、炊く・保存する道具の案内です。",
  },
];

/** Which shelf each collection sits on. */
export const COLLECTION_CATEGORIES: Record<string, ReadingCategoryId> = {
  yakizakana: "shokutaku",
  "jugatsu-wase": "shokutaku",
  "shio-musubi": "shokutaku",
  "bento-cold": "shokutaku",
  shinmai: "shokutaku",
  nabe: "shokutaku",
  "toku-a": "shokutaku",
  "furusato-nozei": "kaikata",
};

export const READINGS: {
  href: string;
  art: string;
  date: string;
  title: string;
  dek: string;
  category: ReadingCategoryId;
  /** Last Tokyo day (YYYY-MM-DD) the home page features a seasonal piece. */
  featureUntil?: string;
}[] = [
  {
    href: "/articles/sametemo-oishii",
    art: "/brand-art/articles/sametemo-oishii.webp",
    date: "2026年12月29日",
    title: "年末年始、冷めてもおいしい米",
    dek: "作り置きとおせちのご飯に。冷めてからの持ちが高い19銘柄を、食べ方で三つに分けました。",
    category: "shokutaku",
  },
  {
    href: "/articles/top10-rice",
    art: "/brand-art/articles/top10-rice.webp",
    date: "2026年12月26日",
    title: "今いちばん売れている米ランキング",
    dek: "作付・販売・話題で見る、侍米師の10銘柄。1位はやっぱりあの米です。",
    category: "kaikata",
  },
  {
    href: "/articles/yukimanten",
    art: "/brand-art/articles/yukimanten.webp",
    date: "2026年12月18日",
    title: "雪若丸の子、ゆきまんてん",
    dek: "山形の日常米が新しくなります。プレデビューから2027年秋へ広がる米を見ます。",
    category: "shin-hinshu",
  },
  {
    href: "/articles/konohoshi",
    art: "/brand-art/articles/konohoshi.webp",
    date: "2026年12月14日",
    title: "兵庫の新しい星――コ・ノ・ホ・シ",
    dek: "出道から一気に広がる、高温に強い兵庫の新品種を見ます。",
    category: "shin-hinshu",
  },
  {
    href: "/articles/yudai21-contest",
    art: "/brand-art/brands/yudai21.webp",
    date: "2026年12月8日（12月9日更新）",
    title: "品評会の王者は、大学の試験田から来た",
    dek: "ゆうだい21が金賞の大半を取った品評会と、その米の来歴を見ます。",
    category: "shin-hinshu",
  },
  {
    href: "/articles/furusato-erabikata",
    art: "/brand-art/articles/furusato-erabikata.webp",
    date: "2026年12月26日（1月1日更新）",
    title: "枠の残りで決める、米の返礼品の選び方",
    dek: "大袋・定期便・産地応援。買い方の型で決める、米の返礼品。",
    category: "kaikata",
    featureUntil: "2026-12-31",
  },
  {
    href: "/articles/furusato-december",
    art: "/brand-art/articles/furusato-december.webp",
    date: "2026年12月11日（1月1日更新）",
    title: "12月、ふるさと納税の米ランキング",
    dek: "返礼品の米を、産地の顔ぶれと味の見立てで八銘柄並べました。",
    category: "kaikata",
    featureUntil: "2026-12-31",
  },
  {
    href: "/dogu",
    art: "/brand-art/articles/dogu.webp",
    date: "2026年12月11日",
    title: "米まわりの道具",
    dek: "炊飯器から米びつまで、米の味を落とさない道具を八点選びました。",
    category: "kaikata",
  },
];

export function readingCategoryLabel(id: ReadingCategoryId): string {
  return READING_CATEGORIES.find((row) => row.id === id)?.label ?? "";
}
