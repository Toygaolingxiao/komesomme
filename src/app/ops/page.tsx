import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { OpsDashboard } from "@/components/ops/OpsDashboard";
import { SommeMatrix, SommeMatrixFallback } from "@/components/ops/SommeMatrix";
import { emptyOpsSummary, parseOpsRange } from "@/lib/ops/aggregate";
import { opsDashboardConfigured } from "@/lib/ops/auth";
import { loadOpsSummary } from "@/lib/ops/loadSummary";
import { hasValidOpsSession } from "@/lib/ops/session";

export const dynamic = "force-dynamic";

export default async function OpsPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  if (!opsDashboardConfigured()) notFound();
  if (!(await hasValidOpsSession())) redirect("/ops/login");

  // 区间是全局的：侍米師明细与 somme 矩阵同窗。客户端切换时改 ?range=，
  // 服务端重取矩阵，客户端同时 fetch 明细，两边不脱节。
  const range = parseOpsRange((await searchParams).range);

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
      matrix={
        <Suspense fallback={<SommeMatrixFallback />}>
          <SommeMatrix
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
        </Suspense>
      }
    />
  );
}
