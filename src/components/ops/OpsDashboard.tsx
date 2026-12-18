"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { OpsChrome } from "@/components/ops/OpsChrome";
import { kpiDelta, type OpsRange, type OpsSummary } from "@/lib/ops/aggregate";

/**
 * 观测台主体。信息架构（2026-12-18 用户裁定）：
 * - 两层：总览 tab 看各项目主要数据一屏，项目 tab（侍米師 / Sprout）才展开详细。
 * - tab 走 ?tab= 可直达、刷新保持；区间 1d/7d/30d 全局，切换保留当前 tab。
 * - 去方块：细线分隔 + 留白 + 字重对比，不用 uniform 圆角卡片网格。
 * - 榜单统一：名次 + 占比条 + 等宽右对齐数字；空状态统一一句话说明。
 * 数据口径未动，只改呈现。矩阵扩充时 TABS 与 SommeMatrix 的 projects 同步加。
 */

export type OpsTab = "overview" | "komesomme" | "sprout";

const TABS: Array<{ id: OpsTab; label: string; hint: string }> = [
  { id: "overview", label: "总览", hint: "各项目主要数据" },
  { id: "komesomme", label: "侍米師", hint: "komesomme.jp 详细" },
  { id: "sprout", label: "Sprout", hint: "sprout.sommeatlas.com 详细" },
];

const RANGES: Array<{ id: OpsRange; label: string }> = [
  { id: "1d", label: "近24小时" },
  { id: "7d", label: "近7日" },
  { id: "30d", label: "近30日" },
];

const ANCHORS: Array<{ id: string; label: string }> = [
  { id: "kome-kpi", label: "总览" },
  { id: "sources", label: "来源" },
  { id: "funnel", label: "漏斗与趋势" },
  { id: "content", label: "内容效率" },
  { id: "channels", label: "渠道" },
  { id: "shares", label: "分享" },
  { id: "guide", label: "读数须知" },
];

const INK = "#fff5e5";
const MUTED = "#9a8774";
const GRID = "rgba(246,235,221,0.08)";
const GOLD = "#d49a2a";
const HARVEST = "#e56b3f";
const LEAF = "#7ca83b";

function formatDay(day: string) {
  return day.slice(5).replace("-", "/");
}

function rangeCaption(range: OpsRange): string {
  if (range === "1d") return "近 24 小时";
  if (range === "30d") return "近 30 日";
  return "近 7 日";
}

function pct(rate: number): string {
  return `${(rate * 100).toFixed(1)}%`;
}

function num(value: number): string {
  return value.toLocaleString("zh-CN");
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
    second: "2-digit",
    hour12: false,
  }).format(date);
}

const GUIDE: Array<{ title: string; body: string }> = [
  {
    title: "不是后台销量",
    body: "数字来自我们自己记下的点击，不是楽天、Amazon、Yahoo 的联盟后台。成交、承认、佣金去那些网站对。",
  },
  {
    title: "会话 = 标签页",
    body: "会话按标签页的 sid 去重；关标签、开无痕就是新会话。浏览是 page_view 次数，同一人连刷三次记三次。",
  },
  {
    title: "购入率不是成交率",
    body: "购入点击是点了「去这家店找」的次数；购入率 = 购入点击 ÷ 浏览，不代表下单或成交。",
  },
  {
    title: "通販与故乡税别加总",
    body: "通販是楽天市場、Amazon、Yahoo!、メルカリ；故乡税是楽天・Yahoo・さとふる的搜索页。两组点击不要加起来去对联盟后台的订单数。",
  },
  {
    title: "展开店铺的数法",
    body: "只数先收起、再点开「お店で探す」的动作；详情页一开始就展开的不数。",
  },
  {
    title: "漏斗各步独立",
    body: "每行各自计数，不是上一步的人走进下一步；百分比只是占浏览的比例。一个人可以不点地图直接咨询，也可以点好几家店。",
  },
  {
    title: "自己的流量已排除",
    body: "本机 localhost 不写入；登录过观测台的浏览器再访问正式站也不写入。已经进库的早期测试流量拆不出来，看干净趋势用近24小时。",
  },
  {
    title: "时间是滚动窗",
    body: "日趋势按东京日历日切；近7日、近30日是从现在往回滚，不是自然周、自然月。「对上一窗」是紧挨着的前一个同长窗口。",
  },
];

function DeltaLine({ delta }: { delta: number | null }) {
  if (delta === null) {
    return <p className="mt-1 text-[11px] tabular-nums text-[#5f5042]">上一窗为 0</p>;
  }
  const flat = delta === 0;
  const up = delta > 0;
  const color = flat ? "text-[#766658]" : up ? "text-[#9dbb63]" : "text-[#d98a63]";
  const arrow = flat ? "—" : up ? "▲" : "▼";
  return (
    <p className={`mt-1 text-[11px] tabular-nums ${color}`}>
      {arrow} {Math.abs(delta * 100).toFixed(0)}% 对上一窗
    </p>
  );
}

/** KPI 不是方块：顶细线 + 纵向分隔，大数字做锚点。 */
function Kpi({
  label,
  value,
  hint,
  delta,
}: {
  label: string;
  value: string | number;
  hint?: string;
  delta?: number | null;
}) {
  return (
    <div className="border-t-2 border-[#3d2f24] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:first:border-l-0 sm:first:pl-0">
      <p className="text-[11px] tracking-[0.16em] text-[#9a8774]">{label}</p>
      <p className="mt-1.5 font-serif text-[32px] font-semibold leading-none tabular-nums text-[#fff5e5]">
        {typeof value === "number" ? num(value) : value}
      </p>
      {delta !== undefined ? <DeltaLine delta={delta} /> : null}
      {hint ? <p className="mt-0.5 text-[11px] text-[#766658]">{hint}</p> : null}
    </div>
  );
}

function SectionHeading({
  id,
  eyebrow,
  children,
}: {
  id: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="mb-5 mt-12 scroll-mt-6">
      <p className="text-[10px] tracking-[0.22em] text-[#d49a2a]">{eyebrow}</p>
      <div className="mt-1 flex items-baseline gap-3">
        <h2 className="font-serif text-xl font-semibold text-[#fff5e5]">{children}</h2>
        <span className="h-px flex-1 translate-y-[-4px] bg-[#3d2f24]" />
      </div>
    </div>
  );
}

/** 面板去盒化：只有标题、说明与内容，靠细线和留白分节。 */
function Panel({
  title,
  caption,
  children,
}: {
  title: string;
  caption?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="min-w-0">
      <h3 className="font-serif text-[17px] text-[#fff5e5]">{title}</h3>
      {caption ? <p className="mt-1 text-xs leading-relaxed text-[#9a8774]">{caption}</p> : null}
      {children}
    </section>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return (
    <p className="border-t border-[#2a211a] py-4 text-[13px] text-[#766658]">{children}</p>
  );
}

/**
 * 通用榜单行：名次 + 名称（可带副信息）+ 占比条 + 右对齐数字列。
 * columns 之外的主数字 value 决定条长。
 */
function RankedRows({
  rows,
  barClass = "bg-[#d49a2a]",
}: {
  rows: Array<{
    key: string;
    label: string;
    mono?: boolean;
    value: number;
    extra?: string;
  }>;
  barClass?: string;
}) {
  const max = Math.max(...rows.map((row) => row.value), 0);
  return (
    <ol>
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
            {row.extra ? (
              <span className="shrink-0 text-[11px] tabular-nums text-[#766658]">{row.extra}</span>
            ) : null}
            <span className="w-14 shrink-0 text-right tabular-nums text-[13px] text-[#fff5e5]">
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
  );
}

function ChannelGroup({
  title,
  note,
  rows,
}: {
  title: string;
  note: string;
  rows: Array<{ id: string; label: string; count: number }>;
}) {
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  return (
    <div>
      <h4 className="text-sm font-medium text-[#fff5e5]">{title}</h4>
      <p className="mt-0.5 text-[11px] text-[#9a8774]">{note}</p>
      <div className="mt-2">
        {total === 0 ? (
          <Empty>这一窗没有{title}点击</Empty>
        ) : (
          <RankedRows
            barClass="bg-[#e56b3f]"
            rows={rows.map((row) => ({
              key: row.id,
              label: row.label,
              value: row.count,
              extra: `组内 ${pct(row.count / total)}`,
            }))}
          />
        )}
      </div>
    </div>
  );
}

function LeaderGroup({
  title,
  rows,
}: {
  title: string;
  rows: Array<{ slug: string; views: number; purchaseClicks: number }>;
}) {
  return (
    <div>
      <h4 className="text-sm font-medium text-[#fff5e5]">
        {title}
        <span className="ml-2 text-[11px] font-normal text-[#766658]">浏览 · 购入率</span>
      </h4>
      <div className="mt-1">
        {rows.length === 0 ? (
          <Empty>暂无</Empty>
        ) : (
          <RankedRows
            rows={rows.map((row) => ({
              key: row.slug,
              label: row.slug,
              mono: true,
              value: row.views,
              extra: `购入 ${num(row.purchaseClicks)} · ${pct(
                row.views > 0 ? row.purchaseClicks / row.views : 0
              )}`,
            }))}
          />
        )}
      </div>
    </div>
  );
}

export function OpsDashboard({
  initial,
  loadError = false,
  initialTab = "overview",
  matrix,
}: {
  initial: OpsSummary;
  loadError?: boolean;
  initialTab?: OpsTab;
  /** 総覧 / Sprout 詳細（サーバーコンポーネント）。?tab= と ?range= で連動。 */
  matrix?: React.ReactNode;
}) {
  const router = useRouter();
  const [summary, setSummary] = useState(initial);
  const [range, setRange] = useState<OpsRange>(initial.range);
  const [tab, setTab] = useState<OpsTab>(initialTab);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(
    loadError ? "这一窗的数据没有读到。" : null
  );

  function loadRange(next: OpsRange) {
    setRange(next);
    // 矩阵在服务端取数：改 ?range= 让它同窗重取（保留当前 tab），明细走接口并行刷新。
    router.replace(`/ops?tab=${tab}&range=${next}`, { scroll: false });
    startTransition(async () => {
      setError(null);
      try {
        const response = await fetch(`/api/ops/summary?range=${next}`, {
          cache: "no-store",
        });
        if (!response.ok) {
          setError(response.status === 429 ? "刷新太勤，稍后再试。" : "刷新失败。");
          return;
        }
        setSummary((await response.json()) as OpsSummary);
      } catch {
        setError("刷新失败。");
      }
    });
  }

  function refresh() {
    router.refresh();
    loadRange(range);
  }

  function switchTab(next: OpsTab) {
    setTab(next);
    // 服务端按 ?tab= 渲染总览 / Sprout 详细；侍米師详细在本组件内按 tab 展开。
    router.replace(`/ops?tab=${next}&range=${range}`, { scroll: false });
  }

  const prev = summary.previous;
  const prevPurchaseRate =
    prev && prev.pageViews > 0 ? prev.purchaseClicks / prev.pageViews : 0;
  const sourceSessionTotal = summary.sources.reduce((sum, s) => sum + s.sessions, 0);

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10">
      <OpsChrome
        title="观测台"
        subtitle={`${tab === "overview" ? "各项目主要数据一屏看完，详细切 tab。" : tab === "komesomme" ? "侍米師详细。" : "Sprout 详细。"}${rangeCaption(range)}，滚动窗口，东京时间。`}
      >
        <div
          className="flex items-baseline gap-4"
          role="group"
          aria-label="统计区间（两站全局）"
        >
          {RANGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => loadRange(item.id)}
              aria-pressed={range === item.id}
              className={`border-b-2 pb-1 text-[13px] transition ${
                range === item.id
                  ? "border-[#e56b3f] font-semibold text-[#fff5e5]"
                  : "border-transparent text-[#9a8774] hover:text-[#fff5e5]"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={refresh}
            disabled={pending}
            className="text-[13px] text-[#cbb9a4] underline decoration-[#3d2f24] underline-offset-4 transition hover:text-[#fff5e5] hover:decoration-[#d49a2a] disabled:opacity-50"
          >
            {pending ? "刷新中…" : "刷新"}
          </button>
        </div>
      </OpsChrome>

      {/* 数据新鲜度 + 节内导航 */}
      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 border-b border-[#2a211a] py-3">
        <p className="text-[11px] tabular-nums text-[#766658]" aria-live="polite">
          {pending
            ? "正在取数…"
            : `数据截至 ${formatJst(summary.until)}（东京）· ${num(summary.rowCount)} 条事件 · ${rangeCaption(range)}`}
        </p>
        {tab === "komesomme" ? (
        <nav className="ml-auto flex flex-wrap gap-x-4 gap-y-1" aria-label="本页导航">
          {ANCHORS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-[11px] text-[#9a8774] transition hover:text-[#fff5e5]"
            >
              {item.label}
            </a>
          ))}
        </nav>
        ) : null}
      </div>

      {/* 两层信息架构：总览 / 项目详细 tab */}
      <div
        className="flex flex-wrap items-baseline gap-x-7 gap-y-2 border-b border-[#2a211a] py-3"
        role="tablist"
        aria-label="观测台视图"
      >
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => switchTab(item.id)}
            className={`border-b-2 pb-1 text-left transition ${
              tab === item.id
                ? "border-[#e56b3f] text-[#fff5e5]"
                : "border-transparent text-[#9a8774] hover:text-[#fff5e5]"
            }`}
          >
            <span className={`font-serif text-[17px] ${tab === item.id ? "font-semibold" : ""}`}>
              {item.label}
            </span>
            <span className="ml-2 hidden text-[11px] text-[#766658] sm:inline">{item.hint}</span>
          </button>
        ))}
      </div>

      {error ? (
        <p className="mt-4 border-l-2 border-[#e56b3f] py-1 pl-3 text-sm text-[#f0b59a]">
          {error}下面数字可能不是最新，稍后点「刷新」。
        </p>
      ) : null}
      {summary.truncated ? (
        <p className="mt-4 border-l-2 border-[#d49a2a] py-1 pl-3 text-xs leading-relaxed text-[#f0d59a]">
          已超过 1.5 万条上限，只统计最近写入，数字会偏低。缩短区间可看全量。这一窗也不出上一窗对比。
        </p>
      ) : null}

      {tab !== "komesomme" ? matrix : null}

      {tab === "komesomme" ? (
        <>
      <SectionHeading id="kome-kpi" eyebrow="KOMESOMME DETAIL">
        侍米師总览
      </SectionHeading>
      <section className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
        <Kpi
          label="会话"
          value={summary.kpis.sessions}
          hint="标签页 sid 去重"
          delta={prev ? kpiDelta(summary.kpis.sessions, prev.sessions) : undefined}
        />
        <Kpi
          label="浏览"
          value={summary.kpis.pageViews}
          hint="page_view 次数"
          delta={prev ? kpiDelta(summary.kpis.pageViews, prev.pageViews) : undefined}
        />
        <Kpi
          label="购入点击"
          value={summary.kpis.purchaseClicks}
          hint="点了去店里找"
          delta={prev ? kpiDelta(summary.kpis.purchaseClicks, prev.purchaseClicks) : undefined}
        />
        <Kpi
          label="购入率"
          value={pct(summary.rates.purchasePerView)}
          hint="点击 ÷ 浏览，不是成交"
          delta={prev ? kpiDelta(summary.rates.purchasePerView, prevPurchaseRate) : undefined}
        />
        <Kpi
          label="咨询提交"
          value={summary.kpis.consultSubmits}
          hint="送出侍米師に相談"
          delta={prev ? kpiDelta(summary.kpis.consultSubmits, prev.consultSubmits) : undefined}
        />
      </section>

      <section className="mt-10 border-t border-[#2a211a] pt-5">
        <Panel title="合格购买意向（QPIS）" caption={summary.qpis.note}>
          <div className="mt-4 flex flex-wrap items-end gap-x-12 gap-y-4">
            <div>
              <p className="font-serif text-4xl font-semibold leading-none tabular-nums text-[#fff5e5]">
                {num(summary.qpis.sessions)}
                <span className="ml-2 align-middle text-sm font-normal text-[#9a8774]">会话</span>
              </p>
              <p className="mt-1.5 text-[11px] tabular-nums text-[#766658]">
                占全部会话 {pct(summary.qpis.shareOfSessions)}
              </p>
              <div className="mt-2 h-[3px] w-44 bg-[#2a211a]">
                <div
                  className="h-full bg-[#d49a2a]"
                  style={{
                    width: `${Math.min(100, Math.max(0, summary.qpis.shareOfSessions * 100))}%`,
                  }}
                />
              </div>
            </div>
            <dl className="flex gap-10 pb-0.5">
              {[
                { label: "推荐面", value: summary.qpis.recommendSessions },
                { label: "銘柄页", value: summary.qpis.brandViewSessions },
                { label: "购买区看到", value: summary.qpis.purchaseViewSessions },
              ].map((row) => (
                <div key={row.label}>
                  <dt className="text-[11px] tracking-[0.12em] text-[#9a8774]">{row.label}</dt>
                  <dd className="mt-1 font-serif text-xl tabular-nums text-[#fff5e5]">
                    {num(row.value)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Panel>
      </section>

      <SectionHeading id="sources" eyebrow="ACQUISITION">
        人从哪来
      </SectionHeading>
      <section className="grid gap-x-10 gap-y-8 lg:grid-cols-2">
        <Panel title="来源" caption="按会话第一次着地时的 UTM / 参照元判定，只认第一次。">
          <div className="mt-3">
            {summary.sources.length === 0 ? (
              <Empty>这一窗还没有来源数据</Empty>
            ) : (
              <RankedRows
                rows={summary.sources.map((row) => ({
                  key: row.id,
                  label: row.label,
                  value: row.sessions,
                  extra: pct(sourceSessionTotal > 0 ? row.sessions / sourceSessionTotal : 0),
                }))}
              />
            )}
          </div>
        </Panel>

        <Panel title="落地页" caption="每个会话打开的第一页。着地在哪，决定第一印象。">
          <div className="mt-3">
            {summary.landingPages.length === 0 ? (
              <Empty>这一窗还没有落地数据</Empty>
            ) : (
              <RankedRows
                barClass="bg-[#d49a2a]/70"
                rows={summary.landingPages.map((row) => ({
                  key: row.path,
                  label: row.path,
                  mono: true,
                  value: row.sessions,
                }))}
              />
            )}
          </div>
        </Panel>
      </section>

      <SectionHeading id="funnel" eyebrow="ENGAGEMENT">
        有没有在找米
      </SectionHeading>
      <section className="space-y-10">
        <Panel
          title="页型漏斗"
          caption="按页面种类拆开的五步。各行自己计数，条形是占全部浏览的份额。"
        >
          <div className="overflow-x-auto">
            <table className="mt-4 w-full min-w-[600px] text-left text-sm">
              <thead className="text-[11px] tracking-[0.12em] text-[#9a8774]">
                <tr>
                  <th className="pb-2 font-normal">页型</th>
                  <th className="pb-2 font-normal">浏览</th>
                  <th className="pb-2 text-right font-normal">探索</th>
                  <th className="pb-2 text-right font-normal">展开店铺</th>
                  <th className="pb-2 text-right font-normal">购入</th>
                  <th className="pb-2 text-right font-normal">咨询</th>
                  <th className="pb-2 text-right font-normal">购入率</th>
                </tr>
              </thead>
              <tbody>
                {summary.pageTypes.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="border-t border-[#2a211a] py-4 text-[#766658]">
                      这一窗还没有数据
                    </td>
                  </tr>
                ) : (
                  summary.pageTypes.map((row) => (
                    <tr key={row.id} className="border-t border-[#2a211a]">
                      <td className="py-2.5 text-[#fff5e5]">
                        {row.label}
                        <span className="ml-2 font-mono text-[11px] text-[#766658]">{row.id}</span>
                      </td>
                      <td className="w-[22%] py-2.5 pr-4">
                        <span className="tabular-nums text-[#fff5e5]">{num(row.views)}</span>
                        <span className="mt-1 block h-[3px] bg-[#2a211a]">
                          <span
                            className="block h-full bg-[#d49a2a]"
                            style={{
                              width: `${
                                summary.kpis.pageViews > 0
                                  ? Math.max(2, (row.views / summary.kpis.pageViews) * 100)
                                  : 0
                              }%`,
                            }}
                          />
                        </span>
                      </td>
                      <td className="py-2.5 text-right tabular-nums text-[#cbb9a4]">
                        {num(row.explore)}
                      </td>
                      <td className="py-2.5 text-right tabular-nums text-[#cbb9a4]">
                        {num(row.shopOpens)}
                      </td>
                      <td className="py-2.5 text-right tabular-nums text-[#cbb9a4]">
                        {num(row.purchaseClicks)}
                      </td>
                      <td className="py-2.5 text-right tabular-nums text-[#cbb9a4]">
                        {num(row.consults)}
                      </td>
                      <td className="py-2.5 text-right tabular-nums text-[#cbb9a4]">
                        {pct(row.purchasePerView)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[11px] text-[#5f5042] sm:hidden">表格可横向滑动</p>
        </Panel>

        <Panel title="日趋势" caption="浏览、购入、咨询 · 东京日历日">
          <ul className="mt-3 flex gap-5 text-[11px] text-[#9a8774]" aria-label="图例">
            <li className="flex items-center gap-1.5">
              <span className="inline-block h-[3px] w-4 bg-[#d49a2a]" /> 浏览
            </li>
            <li className="flex items-center gap-1.5">
              <span className="inline-block h-[3px] w-4 bg-[#e56b3f]" /> 购入
            </li>
            <li className="flex items-center gap-1.5">
              <span className="inline-block h-[3px] w-4 bg-[#7ca83b]" /> 咨询
            </li>
          </ul>
          {summary.byDay.every(
            (row) => row.pageViews === 0 && row.purchaseClicks === 0 && row.consults === 0
          ) ? (
            <div className="mt-3">
              <Empty>这一窗还没有趋势数据</Empty>
            </div>
          ) : (
            <div className="mt-2 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={summary.byDay} margin={{ left: 0, right: 8, top: 8 }}>
                  <defs>
                    <linearGradient id="pv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={GOLD} stopOpacity={0.35} />
                      <stop offset="100%" stopColor={GOLD} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="buy" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={HARVEST} stopOpacity={0.25} />
                      <stop offset="100%" stopColor={HARVEST} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="ask" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={LEAF} stopOpacity={0.25} />
                      <stop offset="100%" stopColor={LEAF} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke={GRID} vertical={false} />
                  <XAxis
                    dataKey="day"
                    tickFormatter={formatDay}
                    stroke={MUTED}
                    tick={{ fill: MUTED, fontSize: 11 }}
                  />
                  <YAxis
                    stroke={MUTED}
                    tick={{ fill: MUTED, fontSize: 11 }}
                    allowDecimals={false}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#241c16",
                      border: "1px solid #3d2f24",
                      borderRadius: 4,
                      color: INK,
                    }}
                    labelFormatter={(value) => String(value)}
                  />
                  <Area
                    type="monotone"
                    dataKey="pageViews"
                    name="浏览"
                    stroke={GOLD}
                    fill="url(#pv)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="purchaseClicks"
                    name="购入"
                    stroke={HARVEST}
                    fill="url(#buy)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="consults"
                    name="咨询"
                    stroke={LEAF}
                    fill="url(#ask)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </Panel>
      </section>

      <SectionHeading id="content" eyebrow="CONTENT">
        哪页最能送客
      </SectionHeading>
      <section className="grid gap-x-10 gap-y-8 lg:grid-cols-2">
        <Panel title="内容效率" caption="内容页各自的浏览与购入。索引页本身不计，只看单页。">
          <div className="mt-5 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            <LeaderGroup title="料理" rows={summary.leaders.pair} />
            <LeaderGroup title="産地" rows={summary.leaders.prefecture} />
            <LeaderGroup title="銘柄くらべ" rows={summary.leaders.compare} />
            <LeaderGroup title="特集" rows={summary.leaders.collection} />
          </div>
        </Panel>

        <Panel title="热门銘柄" caption="銘柄ページ的浏览与购入点击，按购入排。条长按浏览。">
          <div className="mt-3">
            {summary.topBrands.length === 0 ? (
              <Empty>这一窗还没有銘柄浏览</Empty>
            ) : (
              <RankedRows
                rows={summary.topBrands.map((row) => ({
                  key: row.id,
                  label: row.id,
                  mono: true,
                  value: row.views,
                  extra: `购入 ${num(row.purchaseClicks)}`,
                }))}
              />
            )}
          </div>
        </Panel>
      </section>

      <SectionHeading id="channels" eyebrow="OUTBOUND">
        出路往哪走
      </SectionHeading>
      <section>
        <Panel title="渠道" caption="点了去店里找的次数，按组各算各的占比。不是订单数。">
          <div className="mt-5 grid gap-x-10 gap-y-8 lg:grid-cols-2">
            <ChannelGroup
              title="通販"
              note="楽天市場、Amazon、Yahoo!、メルカリ。"
              rows={summary.retailChannels ?? []}
            />
            <ChannelGroup
              title="ふるさと納税"
              note="三家搜索页分开数。不是捐款件数，也不是返礼品订单。"
              rows={summary.furusatoChannels ?? []}
            />
          </div>
        </Panel>
      </section>

      <SectionHeading id="shares" eyebrow="SHARING">
        有没有被传出去
      </SectionHeading>
      <section>
        <Panel title="分享" caption="分享卡的下载、系统分享与复制链接。图被存走，才有被传出去的机会。">
          <div className="mt-5 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            <div>
              <p className="text-[11px] tracking-[0.16em] text-[#9a8774]">分享总数</p>
              <p className="mt-1.5 font-serif text-[32px] font-semibold leading-none tabular-nums text-[#fff5e5]">
                {num(summary.shares.total)}
              </p>
              <div className="mt-4">
                {summary.shares.total === 0 ? (
                  <Empty>这一窗还没有分享记录</Empty>
                ) : (
                  <RankedRows
                    barClass="bg-[#7ca83b]"
                    rows={summary.shares.byKind.map((row) => ({
                      key: row.id,
                      label: row.label,
                      value: row.count,
                      extra: pct(row.count / summary.shares.total),
                    }))}
                  />
                )}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-[#fff5e5]">分享最多的銘柄</h4>
              <div className="mt-2">
                {summary.shares.topBrands.length === 0 ? (
                  <Empty>这一窗还没有分享记录</Empty>
                ) : (
                  <RankedRows
                    barClass="bg-[#7ca83b]/70"
                    rows={summary.shares.topBrands.map((row) => ({
                      key: row.id,
                      label: row.id,
                      mono: true,
                      value: row.count,
                    }))}
                  />
                )}
              </div>
            </div>
          </div>
        </Panel>
      </section>

      <section className="mt-12 grid gap-x-10 gap-y-8 border-t border-[#2a211a] pt-6 lg:grid-cols-2">
        <Panel title="热门路径">
          <div className="mt-3">
            {summary.topPaths.length === 0 ? (
              <Empty>这一窗还没有浏览</Empty>
            ) : (
              <RankedRows
                barClass="bg-[#d49a2a]/70"
                rows={summary.topPaths.map((row) => ({
                  key: row.path,
                  label: row.path,
                  mono: true,
                  value: row.count,
                }))}
              />
            )}
          </div>
        </Panel>

        <Panel title="事件清单">
          <details className="mt-3">
            <summary className="cursor-pointer text-sm text-[#cbb9a4] transition hover:text-[#fff5e5]">
              这一窗共 {summary.events.length} 种事件，点开看明细
            </summary>
            <div className="mt-2">
              {summary.events.length === 0 ? (
                <Empty>这一窗还没有事件</Empty>
              ) : (
                <RankedRows
                  barClass="bg-[#766658]"
                  rows={summary.events.map((row) => ({
                    key: row.event,
                    label: row.event,
                    mono: true,
                    value: row.count,
                  }))}
                />
              )}
            </div>
          </details>
        </Panel>
      </section>

      <section id="guide" className="mt-12 scroll-mt-6 border-t-2 border-[#3d2f24] pt-5">
        <details>
          <summary className="cursor-pointer font-serif text-lg text-[#fff5e5]">
            读数须知
            <span className="ml-3 text-xs font-normal text-[#766658]">
              数字怎么来的、哪些不能加总
            </span>
          </summary>
          <div className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {GUIDE.map((item) => (
              <div key={item.title}>
                <h3 className="text-[13px] font-medium text-[#fff5e5]">{item.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#9a8774]">{item.body}</p>
              </div>
            ))}
          </div>
        </details>
      </section>
        </>
      ) : null}

      <footer className="mt-10 flex flex-wrap gap-x-5 gap-y-1 border-t border-[#3d2f24] pt-4 text-[11px] tabular-nums text-[#766658]">
        <span>
          {num(summary.rowCount)} 条事件 · {rangeCaption(range)} · 东京时间
        </span>
        <span>数据截至 {formatJst(summary.until)}</span>
        <button
          type="button"
          onClick={refresh}
          disabled={pending}
          className="ml-auto underline decoration-[#3d2f24] underline-offset-4 transition hover:text-[#fff5e5] disabled:opacity-50"
        >
          {pending ? "刷新中…" : "刷新数据"}
        </button>
      </footer>
    </main>
  );
}
