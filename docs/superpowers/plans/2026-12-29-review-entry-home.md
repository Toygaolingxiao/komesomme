# 审查入口改版：详细设计与执行计划

规格：[2026-12-29-review-entry-design.md](../specs/2026-12-29-review-entry-design.md)  
分支：`cursor/review-entry-home`（基于 1.68.10，目标 1.69.0）

## 详细设计

### 首页信息流

| 顺序 | 区块 | Desktop 1280×800 | Mobile 390×844 | 读者得到什么 |
| --- | --- | --- | --- | --- |
| 1 | H1、两三句、两个入口 | 左文右图，图 3:2 | 图在上、文在下 | 知道这里按味道选米 |
| 2 | 今夜のおかずから（6 道菜） | 一行六格，首屏内可见 | 两列三行 | 直接从今晚的菜进去 |
| 3 | きょうの三銘柄 / 新しい読みもの / 特集 | 三栏，各三行 | 依次堆叠 | 每天有变化的内容 |
| 4 | 地图、推荐、咨询 | 独占一屏 | 沿用原顺序 | 自己动手找 |
| 5 | 诊断卡、页脚 | 原样 | 原样 | 其他入口和运营信息 |

- 区块之间只用留白和细线，不加卡片框、阴影、角标。
- 图只用现有手绘。菜品 3:2，三栏缩略图 3:2。
- 不加入场动画。悬停只变字色。
- 首页保持服务端渲染，新区块不增加客户端状态。

### 连带改动

- 去掉 `globals.css` 里 `main.km-home` 的桌面滚动锁。地图外框自己保留一屏高。
- `FlavorMatrix` 的 H1 降为 H2；底部规约行和「きょうの読みもの」由刊头与页脚接手。
- 标着「味わいの地図」的链接改到 `/#matrix`。左上角标识仍回 `/`。
- `/?brand=` 打开详情时，页面同时停在地图处。
- 页脚带来 Amazon 定型文，首页只出现这一处。`docs/15` 与对应规则、e2e 同步。

### 库目录与法务页

- `/library` 去掉「お店」列、每行乐天链接和相关引用。
- `LegalShell` 增加可选的 `updated`。传了它的四个页面使用更疏的版式；长文页不传，外观不变。
- `/about` 补「評価のつけ方」一节，内容取自已公开的 `/ratings`。其他三页正文不动。

## 执行步骤

1. 测试先行：`latestReadings`、首页菜品数据的单测；首页、库目录、法务页的 e2e。
2. `src/lib/editorial/readings.ts`、`src/data/editorial/homeDishes.ts`。
3. `src/components/home/HomeMasthead.tsx`，接入 `page.tsx`，删除 `HomeReadingStrip`。
4. 滚动锁、`FlavorMatrix`、导航锚点。
5. `LibraryBrowser`、`LegalShell`、四个法务页。
6. 文档、规则、1.69.0。
7. lint、typecheck、validate:rice、unit、build、client-bundle、e2e，加电脑和手机截图。

合并和推送等 GAO 看过结果再定。
