"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

export function OpsChrome({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/ops/logout", { method: "POST" });
    router.replace("/ops/login");
    router.refresh();
  }

  return (
    <header className="border-b-2 border-[#3d2f24] pb-4">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="min-w-0">
          <p className="text-[10px] tracking-[0.22em] text-[#d49a2a]">
            SOMME <span className="text-[#766658]">/ OPS</span>
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-[#fff5e5] sm:text-3xl">
            {title}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
          {children}
          <button
            type="button"
            onClick={() => void logout()}
            className="text-xs text-[#cbb9a4] underline decoration-[#3d2f24] underline-offset-4 transition hover:text-[#fff5e5] hover:decoration-[#d49a2a]"
          >
            退出
          </button>
        </div>
      </div>
      <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-[#9a8774]">{subtitle}</p>
    </header>
  );
}
