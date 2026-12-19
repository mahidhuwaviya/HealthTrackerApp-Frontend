import { describe, expect, it } from "vitest";
import { formatDashboardDate, toLocalDateString } from "./dateUtils";

const fmt = (d: Date, withTime = true) =>
    d.toLocaleString([], withTime
        ? { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }
        : { month: "short", day: "numeric" });

describe("formatDashboardDate", () => {
    it("keeps the day when the time is a full date-time (water logTime)", () => {
        expect(formatDashboardDate("2026-12-19", "2026-12-19 08:30:00")).toBe(fmt(new Date(2026, 11, 19, 8, 30)));
    });
    it("keeps the day for an ISO date-time passed twice (meals)", () => {
        expect(formatDashboardDate("2026-12-19T08:30:00", "2026-12-19T08:30:00")).toBe(fmt(new Date(2026, 11, 19, 8, 30)));
    });
    it("applies a plain HH:mm time", () => {
        expect(formatDashboardDate("2026-12-19", "21:05")).toBe(fmt(new Date(2026, 11, 19, 21, 5)));
    });
    it("shows a date-only value as that local day, without a made-up time", () => {
        expect(formatDashboardDate("2026-12-19")).toBe(fmt(new Date(2026, 11, 19), false));
    });
    it("reads Spring's array format", () => {
        expect(formatDashboardDate([2026, 12, 19, 7, 15])).toBe(fmt(new Date(2026, 11, 19, 7, 15)));
    });
});

describe("toLocalDateString", () => {
    it("uses the local calendar date, not UTC", () => {
        // 00:30 local time on 5 Jan: toISOString() would give 4 Jan in any timezone ahead of UTC.
        expect(toLocalDateString(new Date(2026, 0, 5, 0, 30))).toBe("2026-01-05");
    });
    it("zero-pads month and day", () => {
        expect(toLocalDateString(new Date(2026, 8, 9, 23, 59))).toBe("2026-09-09");
    });
});
