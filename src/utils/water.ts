import type { WaterTotalDTO } from "@/api/dashboard";

type RawWater = number | WaterTotalDTO | null | undefined;

/** Today's water total in ml, whether the backend sent a number or a WaterTotalDTO object. */
export const getWaterTotalMl = (raw: RawWater): number => {
    if (raw == null) return 0;
    if (typeof raw === "number") return raw;
    if (typeof raw.totalamountMl === "number") return raw.totalamountMl;
    if (Array.isArray(raw.waterTotal)) {
        return raw.waterTotal.reduce((sum, entry: any) => sum + (entry.amountMl || entry.amount || 0), 0);
    }
    return 0;
};

/** Adds `amountMl` to the cached total while keeping the object shape other views read. */
export const addToWaterTotal = (raw: RawWater, amountMl: number): RawWater => {
    const total = getWaterTotalMl(raw) + amountMl;
    if (raw != null && typeof raw === "object") {
        return { ...raw, totalamountMl: total };
    }
    return total;
};
