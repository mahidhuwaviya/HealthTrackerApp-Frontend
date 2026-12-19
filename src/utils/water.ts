import type { WaterTotalDTO } from "@/api/dashboard";
import { INPUT_LIMITS } from "@/config/health-constants";

/** Why a custom water amount (ml) can't be logged, or null if it can. */
export const waterAmountError = (amount: number): string | null => {
    if (!Number.isFinite(amount) || amount <= 0) return "Enter an amount greater than 0 ml.";
    if (amount > INPUT_LIMITS.WATER_ML_PER_ENTRY) return `One entry can be at most ${INPUT_LIMITS.WATER_ML_PER_ENTRY} ml.`;
    return null;
};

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
