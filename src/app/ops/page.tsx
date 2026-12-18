import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { OpsDashboard } from "@/components/ops/OpsDashboard";
import {
  SommeMatrixFallback,
  SommeOverview,
  SommeSproutDetail,
} from "@/components/ops/SommeMatrix";
import type { OpsTab } from "@/components/ops/OpsDashboard";
import { emptyOpsSummary, parseOpsRange } from "@/lib/ops/aggregate";
import { opsDashboardConfigured } from "@/lib/ops/auth";
import { loadOpsSummary } from "@/lib/ops/loadSummary";
import { hasValidOpsSession } from "@/lib/ops/session";

export const dynamic = "force-dynamic";

export default async function OpsPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string; tab?: string }>;
}) {
  if (!opsDashboardConfigured()) notFound();
  if (!(await hasValidOpsSession())) redirect("/ops/login");

  // 区间是全局的：侍米師明细与 somme 矩阵同窗。客户端切换时改 ?range=，
  // 服务端重取矩阵，客户端同时 fetch 明细，两边不脱节。
  const params = await searchParams;
  const range = parseOpsRange(params.range);
  // 两层信息架构：总览看各项目主要数据，tab 切到项目才展开详细。?tab= 可直达、刷新保持。
  const tab: OpsTab =
    params.tab === "komesomme" || params.tab === "sprout" ? params.tab : "overview";

  let summary;
  let loadError = false;
  try {
    summary = await loadOpsSummary(range);
  } catch (cause) {
    console.error("ops page summary failed:", cause);
    summary = emptyOpsSummary(range);
    loadError = true;
  }
  return (
    <OpsDashboard
      initial={summary}
      loadError={loadError}
      initialTab={tab}
      matrix={
        tab === "komesomme" ? null : (
        <Suspense fallback={<SommeMatrixFallback />}>
          {tab === "sprout" ? (
            <SommeSproutDetail range={range} />
          ) : (
          <SommeOverview
            range={range}
            kome={
              loadError
                ? null
                : {
                    sessions: summary.kpis.sessions,
                    pageViews: summary.kpis.pageViews,
                    purchaseClicks: summary.kpis.purchaseClicks,
                    consultSubmits: summary.kpis.consultSubmits,
                    purchasePerView: summary.rates.purchasePerView,
                    byDay: summary.byDay.map((row) => ({
                      day: row.day,
                      pageViews: row.pageViews,
                    })),
                    previous: summary.previous
                      ? {
                          sessions: summary.previous.sessions,
                          pageViews: summary.previous.pageViews,
                          purchaseClicks: summary.previous.purchaseClicks,
                        }
                      : undefined,
                  }
            }
          />
          )}
        </Suspense>
        )
      }
    />
  );
}
