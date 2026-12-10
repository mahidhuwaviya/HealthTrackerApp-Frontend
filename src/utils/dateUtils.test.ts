import { describe, expect, it } from "vitest";
import { toLocalDateString } from "./dateUtils";

describe("toLocalDateString", () => {
    it("uses the local calendar date, not UTC", () => {
        // 00:30 local time on 5 Jan: toISOString() would give 4 Jan in any timezone ahead of UTC.
        expect(toLocalDateString(new Date(2026, 0, 5, 0, 30))).toBe("2026-01-05");
    });
    it("zero-pads month and day", () => {
        expect(toLocalDateString(new Date(2026, 8, 9, 23, 59))).toBe("2026-09-09");
    });
});
