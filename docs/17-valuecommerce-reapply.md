# バリューコマース — 廃止記録と再採用

## 2026-11-10 再採用（この節が最新の運用）

運営者本人が自分の名義で再申請し、**2026-11-10 に媒体審査を通過**した（登録サイト「KomeSomme 侍米師」）。同日、Yahoo!ショッピング（即時提携、プログラムID 2025875）と提携済みになり、MyLink から得た SID/PID を Production env（`YAHOO_VC_SID` / `YAHOO_VC_PID`、Preview には置かない）に設定して転鎖を再開した。Yahoo は VC の商品/検索リンクのみ（手貼り公式短鎖の表・観測台・読み取りコードは 2026-12-18 撤去、表データのみ残置）。さとふる等のふるさと納税案件は提携承認が出た案件から順に、案件別の SID/PID（`SATOFULL_VC_*` 等）で有効化する。下記の廃止記録は 2026-09〜2026-11 の経緯として残す。

---

**2026-09 時点の記録： KomeSomme は ValueCommerce を採用しない。**

2026-08 にサイト登録が見送られたあと、再申請は行わない方針に切り替えた。Yahoo!ショッピング通販は **公式アフィリエイト短鎖**（`yahoo_shopping_affiliate_links` / `/ops/yahoo`）またはプレーン検索。ふるさと納税の Yahoo は寄附が成果対象外のため **常にプレーン検索**。さとふるはプレーン検索。楽天・Amazon は従来どおり。

## コード上の扱い

| 項目 | 状態 |
| --- | --- |
| `valueCommerceWrapEnabled()` | **常に false**（環境変数では再有効化しない） |
| `wrapValueCommerceIfReady` | 入力 URL をそのまま返す |
| `YAHOO_VC_*` / `SATOFULL_VC_*` / `VALUE_COMMERCE_WRAP` | `.env.example` から削除。Production にも置かない |
| 開示文 | `/terms`・`/privacy`・`AFFILIATE_PR_NOTICE_DETAIL` から VC 名を除去 |

旧・再申請自己点検の詳細は git 履歴（本ファイルの 2026-08 版）を参照。

関連: [14-affiliate-programs.md](./14-affiliate-programs.md)、[15-disclosure-surfaces.md](./15-disclosure-surfaces.md)。
