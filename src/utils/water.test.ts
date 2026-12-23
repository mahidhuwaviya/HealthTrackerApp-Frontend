import { describe, expect, it } from "vitest";
import type { WaterLogEntry } from "@/api/dashboard";
import { addToWaterTotal, getWaterTotalMl, waterAmountError } from "./water";

describe("waterAmountError", () => {
    it("rejects empty, zero and huge amounts", () => {
        expect(waterAmountError(NaN)).not.toBeNull();
        expect(waterAmountError(0)).not.toBeNull();
        expect(waterAmountError(10000)).not.toBeNull();
    });
    it("accepts a normal glass", () => {
        expect(waterAmountError(250)).toBeNull();
    });
});

describe("getWaterTotalMl", () => {
    it("reads the backend object", () => {
        expect(getWaterTotalMl({ totalamountMl: 750, waterTotal: [] })).toBe(750);
    });
    it("sums the list when no total is present", () => {
        expect(getWaterTotalMl({ waterTotal: [{ amountMl: 250 } as WaterLogEntry, { amountMl: 500 } as WaterLogEntry] })).toBe(750);
    });
    it("accepts a plain number and empty values", () => {
        expect(getWaterTotalMl(300)).toBe(300);
        expect(getWaterTotalMl(undefined)).toBe(0);
        expect(getWaterTotalMl(null)).toBe(0);
    });
});

describe("addToWaterTotal", () => {
    it("keeps the object shape (never turns it into a number)", () => {
        const updated = addToWaterTotal({ totalamountMl: 500, waterTotal: [] }, 250);
        expect(updated).toEqual({ totalamountMl: 750, waterTotal: [] });
    });
    it("adds to a plain number", () => {
        expect(addToWaterTotal(100, 250)).toBe(350);
    });
});
