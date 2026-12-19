import { describe, expect, it, vi } from "vitest";
import { mirrorToCommons, type MirrorRow } from "./commonsMirror";

const row: MirrorRow = {
  id: "11111111-1111-4111-8111-111111111111",
  event: "page_view",
  path: "/library/koshihikari",
  session_id: "s1",
  meta: { utm_source: "x" },
};

const env = {
  SOMME_COMMONS_SUPABASE_URL: "https://example.supabase.co/",
  SOMME_COMMONS_PUBLISHABLE_KEY: "sb_publishable_test",
};

describe("mirrorToCommons", () => {
  it("posts the row with project=komesomme and source_id = primary id", async () => {
    const fetchImpl = vi.fn(async () => new Response(null, { status: 201 }));
    await expect(mirrorToCommons(row, env, fetchImpl as never)).resolves.toBe(true);
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://example.supabase.co/rest/v1/access_events");
    expect(JSON.parse(init.body as string)).toEqual({
      project: "komesomme",
      source_id: row.id,
      event: row.event,
      path: row.path,
      session_id: row.session_id,
      meta: row.meta,
    });
    const headers = init.headers as Record<string, string>;
    expect(headers.apikey).toBe("sb_publishable_test");
    expect(headers.Prefer).toBe("return=minimal");
  });

  it("skips silently when env is not configured", async () => {
    const fetchImpl = vi.fn();
    await expect(mirrorToCommons(row, {}, fetchImpl as never)).resolves.toBe(false);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("returns false instead of throwing on HTTP or network failure", async () => {
    const httpFail = vi.fn(async () => new Response("no", { status: 403 }));
    await expect(mirrorToCommons(row, env, httpFail as never)).resolves.toBe(false);
    const netFail = vi.fn(async () => {
      throw new Error("down");
    });
    await expect(mirrorToCommons(row, env, netFail as never)).resolves.toBe(false);
  });
});
