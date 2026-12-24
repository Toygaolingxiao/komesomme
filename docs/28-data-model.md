# 数据模型（实体・字段・关系）

2026-12-24 数据库整理（v1.68.0）后定版。体检报告见
`~/workspace/goals/komesomme-renovation/files/database-audit-2026-12-24.md`。
Supabase 表结构见 [04-database.md](./04-database.md)，本文管的是**站内数据的实体划分**：
哪些东西是独立实体、字段在哪、谁引用谁、新数据进来要登记什么。

一句话：打分与文案的正本是 TypeScript / JSON，DB 是发布与检索缓存。
新实体先在站内数据里成立，seed 跟着走，不反过来。

## 现在的实体

| 实体 | 位置 | 主键 | 数量（2026-12-24） |
| --- | --- | --- | --- |
| 銘柄（打分・文案） | `src/data/rice/sources/*.ts` | `id`（kebab） | 110 |
| 銘柄登记（类型・证据・日期・推广主体） | `src/data/rice/registry.ts` | 銘柄 `id` | 110 |
| 推广主体 | `src/data/rice/promotionBodies.ts` | `id`（kebab） | 39 |
| 百科記事 | `src/data/rice/encyclopedia/articles/*.json` | 銘柄 `id` | 110 |
| claims（逐条出处断言） | `src/data/rice/encyclopedia/claims/*.json` | 銘柄 `id` 内数组 | 285 条 |
| 出典 | `src/data/rice/encyclopedia/sources/registry.json` | `id` | 18 |
| 特A（産地品種・年次） | `src/data/rice/tokuA.ts` | 銘柄 `id` | 22（令和7年産） |
| 料理页 | `src/data/editorial/pairings.ts` | slug | 13 |
| 特集 | `src/data/editorial/collections.ts` | slug | 8 |
| 読み物分类 | `src/data/editorial/readings.ts` | slug | 3 货架 |
| 中英名 | `src/data/rice/brandI18n.ts` | 銘柄 `id` | 110 |

关系：銘柄是中心。登记、百科、claims、特A、中英名都以銘柄 `id` 挂靠；
推广主体被多个銘柄引用（`promotion_body_id`）；百科 `sourceIds` 引用出典；
料理页与特集引用銘柄 id 列表；文章与品牌页互链走 `brandArticles.ts`。

运行时カタログ（`src/data/rice/catalog.ts`）= sources 经 derive 补齐派生字段，
经 `cultivarDedup` 做正規名化（魚沼・佐渡・龍の瞳等少数行的 id/名称定版），
再合并 registry 元数据。旧 overlay 草稿 78 条已于 2026-12-24 删除
（52 条同名不生效、其余被去重合并，生效集零变化已脚本验证），
`overlay.ts` 只留空导出说明，禁止再往里加数据。

## 銘柄登记字段（registry.ts）

每条銘柄必须有一行登记，`npm run validate:rice` 强制，缺行直接失败。

| 字段 | 取值 | 说明 |
| --- | --- | --- |
| `entity_type` | `cultivar` / `brand` / `origin_branch` | 品种本身 / 品牌商标名 / 同品种产地分支 |
| `parent_cultivar` | 品种名 | brand 与 origin_branch 必填，如龍の瞳→いのちの壱、結びの神→三重23号、雪ほたか→コシヒカリ |
| `evidence_level` | 见下 | 味觉指标的证据等级 |
| `tasted_at` | `YYYY-MM-DD` | 仅 `tasted_home` 时必填 |
| `promotion_body_id` | 推广主体 id | 核实到的才填，全国銘柄可空 |
| `created_at` | `YYYY-MM-DD` | 进库日期。原始 106 条用百科生成日 2026-08-30（仓库内最早可查日期，不代表打分起始日），后加的用实际加入日 |
| `updated_at` | `YYYY-MM-DD` | 该行最近一次登记复查日 |

类型分布（2026-12-24）：cultivar 102、brand 4（龍の瞳・銀の朏・雪ほたか・結びの神）、
origin_branch 4（コシヒカリ魚沼産・佐渡産、仁多米、ヒノヒカリ長崎産）。

### 证据等级（evidence_level）

| 值 | 含义 | 能否改指标 |
| --- | --- | --- |
| `tasted_home` | 自购回家炊过，`tasted_at` 记日期 | 能，按实食调整 |
| `tasted_out` | 只在店里/饭团吃过 | 不能，炊法不是米的功劳 |
| `official_estimate` | 官方说法推定，未实食 | — |
| `unverified` | 官方信息也薄，未实食 | — |

2026-12-24 全 110 条都是 `official_estimate`。厂家寄的样品试吃后，
页面要标明提供品；好吃不好吃如实写，指标该降就降。
品牌页底部有一行小字按等级说明依据，不做徽章。

## 推广主体（promotionBodies.ts）

推广一个銘柄的主体：県のブランド推進協議会、JA 県本部、県庁、育成机构。
字段：`id`、`name`（正式名）、`type`（council/ja/pref_gov/research/other）、
`prefectures`、`website`、`x`、`instagram`、`line`、`email`（公开問い合わせ邮箱）、
`contact_form`、`phone`、`address`、`verified_on`、`source_urls`。

规矩：只填在官方页面核实到的渠道，`verified_on` 记核实日，`source_urls` 附出处；
核不到的字段留空，不猜、不填私人联系方式。validate 强制 `verified_on` 与
`source_urls` 非空、渠道 URL 为 https。
同県多銘柄共用一个主体；「全国」7 条没有单一主体，`promotion_body_id` 留空。
ゆうだい21 挂宇都宮大学（育成机构），不挂栃木県。
2026-12-24 首批 39 个主体（38 県各一 + 宇都宮大学），覆盖 103/110 条銘柄；
渠道覆盖：website 37、X 12、Instagram 21、LINE 3、email 18、表单 4、电话 37、地址 36。
没填的是官方页面没核到的，不是漏填——复查时补，更新 `verified_on`。

## 日期字段约定

- 銘柄：`created_at` / `updated_at`（registry）。改打分或文案时顺手更新 `updated_at`。
- 百科：`generatedAt` / `revisedAt` / `revisionSource` 已有，保留。
- 出典：`accessed_on`；推广主体：`verified_on`。渠道会变，复查时更新日期。
- 特A：整表带年次（`TOKU_A_YEAR_LABEL`），2027 年 2 月令和8年産公布时整表重建。

## DB seed 的关系

`seed:rice` 把カタログ写进 `rice_brands` / `rice_profile_details`（含 embedding），
`seed:encyclopedia` 写出典・記事・claims。registry 与推广主体目前**只在站内数据**，
DB 没有对应列，seed 脚本按显式列名写入，不受新字段影响。
将来相談要按证据等级或推广主体检索时，再加 migration 把这两块同步进 DB。

## Gate 3 后再加的实体（只设计，不建空表）

| 实体 | 用途 | 前置 |
| --- | --- | --- |
| 産地层（県・産地页） | 县页长尾搜索；「全国」7 条的挂法在此定 | 流量过 Gate 3 |
| 术语层（glossary） | 精米歩合・特A・低アミロース等术语页 | 同上 |
| 商品层（SKU） | 同銘柄的不同规格/生产者商品，交易入口前置 | 变现路线定版后 |
| 试吃记录表 | 日期・炊饭器・水量・样品来源（自购/提供）・感受，支撑 `tasted_home` | 第一次实食时建 |
| 时效数字表 | 作付面積・% 等带年份数字结构化（数值/年份/确认日/出处） | 正文里 7 条 ha 先抽 |

品种/品牌/商品三层实体拆分（路由跟着分）是大改，排在 Gate 3 之后；
现在的 `entity_type` + `parent_cultivar` 是那次迁移的入场券，数据先标好。
