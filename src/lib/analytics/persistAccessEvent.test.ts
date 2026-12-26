import { describe, expect, it, vi } from "vitest";
import { persistAccessEvent } from "./persistAccessEvent";
import type { MirrorRow } from "./commonsMirror";

const row: MirrorRow = {
  id: "11111111-1111-4111-8111-111111111111",
  event: "page_view",
  path: "/library/koshihikari",
  session_id: "s1",
  meta: { utm_source: "x" },
};

describe("persistAccessEvent", () => {
  it("writes the event to somme-commons", async () => {
    const writeCommons = vi.fn(async () => true);

    await expect(persistAccessEvent(row, writeCommons)).resolves.toEqual({
      ok: true,
    });

    expect(writeCommons).toHaveBeenCalledTimes(1);
    expect(writeCommons).toHaveBeenCalledWith(row);
  });

  it("fails when the commons write fails", async () => {
    const writeCommons = vi.fn(async () => false);

    await expect(persistAccessEvent(row, writeCommons)).resolves.toEqual({
      ok: false,
    });
  });
});
