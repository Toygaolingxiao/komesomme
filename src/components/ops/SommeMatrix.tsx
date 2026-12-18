import { loadSproutStats, type SproutStats } from "@/lib/ops/sproutStats";

/**
 * somme 矩阵: 侍米師と Sprout を並べるサーバーコンポーネント。
 * /ops のセッション確認を通った後でのみ描画される（page.tsx 側）。
 * 固定で近7日。上部の区间切换（1d/7d/30d）は下の侍米師詳細だけに効く。
 */

export type MatrixKomeKpis = {
  sessions: number;
  pageViews: number;
  purchaseClicks: number;
};

const CONSOLES: Array<{ label: string; href: string }> = [
  { label: "Search Console", href: "https://search.google.com/search-console" },
  { label: "GA4", href: "https://analytics.google.com/" },
  { label: "AdSense", href: "https://www.google.com/adsense/" },
];

function num(value: number): string {
  return value.toLocaleString("zh-CN");
}

function KpiRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-baseline justify-between border-t border-[#2a211a] py-2.5">
      <span className="text-[11px] tracking-[0.16em] text-[#9a8774]">{label}</span>
      <span className="font-serif text-2xl font-semibold tabular-nums text-[#fff5e5]">
        {num(value)}
      </span>
    </div>
  );
}

function SiteCard({
  name,
  domain,
  children,
}: {
  name: string;
  domain: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[1.5rem] border border-[#3d2f24] bg-[#1a1410]/80 p-5">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="font-serif text-xl text-[#fff5e5]">{name}</h3>
        <span className="font-mono text-[11px] text-[#766658]">{domain}</span>
      </div>
      <div className="mt-3">{children}</div>
      <div className="mt-4 flex flex-wrap gap-2 border-t border-[#2a211a] pt-4">
        {CONSOLES.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#3d2f24] px-3 py-1.5 text-xs text-[#cbb9a4] transition hover:border-[#e56b3f] hover:text-[#fff5e5]"
          >
            {item.label} ↗
          </a>
        ))}
      </div>
    </section>
  );
}

function Unavailable({ reason }: { reason: string }) {
  return (
    <p className="rounded-xl border border-[#d49a2a]/35 bg-[#d49a2a]/10 px-3 py-2.5 text-xs leading-relaxed text-[#f0d59a]">
      {reason}
    </p>
  );
}

function pct(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

function delta(current: number, previous: number): string {
  if (previous === 0) return current === 0 ? "±0" : "新規";
  const change = ((current - previous) / previous) * 100;
  return `${change >= 0 ? "+" : ""}${change.toFixed(0)}%`;
}

function KpiDeltaRow({
  label,
  value,
  previous,
}: {
  label: string;
  value: number;
  previous: number;
}) {
  return (
    <div className="flex items-baseline justify-between border-t border-[#2a211a] py-2.5">
      <span className="text-[11px] tracking-[0.16em] text-[#9a8774]">{label}</span>
      <span className="flex items-baseline gap-2">
        <span className="text-[11px] tabular-nums text-[#766658]">
          前期比 {delta(value, previous)}
        </span>
        <span className="font-serif text-2xl font-semibold tabular-nums text-[#fff5e5]">
          {num(value)}
        </span>
      </span>
    </div>
  );
}

function RankTable({
  title,
  rows,
}: {
  title: string;
  rows: Array<{ key: string; label: string; value: string }>;
}) {
  if (rows.length === 0) return null;
  return (
    <div className="mt-4">
      <h4 className="text-[11px] tracking-[0.16em] text-[#9a8774]">{title}</h4>
      <table className="mt-2 w-full text-left text-sm">
        <tbody>
          {rows.map((row) => (
            <tr key={row.key} className="border-t border-[#2a211a]">
              <td className="max-w-[260px] truncate py-2 text-[#fff5e5]">{row.label}</td>
              <td className="py-2 text-right tabular-nums text-[#cbb9a4]">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const STAGE_LABELS: Record<string, string> = {
  prenatal_care: "妊活",
  pregnancy: "妊娠",
  postpartum: "産後",
  childcare: "育児",
};
const PAGE_TYPE_LABELS: Record<string, string> = {
  home: "首页",
  checklists: "清单索引",
  stage: "阶段页",
  months: "逐月索引",
  month: "逐月页",
  topic: "专题页",
  settings: "设置",
  manual: "手册",
  privacy: "隐私",
  terms: "条款",
  tokusho: "特商法",
  other: "其他",
};
const RETURNING_LABELS: Record<string, string> = {
  new: "新访",
  "1d": "1天后回访",
  "2-7d": "2-7天回访",
  "8-30d": "8-30天回访",
  "31d+": "31天+回访",
};

function SproutBody({ data }: { data: SproutStats }) {
  const k = data.kpis;
  const prev = data.previous;
  return (
    <>
      <KpiDeltaRow label="会话" value={k.sessions} previous={prev.sessions} />
      <KpiDeltaRow label="浏览" value={k.pageViews} previous={prev.pageViews} />
      <KpiDeltaRow label="勾选操作" value={k.toggles} previous={prev.toggles} />
      <KpiDeltaRow label="联盟点击" value={k.affiliateClicks} previous={prev.affiliateClicks} />
      <KpiRow label="站内搜索" value={k.searches} />
      <KpiRow label="分享" value={k.shares} />
      <KpiRow label="危险信号页浏览" value={k.dangerViews} />
      <KpiRow label="反馈" value={data.feedbackCount} />
      <p className="mt-3 text-[11px] leading-relaxed text-[#766658]">
        联盟/浏览 {pct(data.rates.affiliatePerView)} · 勾选/浏览 {pct(data.rates.togglePerView)} ·
        搜索/浏览 {pct(data.rates.searchPerView)} · 分享/浏览 {pct(data.rates.sharePerView)} ·
        回访率 {pct(data.rates.returningRate)}
      </p>
      <RankTable
        title="漏斗"
        rows={data.funnel.map((row) => ({
          key: row.id,
          label: row.label,
          value: num(row.count),
        }))}
      />
      <RankTable
        title="按日（浏览 / 勾选 / 联盟）"
        rows={data.byDay.slice(-7).map((row) => ({
          key: row.day,
          label: row.day,
          value: `${num(row.pageViews)} / ${num(row.toggles)} / ${num(row.affiliateClicks)}`,
        }))}
      />
      <RankTable
        title="页面类型"
        rows={data.pageTypes.map((row) => ({
          key: row.id,
          label: PAGE_TYPE_LABELS[row.id] ?? row.id,
          value: num(row.count),
        }))}
      />
      <RankTable
        title="阶段页浏览"
        rows={data.stages.map((row) => ({
          key: row.id,
          label: STAGE_LABELS[row.id] ?? row.id,
          value: num(row.count),
        }))}
      />
      <RankTable
        title="逐月页浏览"
        rows={data.months.map((row) => ({ key: row.id, label: row.id, value: num(row.count) }))}
      />
      <RankTable
        title="专题页浏览"
        rows={data.topics.map((row) => ({ key: row.id, label: row.id, value: num(row.count) }))}
      />
      <RankTable
        title="条目勾选热度（勾上 / 操作）"
        rows={data.topItems.slice(0, 10).map((row) => ({
          key: row.id,
          label: row.id,
          value: `${num(row.checks)} / ${num(row.toggles)}`,
        }))}
      />
      <RankTable
        title="搜索词"
        rows={data.searchTerms.slice(0, 10).map((row) => ({
          key: row.id,
          label: row.id,
          value: num(row.count),
        }))}
      />
      <RankTable
        title="联盟点击按商家"
        rows={data.affiliateByMerchant.map((row) => ({
          key: row.id,
          label: row.id,
          value: num(row.count),
        }))}
      />
      <RankTable
        title="分享按渠道"
        rows={data.sharesByMethod.map((row) => ({
          key: row.id,
          label: row.id,
          value: num(row.count),
        }))}
      />
      <RankTable
        title="来源（会话 / 浏览）"
        rows={data.sources.map((row) => ({
          key: row.id,
          label: row.id === "direct" ? "直接访问" : row.id,
          value: `${num(row.sessions)} / ${num(row.views)}`,
        }))}
      />
      <RankTable
        title="落地页（会话）"
        rows={data.landingPages.slice(0, 5).map((row) => ({
          key: row.path,
          label: row.path,
          value: num(row.sessions),
        }))}
      />
      <RankTable
        title="热门页"
        rows={data.topPages.slice(0, 5).map((row) => ({
          key: row.path,
          label: row.path,
          value: num(row.views),
        }))}
      />
      <RankTable
        title="语言分布"
        rows={data.languages.map((row) => ({
          key: row.id,
          label: row.id,
          value: num(row.count),
        }))}
      />
      <RankTable
        title="回访分布（会话）"
        rows={data.returning.map((row) => ({
          key: row.id,
          label: RETURNING_LABELS[row.id] ?? row.id,
          value: num(row.count),
        }))}
      />
      <p className="mt-4 text-[11px] leading-relaxed text-[#766658]">
        数据源 {data.source || "Sprout stats 接口"}
        {data.generatedAt ? ` · 生成于 ${data.generatedAt}` : ""}
        {data.note ? ` · ${data.note}` : ""}
        {" · 新粒度埋点自 2026-12-18 起积累，旧事件无维度字段"}
      </p>
    </>
  );
}

export async function SommeMatrix({ kome }: { kome: MatrixKomeKpis | null }) {
  const sprout = await loadSproutStats("7d");
  return (
    <section className="mt-8">
      <div className="mb-4 flex items-baseline gap-3">
        <h2 className="font-serif text-lg font-semibold text-[#fff5e5]">somme 矩阵</h2>
        <span className="h-px flex-1 translate-y-[-4px] bg-[#3d2f24]" />
        <span className="text-[11px] text-[#766658]">固定近 7 日，不随上方区间切换</span>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <SiteCard name="侍米師" domain="komesomme.jp">
          {kome ? (
            <>
              <KpiRow label="会话" value={kome.sessions} />
              <KpiRow label="浏览" value={kome.pageViews} />
              <KpiRow label="购入点击" value={kome.purchaseClicks} />
              <p className="mt-4 text-[11px] leading-relaxed text-[#766658]">
                本站 access_events 自记。明细在下方，可切 1d / 7d / 30d。
              </p>
            </>
          ) : (
            <Unavailable reason="取数失败：本站这一窗的数据没有读到。" />
          )}
        </SiteCard>
        <SiteCard name="Sprout" domain="sprout.sommeatlas.com">
          {sprout.ok ? <SproutBody data={sprout.data} /> : <Unavailable reason={sprout.reason} />}
        </SiteCard>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-[#766658]">
        外部后台为通用入口，进站后切换对应站点属性。AdSense 两站均审核中（2026-12-18 提交），
        通过前后台没有收益数据。
      </p>
    </section>
  );
}

export function SommeMatrixFallback() {
  return (
    <section className="mt-8">
      <div className="mb-4 flex items-baseline gap-3">
        <h2 className="font-serif text-lg font-semibold text-[#fff5e5]">somme 矩阵</h2>
        <span className="h-px flex-1 translate-y-[-4px] bg-[#3d2f24]" />
      </div>
      <p className="text-xs tracking-wide text-[#9a8774]">矩阵取数中…</p>
    </section>
  );
}
