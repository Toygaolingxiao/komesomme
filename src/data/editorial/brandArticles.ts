/**
 * Standalone article pages tied to a brand, linked one line from the
 * brand dossier when an entry exists. Keyed by catalog brand id.
 */
export const BRAND_ARTICLES: Record<string, { href: string; label: string }> =
  {
    yukimanten: {
      href: "/articles/yukimanten",
      label: "記事：雪若丸の子、ゆきまんてん――山形の日常米が新しくなる",
    },
    konohoshi: {
      href: "/articles/konohoshi",
      label: "記事：兵庫の新しい星――コ・ノ・ホ・シ、出道から広がる期待",
    },
    yudai21: {
      href: "/articles/yudai21-contest",
      label:
        "記事：品評会の王者は、大学の試験田から来た――ゆうだい21が今年も圧勝した話",
    },
  };
