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

function SproutBody({ data }: { data: SproutStats }) {
  return (
    <>
      <KpiRow label="会话" value={data.kpis.sessions} />
      <KpiRow label="浏览" value={data.kpis.pageViews} />
      <KpiRow label="联盟点击" value={data.kpis.affiliateClicks} />
      <KpiRow label="反馈" value={data.feedbackCount} />
      {data.topPages.length > 0 ? (
        <div className="mt-4">
          <h4 className="text-[11px] tracking-[0.16em] text-[#9a8774]">热门页</h4>
          <table className="mt-2 w-full text-left text-sm">
            <tbody>
              {data.topPages.slice(0, 5).map((row) => (
                <tr key={row.path} className="border-t border-[#2a211a]">
                  <td className="max-w-[260px] truncate py-2 font-mono text-[12px] text-[#fff5e5]">
                    {row.path}
                  </td>
                  <td className="py-2 text-right tabular-nums text-[#cbb9a4]">{num(row.views)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {data.referrers.length > 0 ? (
        <div className="mt-4">
          <h4 className="text-[11px] tracking-[0.16em] text-[#9a8774]">来源站</h4>
          <table className="mt-2 w-full text-left text-sm">
            <tbody>
              {data.referrers.slice(0, 5).map((row) => (
                <tr key={row.host} className="border-t border-[#2a211a]">
                  <td className="max-w-[260px] truncate py-2 text-[#fff5e5]">{row.host}</td>
                  <td className="py-2 text-right tabular-nums text-[#cbb9a4]">{num(row.count)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      <p className="mt-4 text-[11px] leading-relaxed text-[#766658]">
        数据源 {data.source || "Sprout stats 接口"}
        {data.generatedAt ? ` · 生成于 ${data.generatedAt}` : ""}
        {data.note ? ` · ${data.note}` : ""}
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
