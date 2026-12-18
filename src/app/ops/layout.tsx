import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { opsDashboardConfigured } from "@/lib/ops/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "观测台",
  robots: { index: false, follow: false, nocache: true },
};

/**
 * Private ops chrome — no public SiteHeader, no affiliate surface.
 * Secret is read in Node (not Edge middleware) so Turbopack / .env.local work.
 */
export default function OpsLayout({ children }: { children: ReactNode }) {
  if (!opsDashboardConfigured()) notFound();

  return (
    <div className="min-h-[100dvh] bg-[#1d1611] text-[#f6ebdd] antialiased">
      {children}
    </div>
  );
}
