import { kpiDelta, type OpsRange } from "@/lib/ops/aggregate";
import { loadSproutStats, type SproutStats } from "@/lib/ops/sproutStats";

/**
 * somme 矩阵: 侍米師と Sprout を同口径で並べるサーバーコンポーネント。
 * /ops のセッション確認を通った後でのみ描画される（page.tsx 側）。
 * 区间は上部の 1d/7d/30d と連動する（?range= 経由で page.tsx から渡る）。
 * 数字が取れない側は理由を出す。数字は作らない。
 */

export type MatrixKome = {
  sessions: number;
  pageViews: number;
  purchaseClicks: number;
  consultSubmits: number;
  purchasePerView: number;
  byDay: Array<{ day: string; pageViews: number }>;
  previous?: { sessions: number; pageViews: number; purchaseClicks: number };
};

const RANGE_LABEL: Record<OpsRange, string> = {
  "1d": "近 24 小时",
  "7d": "近 7 日",
  "30d": "近 30 日",
};

const CONSOLES: Array<{ label: string; href: string }> = [
  { label: "Search Console", href: "https://search.google.com/search-console" },
  { label: "GA4", href: "https://analytics.google.com/" },
  { label: "AdSense", href: "https://www.google.com/adsense/" },
];

function num(value: number): string {
  return value.toLocaleString("zh-CN");
}

function pct(rate: number): string {
  return `${(rate * 100).toFixed(1)}%`;
}

function formatJst(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Tokyo",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

/** 涨跌标记。上一窗为 0 / 无数据时不硬算。 */
function Delta({ delta }: { delta: number | null | undefined }) {
  if (delta === undefined) return <span className="text-[#5f5042]">上一窗 —</span>;
  if (delta === null) return <span className="text-[#5f5042]">上一窗为 0</span>;
  if (delta === 0) return <span className="text-[#766658]">— 持平</span>;
  const up = delta > 0;
  return (
    <span className={up ? "text-[#9dbb63]" : "text-[#d98a63]"}>
      {up ? "▲" : "▼"} {Math.abs(delta * 100).toFixed(0)}%
    </span>
  );
}

/** 纯 SVG sparkline。点数不足 2 时不画，免得假装有趋势。 */
function Sparkline({
  points,
  stroke,
  label,
}: {
  points: number[];
  stroke: string;
  label: string;
}) {
  if (points.length < 2) {
    return <span className="text-[11px] text-[#5f5042]">趋势点不足</span>;
  }
  const width = 120;
  const height = 28;
  const max = Math.max(...points, 1);
  const step = width / (points.length - 1);
  const coords = points.map((value, index) => [
    index * step,
    height - 2 - (value / max) * (height - 5),
  ]);
  const line = coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const [lastX, lastY] = coords[coords.length - 1];
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className="shrink-0"
    >
      <polyline points={line} fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx={lastX} cy={lastY} r="2.2" fill={stroke} />
    </svg>
  );
}

/** 同口径对比行：指标 | 侍米師 | Sprout，行行对齐；底部细条是两站占比。 */
function CompareRow({
  label,
  note,
  kome,
  sprout,
  komeDelta,
  sproutDelta,
}: {
  label: string;
  note?: string;
  kome: number | null;
  sprout: number | null;
  komeDelta?: number | null;
  sproutDelta?: number | null;
}) {
  const total = (kome ?? 0) + (sprout ?? 0);
  const komeShare = total > 0 && kome !== null ? kome / total : null;
  return (
    <div className="border-t border-[#2a211a] py-3">
      <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-4 sm:grid-cols-[180px_1fr_1fr]">
        <div className="min-w-0">
          <p className="text-[13px] text-[#cbb9a4]">{label}</p>
          {note ? <p className="mt-0.5 text-[11px] text-[#766658]">{note}</p> : null}
        </div>
        <div className="text-right sm:text-left">
          <p className="font-serif text-[26px] font-semibold leading-none tabular-nums text-[#fff5e5]">
            {kome === null ? "—" : num(kome)}
          </p>
          <p className="mt-1 text-[11px] tabular-nums">
            <Delta delta={komeDelta} />
          </p>
        </div>
        <div className="text-right sm:text-left">
          <p className="font-serif text-[26px] font-semibold leading-none tabular-nums text-[#fff5e5]">
            {sprout === null ? "—" : num(sprout)}
          </p>
          <p className="mt-1 text-[11px] tabular-nums">
            <Delta delta={sproutDelta} />
          </p>
        </div>
      </div>
      {komeShare !== null ? (
        <div
          className="mt-2.5 flex h-[3px] overflow-hidden bg-[#2a211a]"
          role="img"
          aria-label={`${label} 两站占比：侍米師 ${pct(komeShare)}，Sprout ${pct(1 - komeShare)}`}
        >
          <span className="bg-[#d49a2a]" style={{ width: `${komeShare * 100}%` }} />
          <span className="bg-[#7ca83b]" style={{ width: `${(1 - komeShare) * 100}%` }} />
        </div>
      ) : null}
    </div>
  );
}

/** 榜单：名次 + 名称 + 占比条 + 等宽右对齐数字。 */
function RankedList({
  title,
  rows,
  emptyText,
  barClass,
}: {
  title: string;
  rows: Array<{ key: string; label: string; value: number; mono?: boolean }>;
  emptyText: string;
  barClass: string;
}) {
  const max = Math.max(...rows.map((row) => row.value), 0);
  return (
    <div>
      <h4 className="text-[11px] tracking-[0.16em] text-[#9a8774]">{title}</h4>
      {rows.length === 0 ? (
        <p className="mt-3 border-t border-[#2a211a] py-3 text-xs text-[#766658]">{emptyText}</p>
      ) : (
        <ol className="mt-1">
          {rows.map((row, index) => (
            <li key={row.key} className="border-t border-[#2a211a] py-2">
              <div className="flex items-baseline gap-2.5">
                <span className="w-4 shrink-0 text-right font-mono text-[11px] tabular-nums text-[#766658]">
                  {index + 1}
                </span>
                <span
                  className={`min-w-0 flex-1 truncate text-[13px] text-[#f6ebdd] ${
                    row.mono ? "font-mono text-[12px]" : ""
                  }`}
                  title={row.label}
                >
                  {row.label}
                </span>
                <span className="shrink-0 tabular-nums text-[13px] text-[#cbb9a4]">
                  {num(row.value)}
                </span>
              </div>
              <div className="ml-[26px] mt-1.5 h-[3px] bg-[#2a211a]">
                <div
                  className={`h-full ${barClass}`}
                  style={{ width: `${max > 0 ? Math.max(2, (row.value / max) * 100) : 0}%` }}
                />
              </div>
            </li>
          ))}
        </ol>
      )}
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

function idRows(
  rows: Array<{ id: string; count: number }>,
  labels?: Record<string, string>,
  limit = 8
) {
  return rows.slice(0, limit).map((row) => ({
    key: row.id,
    label: labels?.[row.id] ?? row.id,
    value: row.count,
  }));
}

/** Sprout 全粒度（2026-12-18 粒度工程接入）：KPI 条 + 榜单网格，版式与矩阵统一。 */
function SproutDetail({ data }: { data: SproutStats }) {
  const k = data.kpis;
  const kpiStrip = [
    { label: "勾选操作", value: num(k.toggles), note: `勾上 ${num(k.checks)}` },
    { label: "站内搜索", value: num(k.searches), note: `搜索/浏览 ${pct(data.rates.searchPerView)}` },
    { label: "分享", value: num(k.shares), note: `分享/浏览 ${pct(data.rates.sharePerView)}` },
    { label: "危险信号页", value: num(k.dangerViews), note: "浏览次数" },
    { label: "反馈", value: num(data.feedbackCount), note: "累计条数" },
    { label: "回访率", value: pct(data.rates.returningRate), note: "非新访会话占比" },
  ];
  return (
    <div className="mt-8 border-t border-[#3d2f24] pt-5">
      <h3 className="font-serif text-[15px] text-[#fff5e5]">
        Sprout 粒度
        <span className="ml-2 text-[11px] font-normal text-[#766658]">
          联盟/浏览 {pct(data.rates.affiliatePerView)} · 勾选/浏览 {pct(data.rates.togglePerView)}
          {" · 新粒度埋点自 2026-12-18 起积累，旧事件无维度字段"}
        </span>
      </h3>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
        {kpiStrip.map((row) => (
          <div key={row.label} className="border-t-2 border-[#3d2f24] pt-2.5">
            <dt className="text-[11px] tracking-[0.14em] text-[#9a8774]">{row.label}</dt>
            <dd className="mt-1 font-serif text-[24px] font-semibold leading-none tabular-nums text-[#fff5e5]">
              {row.value}
            </dd>
            <dd className="mt-1 text-[11px] tabular-nums text-[#766658]">{row.note}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        <RankedList title="漏斗" barClass="bg-[#7ca83b]" emptyText="这一窗还没有漏斗数据"
          rows={data.funnel.map((row) => ({ key: row.id, label: row.label, value: row.count }))} />
        <RankedList title="页面类型" barClass="bg-[#7ca83b]" emptyText="这一窗还没有页面类型数据"
          rows={idRows(data.pageTypes, PAGE_TYPE_LABELS)} />
        <RankedList title="阶段页浏览" barClass="bg-[#7ca83b]" emptyText="这一窗还没有阶段页浏览"
          rows={idRows(data.stages, STAGE_LABELS)} />
        <RankedList title="逐月页浏览" barClass="bg-[#7ca83b]/80" emptyText="这一窗还没有逐月页浏览"
          rows={idRows(data.months)} />
        <RankedList title="专题页浏览" barClass="bg-[#7ca83b]/80" emptyText="这一窗还没有专题页浏览"
          rows={idRows(data.topics)} />
        <RankedList title="条目勾选热度（勾上）" barClass="bg-[#7ca83b]" emptyText="这一窗还没有勾选记录"
          rows={data.topItems.slice(0, 8).map((row) => ({
            key: row.id, label: row.id, mono: true, value: row.checks,
          }))} />
        <RankedList title="搜索词" barClass="bg-[#7ca83b]/80" emptyText="这一窗还没有搜索记录"
          rows={idRows(data.searchTerms)} />
        <RankedList title="联盟点击按商家" barClass="bg-[#e56b3f]" emptyText="这一窗还没有联盟点击"
          rows={idRows(data.affiliateByMerchant)} />
        <RankedList title="分享按渠道" barClass="bg-[#7ca83b]/80" emptyText="这一窗还没有分享记录"
          rows={idRows(data.sharesByMethod)} />
        <RankedList title="来源（会话）" barClass="bg-[#7ca83b]" emptyText="这一窗还没有来源数据"
          rows={data.sources.slice(0, 8).map((row) => ({
            key: row.id,
            label: row.id === "direct" ? "直接访问" : row.id,
            value: row.sessions,
          }))} />
        <RankedList title="落地页（会话）" barClass="bg-[#7ca83b]/80" emptyText="这一窗还没有落地数据"
          rows={data.landingPages.slice(0, 5).map((row) => ({
            key: row.path, label: row.path, mono: true, value: row.sessions,
          }))} />
        <RankedList title="语言分布" barClass="bg-[#7ca83b]/80" emptyText="这一窗还没有语言数据"
          rows={idRows(data.languages)} />
        <RankedList title="回访分布（会话）" barClass="bg-[#7ca83b]/80" emptyText="这一窗还没有回访数据"
          rows={idRows(data.returning, RETURNING_LABELS)} />
      </div>
    </div>
  );
}

function Unavailable({ reason }: { reason: string }) {
  return (
    <p className="border-l-2 border-[#d49a2a] py-1 pl-3 text-xs leading-relaxed text-[#f0d59a]">
      {reason}
    </p>
  );
}

export async function SommeMatrix({
  kome,
  range,
}: {
  kome: MatrixKome | null;
  range: OpsRange;
}) {
  const sprout = await loadSproutStats(range);
  const sproutData: SproutStats | null = sprout.ok ? sprout.data : null;
  const sproutPrev = sproutData?.previous;

  return (
    <section id="matrix" className="mt-8 scroll-mt-6">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 className="font-serif text-lg font-semibold text-[#fff5e5]">somme 矩阵</h2>
        <span className="h-px min-w-8 flex-1 translate-y-[-4px] bg-[#3d2f24]" />
        <span className="text-[11px] text-[#766658]">
          {RANGE_LABEL[range]} · 与上方区间切换连动 · 打开页面时现取
        </span>
      </div>

      {/* 两站表头 */}
      <div className="mt-4 grid grid-cols-[1fr_auto_auto] items-end gap-x-4 sm:grid-cols-[180px_1fr_1fr]">
        <span className="text-[11px] tracking-[0.16em] text-[#766658]">同口径对比</span>
        <div>
          <p className="flex items-baseline gap-2">
            <span className="inline-block h-2 w-2 shrink-0 translate-y-[-1px] bg-[#d49a2a]" />
            <span className="font-serif text-base text-[#fff5e5]">侍米師</span>
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-[#766658]">komesomme.jp</p>
        </div>
        <div className="text-right sm:text-left">
          <p className="flex items-baseline gap-2 sm:justify-start">
            <span className="ml-auto inline-block h-2 w-2 shrink-0 translate-y-[-1px] bg-[#7ca83b] sm:ml-0" />
            <span className="font-serif text-base text-[#fff5e5]">Sprout</span>
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-[#766658]">sprout.sommeatlas.com</p>
        </div>
      </div>

      <CompareRow
        label="会话"
        note="标签页 sid 去重"
        kome={kome?.sessions ?? null}
        sprout={sproutData?.kpis.sessions ?? null}
        komeDelta={
          kome?.previous ? kpiDelta(kome.sessions, kome.previous.sessions) : undefined
        }
        sproutDelta={
          sproutData && sproutPrev
            ? kpiDelta(sproutData.kpis.sessions, sproutPrev.sessions)
            : undefined
        }
      />
      <CompareRow
        label="浏览"
        note="page_view 次数"
        kome={kome?.pageViews ?? null}
        sprout={sproutData?.kpis.pageViews ?? null}
        komeDelta={
          kome?.previous ? kpiDelta(kome.pageViews, kome.previous.pageViews) : undefined
        }
        sproutDelta={
          sproutData && sproutPrev
            ? kpiDelta(sproutData.kpis.pageViews, sproutPrev.pageViews)
            : undefined
        }
      />
      <CompareRow
        label="出站点击"
        note="侍米師=购入点击 · Sprout=联盟点击，口径相近不相同"
        kome={kome?.purchaseClicks ?? null}
        sprout={sproutData?.kpis.affiliateClicks ?? null}
        komeDelta={
          kome?.previous
            ? kpiDelta(kome.purchaseClicks, kome.previous.purchaseClicks)
            : undefined
        }
        sproutDelta={
          sproutData && sproutPrev
            ? kpiDelta(sproutData.kpis.affiliateClicks, sproutPrev.affiliateClicks)
            : undefined
        }
      />

      {/* 浏览趋势 sparkline */}
      <div className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 border-t border-[#2a211a] py-3 sm:grid-cols-[180px_1fr_1fr]">
        <p className="text-[13px] text-[#cbb9a4]">
          浏览趋势
          <span className="mt-0.5 block text-[11px] text-[#766658]">按日，东京时间</span>
        </p>
        {kome ? (
          <Sparkline
            points={kome.byDay.map((row) => row.pageViews)}
            stroke="#d49a2a"
            label="侍米師浏览趋势"
          />
        ) : (
          <span className="text-[11px] text-[#5f5042]">取数失败</span>
        )}
        <div className="flex justify-end sm:justify-start">
          {sproutData && sproutData.byDay.length > 0 ? (
            <Sparkline
              points={sproutData.byDay.map((row) => row.pageViews)}
              stroke="#7ca83b"
              label="Sprout 浏览趋势"
            />
          ) : (
            <span className="text-[11px] text-[#5f5042]">按日数据未接入</span>
          )}
        </div>
      </div>

      {/* 各自独有粒度 */}
      <div className="mt-6 grid gap-x-10 gap-y-8 border-t border-[#3d2f24] pt-5 lg:grid-cols-2">
        <div>
          <h3 className="font-serif text-[15px] text-[#fff5e5]">
            侍米師独有
            <span className="ml-2 text-[11px] font-normal text-[#766658]">
              明细在下方各节
            </span>
          </h3>
          {kome ? (
            <dl className="mt-2">
              {[
                { label: "购入率", value: pct(kome.purchasePerView), note: "购入点击 ÷ 浏览" },
                { label: "咨询提交", value: num(kome.consultSubmits), note: "侍米師に相談" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between border-t border-[#2a211a] py-2.5"
                >
                  <dt className="text-[13px] text-[#cbb9a4]">
                    {row.label}
                    <span className="ml-2 text-[11px] text-[#766658]">{row.note}</span>
                  </dt>
                  <dd className="font-serif text-xl font-semibold tabular-nums text-[#fff5e5]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className="mt-3">
              <Unavailable reason="取数失败：本站这一窗的数据没有读到。" />
            </div>
          )}
        </div>

        <div>
          <h3 className="font-serif text-[15px] text-[#fff5e5]">
            Sprout 独有
            {sproutData ? (
              <span className="ml-2 text-[11px] font-normal text-[#766658]">
                反馈 {num(sproutData.feedbackCount)} 条
              </span>
            ) : null}
          </h3>
          {sproutData ? (
            <div className="mt-3 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              <RankedList
                title="热门页"
                barClass="bg-[#7ca83b]"
                emptyText="这一窗还没有浏览记录"
                rows={sproutData.topPages.slice(0, 5).map((row) => ({
                  key: row.path,
                  label: row.path,
                  value: row.views,
                  mono: true,
                }))}
              />
              <RankedList
                title="来源站"
                barClass="bg-[#7ca83b]/70"
                emptyText="这一窗还没有外部来源"
                rows={sproutData.referrers.slice(0, 5).map((row) => ({
                  key: row.host,
                  label: row.host,
                  value: row.count,
                }))}
              />
            </div>
          ) : (
            <div className="mt-3">
              <Unavailable reason={sprout.ok ? "数据为空" : sprout.reason} />
            </div>
          )}
        </div>
      </div>

      {sproutData ? <SproutDetail data={sproutData} /> : null}

      {/* 数据源与外部后台：一行收尾，不再每卡重复 */}
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#2a211a] pt-4">
        <p className="text-[11px] leading-relaxed text-[#766658]">
          {sproutData
            ? `Sprout 数据生成于 ${formatJst(sproutData.generatedAt)}（东京）${
                sproutData.note ? ` · ${sproutData.note}` : ""
              }`
            : "Sprout 未取到数，原因见上"}
          {" · AdSense 两站审核中（2026-12-18 提交），通过前无收益数据"}
        </p>
        <nav className="ml-auto flex gap-4" aria-label="外部后台">
          {CONSOLES.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#cbb9a4] underline decoration-[#3d2f24] underline-offset-4 transition hover:text-[#fff5e5] hover:decoration-[#e56b3f]"
            >
              {item.label} ↗
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

export function SommeMatrixFallback() {
  return (
    <section id="matrix" className="mt-8 scroll-mt-6" aria-busy="true">
      <div className="flex items-baseline gap-3">
        <h2 className="font-serif text-lg font-semibold text-[#fff5e5]">somme 矩阵</h2>
        <span className="h-px flex-1 translate-y-[-4px] bg-[#3d2f24]" />
        <span className="text-[11px] text-[#766658]">取数中…</span>
      </div>
      <div className="mt-4 space-y-3" aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <div key={index} className="border-t border-[#2a211a] py-3">
            <div className="h-6 w-2/3 animate-pulse bg-[#2a211a]/70" />
          </div>
        ))}
      </div>
    </section>
  );
}
