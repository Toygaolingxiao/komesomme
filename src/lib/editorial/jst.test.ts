import { describe, expect, it } from "vitest";
import { furusatoDeadline } from "@/lib/editorial/jst";

describe("furusatoDeadline", () => {
  it("counts down in December Tokyo time", () => {
    // 2026-12-29 12:00 JST
    const result = furusatoDeadline(Date.UTC(2026, 11, 29, 3, 0));
    expect(result.daysLeft).toBe(2);
    expect(result.sentence).toBe("今年の枠は12月31日まで、あと2日です");
  });

  it("says today on the 31st", () => {
    const result = furusatoDeadline(Date.UTC(2026, 11, 31, 3, 0));
    expect(result.daysLeft).toBe(0);
    expect(result.sentence).toBe("今年の枠は今日、12月31日までです");
  });

  it("drops the countdown outside December", () => {
    const result = furusatoDeadline(Date.UTC(2027, 0, 5, 3, 0));
    expect(result.daysLeft).toBeNull();
    expect(result.sentence).toBe("今年の枠は12月31日までです");
  });
});
