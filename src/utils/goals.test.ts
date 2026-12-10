import { describe, expect, it } from "vitest";
import { daysInPeriod } from "./goals";

// Thursday 10 December 2026, local time.
const thursday = new Date(2026, 11, 10, 15, 0);

describe("daysInPeriod", () => {
  it("is 1 for today", () => {
    expect(daysInPeriod("TODAY", undefined, undefined, thursday)).toBe(1);
    expect(daysInPeriod("", undefined, undefined, thursday)).toBe(1);
  });

  it("counts the week from Monday", () => {
    expect(daysInPeriod("WEEKLY", undefined, undefined, thursday)).toBe(4);
    expect(daysInPeriod("WEEKLY", undefined, undefined, new Date(2026, 11, 7))).toBe(1);
    expect(daysInPeriod("WEEKLY", undefined, undefined, new Date(2026, 11, 13))).toBe(7);
  });

  it("counts the month so far", () => {
    expect(daysInPeriod("MONTHLY", undefined, undefined, thursday)).toBe(10);
  });

  it("counts both ends of a custom range", () => {
    expect(daysInPeriod("CUSTOM", "2026-11-01", "2026-11-30", thursday)).toBe(30);
    expect(daysInPeriod("CUSTOM", "2026-12-10", "2026-12-10", thursday)).toBe(1);
  });

  it("falls back to 1 for an incomplete or reversed custom range", () => {
    expect(daysInPeriod("CUSTOM", "2026-12-01", "", thursday)).toBe(1);
    expect(daysInPeriod("CUSTOM", "2026-12-10", "2026-12-01", thursday)).toBe(1);
  });
});
