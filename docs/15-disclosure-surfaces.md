# 公开披露表面清单（正本）

改 **Amazon / PR / 乐天クレジット / 味わい免责** 时先读本文，再只改 `src/lib/affiliate.ts`（乐天官方 HTML 只改 `src/lib/rakuten/credit.ts`）。不要在组件里再写一份定型文，也不要全仓 grep 一遍。

条文与各社链接仍看 [14-affiliate-programs.md](./14-affiliate-programs.md)。乐天 API 隔离看 [13-affiliate-compliance.md](./13-affiliate-compliance.md)。本文不是法律意见。

---

## 1. 分层（能少则少）

| 层 | 显示什么 | 为什么 |
| --- | --- | --- |
| CTA 旁 | 「PR｜外部リンクにはアフィリエイト広告を含みます。」（12px・茶色、リンク区の直上） | ステマ規制（景表法5条3号指定告示、2023-10-01施行）運用基準：広告であることが最初に目に入る位置・リンク近傍で、平均的な大きさ・背景と区別できる色で判別できること。2026-12-24 合規复核で页脚のみ開示を改めた（2026-11-12 の全廃決定は撤回） |
| `SiteFooter`（全站唯一 `full`） | Amazon 第 5 条 + `AFFILIATE_PR_NOTICE`（含「アフィリエイト広告」）+ 乐天官方クレジット + `TASTE_DISCLAIMER` | Amazon 目立つ位置；乐天クレジットガイド；产品诚实 |
| `/terms` | `AFFILIATE_PR_NOTICE_DETAIL`（列 ASP）+ Amazon 定型 + 不赞助声明 | 名单只放法务页 |
| `/privacy` `/tokushoho` | privacy=计量与 Cookie；tokushoho=特商法表。味わい长说明互链 `/terms` §3，勿三页复读 | 不是 chrome 定型，勿与 CTA 文案混用 |

**不要做：** 购买卡再贴一遍 Amazon 墙；CTA 下列 Amazon / 楽天；把 `AFFILIATE_PR_NOTICE_DETAIL` 贴进页脚。

---

## 2. 文案常量（只改这里）

文件：[`src/lib/affiliate.ts`](../src/lib/affiliate.ts)

| 常量 | 用途 |
| --- | --- |
| `AMAZON_ASSOCIATE_DISCLOSURE` | Amazon 运营规约第 5 条。只进 `AffiliateDisclosure` `full` 与 `/terms` |
| `AFFILIATE_PR_LABEL` | 「PR」。CTA 旁開示の冒頭ラベル（`ShopLinksStrip` / `DoguAmazonLink`） |
| `AFFILIATE_PR_NOTICE` | 页脚 `full` 内の短句。必须含「アフィリエイト広告」 |
| `AFFILIATE_PR_NOTICE_DETAIL` | `/terms` 专用，列 ASP |
| `TASTE_DISCLAIMER` | 页脚 |
| `TASTE_DISCLAIMER_DETAIL` | 現在は画面未使用（定数は残置）。overlay / 事典の `DISCLAIMER` は短い `TASTE_DISCLAIMER`（v1.42.2〜） |

乐天官方 HTML（**不得改标签**）：[`src/lib/rakuten/credit.ts`](../src/lib/rakuten/credit.ts) → `RAKUTEN_WEB_SERVICE_CREDIT_HTML`。

组件：[`src/components/AffiliateDisclosure.tsx`](../src/components/AffiliateDisclosure.tsx)

- 単一形のみ（Amazon + 短 PR + 乐天クレジット）。CTA 旁の PR 明示は `src/components/PrNotice.tsx`（`ShopLinksStrip` と単独リンクで共用）と `DoguAmazonLink` が担う（2026-12-24〜）

页脚：[`src/components/SiteFooter.tsx`](../src/components/SiteFooter.tsx)（唯一默认 `full`）。

---

## 3. 画面表面

| 表面 | 文件 | 披露 |
| --- | --- | --- |
| 首页 Desktop 右栏「お店で探す」 | `FlavorMatrix.tsx` + `RecommendationRail.tsx` → `ShopLinksStrip` `expandMode="disclosure"` | CTA 旁 PR 明示（展開前から見える）。Amazon 定型は同页 `SiteFooter` |
| 首页 Mobile 地图下商店条 | `FlavorMatrix.tsx` 同上 | 同上 |
| 品鉴 overlay 顶部条 | `PurchaseLead` → `ShopLinksStrip` | CTA 旁 PR 明示 |
| 品鉴 overlay / ライブラリ `#km-purchase` | `PurchaseLinks` → `RiceProductCard` → `ShopLinksStrip` | CTA 旁 PR 明示。Amazon 定型は同页 `SiteFooter`（overlay 无页脚，靠 `/terms` 与ライブラリ页脚） |
| 銘柄ページ見出し下の一行リンク | `LibraryRiceDossier.tsx` | 直上に `PrNotice` |
| 料理ページ見出し下・比較表の行内リンク | `PairView.tsx`、`ComparisonTable.tsx` | 見出し下リンクの直後と、表の直上に `PrNotice` |
| 自由比較の一行リンク | `FreeCompare.tsx` | 直上に `PrNotice` |
| ライブラリ一覧・記事 | `src/app/library/page.tsx`、`library/[id]/page.tsx` | `SiteFooter` = `full`。一覧の行にお店リンクは置かない |
| 法务三页 | `LegalPage.tsx` | 同上 |
| 首页整体 | `src/app/page.tsx` | `SiteFooter` = `full`（1.69.0 起）。Amazon 第 5 条只在页脚出现一次 |

`ShopLinksStrip` の `disclosure` 既定値は `pr` で、リンク区直上に PR 明示を描画する（2026-12-24〜）。`none` は同一画面の直上に既に PR 明示がある場合のみ。道具页・記事の単独 Amazon リンクは `DoguAmazonLink` が同じ明示を持つ。

---

## 4. 法务页（正文，不是 chrome）

| 页 | 文件 | 写什么 |
| --- | --- | --- |
| 利用规约 §3–4 | `src/app/terms/page.tsx` | §3 味わい声明（他页可链来）。§4 DETAIL + Amazon 定型 + 不赞助 / 非乐天站；委托细节链 privacy |
| 隐私 §4 | `src/app/privacy/page.tsx` | 计量方名单（GA4 / Sentry）。Amazon Art.5 全文不重复，链 terms |
| 特商法 | `src/app/tokushoho/page.tsx` | 必填表格式字段；味わい注意链 terms §3 |

品味 overlay / 事典末的 `DISCLAIMER` 与 encyclopedia JSON 的 `caveats` 是**产品诚实**，不是 ASP 规则。不要删 tasting 免责去「少显示广告字」。

**SEO / 页首不要放免责。** `/library` 的 `metadata.description` 和 `LibraryBrowser` 首段是 Google 摘要来源。公的測定・編集評価は页脚与 `/terms`，不要写进 title / meta / H1 下第一句。

---

## 5. 试验

| 位置 | 约定 |
| --- | --- |
| `e2e/home.spec.ts` | 商店条に PR 明示あり（2026-12-24〜）；Amazon 定型は页脚に **1 条** |
| `e2e/brand.spec.ts` | `#km-purchase`：通販 tab 4 CTA → ふるさと tab 4 CTA；**页面上**（页脚即可）有 Amazon 定型、「アフィリエイト広告」、`Supported by Rakuten Developers` |
| `docs/test-specification.md` TS-BRAND-02 | 完整披露在页脚，不要求印在购买卡内 |

---

## 6. 改文案时的检查

1. 只改 `affiliate.ts`（和必要时的 `credit.ts`）。
2. `/terms` 应继续从同一常量引入，避免再手写第 5 条。
3. 首页的 Amazon 定型文只放页脚，不要加到地图或刊头里（e2e 会查）。CTA 旁 PR 明示は付ける。
4. 新 CTA 面：リンク区直上に PR 明示を必ず付ける（`ShopLinksStrip` 経由なら自動、単独リンクは `PrNotice` を置く）。页脚 `full` と `/terms` は併存。
5. 更新本节表格，而不是让下一次再全仓搜索。
