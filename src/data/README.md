# 銘柄データ

実行時カタログと手書きソースの置き場。ロジック（derive / dedup / matrix）は `src/lib/rice/`。
全体の实体と関係は `docs/28-data-model.md` を参照。

```text
src/data/
├── riceProfilesV2.ts          # 互換 shim → rice/catalog.ts
└── rice/
    ├── index.ts               # RiceSource 集約（@/data/rice）
    ├── sources/               # 地域別手書き RiceSource（打分・文案の正本）
    ├── registry.ts            # 銘柄ごとの类型・证据等级・推广主体・日期
    ├── promotionBodies.ts     # 推广主体（協議会・JA・県）と公式渠道
    ├── overlay.ts             # 廃止済み（2026-12-24 空に）。新規追加禁止
    ├── encyclopedia/          # 百科記事・claims・出典 registry
    └── catalog.ts             # derive → dedup → registry 合并の実行時カタログ
```

| ファイル | 役割 | seed / マップ |
| --- | --- | --- |
| `rice/sources/*.ts` | 地域別 `RiceSource`。打分と文案の正本 | 使う（derive 入力） |
| `rice/registry.ts` | 类型・母品种・证据等级・推广主体・创建/更新日期。新銘柄は行追加必須（validate が落とす） | カタログに合并 |
| `rice/promotionBodies.ts` | 推广主体と公式渠道。公式ページで確認できたものだけ、確認日付き | 品牌页の小字リンク |
| `rice/catalog.ts` | derive → `cultivarDedup`（正規名化のみ）→ registry 合并 | 使う |
