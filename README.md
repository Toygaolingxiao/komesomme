# KomeSomme 侍米師

KomeSomme 侍米師（じべいし）は、日本のブランド米を味わいの地図から探すサイトです。

食べたい料理、今日の気分、合わせたいお酒を言葉にすると、地図上の位置と銘柄の解説から、今日の一膳が見えてきます。言葉にするのが面倒なときは、三つの質問に答えるだけの「侍米師の米診断」でも選べます。インストールは要りません。下の表から、動いているサイトと読み物へ進めます。番号は [`VERSION`](./VERSION)。

| 見たいもの | どこを開く |
| --- | --- |
| デモ（本番サイト） | [https://komesomme.jp](https://komesomme.jp) |
| プロジェクト紹介（短い概要） | [docs/00-overview.md](./docs/00-overview.md) |
| プロジェクト紹介（1.0.0 の記録） | [docs/assets/komesomme-1.0.0-case-study.html](./docs/assets/komesomme-1.0.0-case-study.html) |

## デモの見方

ブラウザで [https://komesomme.jp](https://komesomme.jp) を開きます。アカウントはありません。パソコンは画面幅を 100% のまま見る想定です。電話では、おすすめ、小さな地図、大きく見る、の順に下がります。

### 味わいの地図

[https://komesomme.jp](https://komesomme.jp)

左がすっきり澄む、右が甘みふくらむ。下が粒立ちしっかり、上がやわらか、ほどける。点の色は産地、形は米粒です。

1. 地図の好きな位置を置くか、スライダーを動かす
2. 右の「今日の一膳」から銘柄を開く
3. 料理やお酒、気分を言葉にするときは、下の入力に書いて送る。試し文は「ハイボールと唐揚げに合う米」

地図を触ると、近い銘柄が並びます。相談を送ると、探針はおすすめの位置へ移ります。

ヘッダ（画面が狭いときは下のタブ）から、次のページへ進めます。

| ページ | リンク | 中身 |
| --- | --- | --- |
| 料理で選ぶ | [https://komesomme.jp/pair](https://komesomme.jp/pair) | カレー、刺身、弁当、唐揚げなど、料理ごとの銘柄 |
| 唐揚げの例 | [https://komesomme.jp/pair/karaage](https://komesomme.jp/pair/karaage) | 一品のページ |
| ライブラリ | [https://komesomme.jp/library](https://komesomme.jp/library) | 銘柄の一覧 |
| 魚沼コシヒカリの例 | [https://komesomme.jp/library/koshihikari-uonuma](https://komesomme.jp/library/koshihikari-uonuma) | 由来、炊き方、お店で探す |
| 米診断 | [https://komesomme.jp/shindan](https://komesomme.jp/shindan) | 三つの質問（食卓、いつもの米、ご飯の好み）に答えると、今日の相棒米を本命・対抗・穴で出す。結果は専用リンクで共有できる |
| ピックアップ | [https://komesomme.jp/discover](https://komesomme.jp/discover) | きょうの三銘柄、旬の特集、読み物（記事） |
| 読み物の例 | [https://komesomme.jp/articles/konohoshi](https://komesomme.jp/articles/konohoshi) | 兵庫の新しい星――コ・ノ・ホ・シ（新品種の記事） |
| 米まわりの道具 | [https://komesomme.jp/dogu](https://komesomme.jp/dogu) | 炊飯器・土鍋・保存容器など8点 |
| 特集の例 | [https://komesomme.jp/collections/bento-cold](https://komesomme.jp/collections/bento-cold) | 「冷めても、弁当に」 |
| 産地から選ぶ | [https://komesomme.jp/prefectures](https://komesomme.jp/prefectures) | 日本地図から都道府県を選び、その土地の銘柄へ。県ごとの産地ページもある |
| 銘柄くらべ | [https://komesomme.jp/compare](https://komesomme.jp/compare) | 二つの銘柄を並べて、味わいの指標で比べる |

銘柄ページの「お店で探す」は二段です。見出しの直下に四つのお店への一行（Amazon / 楽天市場 / Yahoo! / メルカリ）があり、ページ下部の「購入の目安」では通販とふるさと納税（Amazonふるさと納税 / 楽天ふるさと納税 / ふるさと本舗 / ふるラボ）の切替になっています。開示はフッターと利用規約に置き、ページ本文にPR表記は出しません。当サイトでは米そのものは売りません。

法務のページは [利用規約](https://komesomme.jp/terms)、[プライバシーポリシー](https://komesomme.jp/privacy)、[特定商取引法に基づく表記](https://komesomme.jp/tokushoho) です。

## プロジェクト紹介の見方

紹介は二つです。先に短い概要、あとから一枚の記録、の順が読みやすいです。

### 1. 短い概要

[docs/00-overview.md](./docs/00-overview.md)

いまのサイトが誰向けで、本番に何があるかを数分で読めます。GitHub ではこのファイルを開くと、整形された文章になります。文書の一覧が要るときは [docs/README.md](./docs/README.md) です。

### 2. 1.0.0 の記録

[docs/assets/komesomme-1.0.0-case-study.html](./docs/assets/komesomme-1.0.0-case-study.html)

タイトルは「KomeSomme 1.0.0 — 技術実験の記録」です。本番サイトとは別の HTML で、背景、体験、設計、公開の判断までを一枚にしています。右上の「公開サイト」から [https://komesomme.jp](https://komesomme.jp) に戻れます。

ページ上部の順は、要点、体験、独自性、設計、検証、結論です。本文の「読む順番」では、流れ、体験、独自性、設計、検証、道筋、結論と続きます。

あとの改稿は [docs/assets/komesomme-1.4.1-case-study.html](./docs/assets/komesomme-1.4.1-case-study.html) にあります。紹介として開くのは 1.0.0 のほうです。

GitHub のファイル画面はソースが見えるだけで、ページとしては動きません。次のどちらかでブラウザに出してください。

1. ファイルを保存し、手元のブラウザで開く。リポジトリをクローンしているときは、`docs/assets/komesomme-1.0.0-case-study.html` をブラウザへドロップします。
2. リポジトリが公開になっているときは、このプレビューで開けます。  
   [htmlpreview: 技術実験の記録](https://htmlpreview.github.io/?https://github.com/Toygaolingxiao/komesomme/blob/main/docs/assets/komesomme-1.0.0-case-study.html)

## 開発者向け

Next.js 15 と Supabase で動いています。旧 URL の 308 は `src/middleware.ts` と `next.config` の redirects。末尾スラッシュは middleware が先に畳む。カタログは手書きの銘柄データから seed します。空のプロジェクトでは SQL Editor で [`0003_normalize_rice_catalog.sql`](./supabase/migrations/0003_normalize_rice_catalog.sql) のあと [`0004_restrict_embedding_access.sql`](./supabase/migrations/0004_restrict_embedding_access.sql)、[`0005_access_events.sql`](./supabase/migrations/0005_access_events.sql)、Yahoo 短鎖を使うなら [`0006_yahoo_shopping_affiliate_links.sql`](./supabase/migrations/0006_yahoo_shopping_affiliate_links.sql) を実行してください。0001 / 0002 は既存環境向けで、新規には不要です。Vercel 本番の env は [docs/vercel-production.md](./docs/vercel-production.md)。

```bash
npm install
cp .env.example .env.local
npm run validate:rice
npm run seed:rice
npm run dev
```

`.env.local` は `.env.example` をコピーして埋める。変数の意味は [docs/vercel-production.md](./docs/vercel-production.md)。

`npm run validate:rice` は 80 件以上、ID / 名称の重複なし、魚沼・佐渡・仁多・龍の瞳の独立行を見ます。禁止語は warning です。

`npm run seed:rice` は 108 銘柄に embedding を付け、`rice_regions` / `rice_brands` / `rice_profile_details` へ upsert します。読み取りは VIEW `rice_catalog`。embedding モデルを変えたら再シードが必要です。地域色の正本は `src/lib/rice/regions.ts`。既存プロジェクトは `0011_rice_region_appetite_colors.sql` か `npm run seed:rice` で `rice_regions.color` を揃えます。

相談の短い返事は Gemini のモデルチェーン（`src/lib/gemini/modelChain.ts`。失敗時は OpenAI、それも失敗なら Flavor Bridge の reason）です。照合そのものは返事生成が落ちても Top 4 を返します。

銘柄の共有カードは事前生成して Cloudflare R2（`assets.komesomme.jp/share-cards/v1/`）に置き、カードの URL は静的ファイルがあればそちらへ 307 で転送し、無ければその場で描きます（`SHARE_CARD_STATIC=off` で転送だけ止められます）。生成は `scripts/warm-share-cards.mjs`、送信は `scripts/upload-share-cards.mjs` です。

### 手元での確認

http://localhost:3000 で:

- 点色が産地凡例と一致する
- Desktop で第一画面にページ全体のスクロールが出ない。マップが左ペインいっぱいに広がる。サイト説明の案内帯は HTML に残し、画面では届かない
- 探針やスライダーを動かすと、No.1 が常に最近傍
- 「ハイボールと唐揚げに合う米」で Top 4 が返る
- 銘柄事典 `/library/[id]` から通販 / ふるさと納税の各モールが開く（旧 `/{id}` はリダイレクト）
- 米診断 `/shindan` で三つの質問に答えると結果ページ `/shindan/r/…` が開き、各カードに「お店で探す」と「お得な買い方」が付く

本番 URL での確認手順と記録欄は [docs/smoke-test.md](./docs/smoke-test.md)。

### IndexNow（Bing などへの URL 通知）

所有確認のキーは `public/<key>.txt` にコミットしてあり、本番では `https://komesomme.jp/<key>.txt` としてそのまま配信されます。秘密ではないので、Vercel の環境変数は要りません。`next build` では送りません。本番にキーファイルが出たあと、手元で次を実行します。

```bash
npm run indexnow -- --dry-run
npm run indexnow
npm run indexnow -- https://komesomme.jp/library/yumepirika
```

引数なしは本番の sitemap.xml に載っている URL を送ります。渡した URL は `https://komesomme.jp/` のものだけ受け付けます。詳細は [docs/23-ai-search-geo.md](./docs/23-ai-search-geo.md)。

画面の約束は [docs/08-ui-design.md](./docs/08-ui-design.md)、DB は [docs/04-database.md](./docs/04-database.md)、技術振り返りは [docs/02-tech-retrospective.md](./docs/02-tech-retrospective.md)、構想からの経緯は [docs/12-product-journey.md](./docs/12-product-journey.md)（中文）、1.x 成長は [docs/20-growth-plan.md](./docs/20-growth-plan.md)（次の一手は §4.0）、進め方は [docs/25-dev-playbook.md](./docs/25-dev-playbook.md)、職業定位（運営者向け・中文）は [docs/22-career-positioning.md](./docs/22-career-positioning.md)、並行作業は [docs/24-collaboration.md](./docs/24-collaboration.md)（中文）、文書一覧は [docs/README.md](./docs/README.md)。バージョンは [`VERSION`](./VERSION)。
