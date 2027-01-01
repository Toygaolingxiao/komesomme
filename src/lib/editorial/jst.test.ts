import { describe, expect, it } from "vitest";
import { furusatoDeadline } from "@/lib/editorial/jst";

describe("furusatoDeadline", () => {
  it("counts down in December Tokyo time", () => {
    // 2026-12-29 12:00 JST
    const result = furusatoDeadline(Date.UTC(2026, 11, 29, 3, 0));
    expect(result.daysLeft).toBe(2);
    expect(result.season).toBe("december");
    expect(result.sentence).toBe("今年の枠は12月31日まで、あと2日です");
  });

  it("says today on the 31st", () => {
    const result = furusatoDeadline(Date.UTC(2026, 11, 31, 3, 0));
    expect(result.daysLeft).toBe(0);
    expect(result.sentence).toBe("今年の枠は今日、12月31日までです");
  });

  it("frames January as the allowance just opened", () => {
    const result = furusatoDeadline(Date.UTC(2027, 0, 5, 3, 0));
    expect(result.daysLeft).toBeNull();
    expect(result.season).toBe("new-year");
    expect(result.sentence).toBe(
      "今年の枠は年明けに開いたばかりで、12月31日まで使えます",
    );
  });

  it("states the deadline plainly the rest of the year", () => {
    const result = furusatoDeadline(Date.UTC(2027, 5, 15, 3, 0));
    expect(result.daysLeft).toBeNull();
    expect(result.season).toBe("evergreen");
    expect(result.sentence).toBe("今年の枠は12月31日まで使えます");
  });

  it("switches to new-year copy on January 1st, no year-end urgency", () => {
    // 2027-01-01 00:30 JST
    const result = furusatoDeadline(Date.UTC(2026, 11, 31, 15, 30));
    expect(result.month).toBe(1);
    expect(result.day).toBe(1);
    expect(result.daysLeft).toBeNull();
    expect(result.season).toBe("new-year");
    expect(result.sentence).toBe(
      "今年の枠は年明けに開いたばかりで、12月31日まで使えます",
    );
  });

  it("is evergreen in February and November", () => {
    for (const [monthIndex, day] of [
      [1, 1],
      [10, 30],
    ] as const) {
      const result = furusatoDeadline(Date.UTC(2027, monthIndex, day, 3, 0));
      expect(result.daysLeft).toBeNull();
      expect(result.season).toBe("evergreen");
      expect(result.sentence).toBe("今年の枠は12月31日まで使えます");
    }
  });
});
