# UX 改善ロードマップ（アーカイブ）

**2026-08 時点で Phase 1–6 は完了。** このファイルは歴史記録。

| いま知りたいこと | 正本 |
| --- | --- |
| 画面・購入 UI・情報順 | [08-ui-design.md](./08-ui-design.md) |
| 1.0 門禁の記録 | [11-launch-checklist.md](./11-launch-checklist.md) |
| **1.x で次に作るもの** | [20-growth-plan.md](./20-growth-plan.md) §4.0 |
| 進め方 | [25-dev-playbook.md](./25-dev-playbook.md) |
| 計測イベント | `src/lib/analytics/` · 独立観測台 `ops.sommeatlas.com` · GA4（`NEXT_PUBLIC_GA_MEASUREMENT_ID`） |

## 完了したフェーズ（要約）

| Phase | テーマ |
| --- | --- |
| 1 | 購入導線 → 現行 `ShopLinksStrip`（通販 4 / ふるさと 3） |
| 2 | 詳細の情報階層 |
| 3 | 味わいの輪郭 |
| 4 | 地図・スライダー操作説明 |
| 5 | 似ている銘柄・回遊 |
| 6 | `track()` / `access_events` |

変えないもの: 推薦式・座標式・打分は合意なしに変えない。案内役は「侍米師（じべいし）」。
