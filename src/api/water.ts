import { apiClient, OWN_ERROR_TOAST } from "./client";
import { API_ROUTES } from "./endpoints";
import { toLocalDateString } from "@/utils/dateUtils";

export const waterApi = {
    logWaterIntake: async (amountMl: number, userEmail?: string) => {
        const response = await apiClient.post(API_ROUTES.WATER.LOG, {
            amount: amountMl,
            date: toLocalDateString(),
            userEmail: userEmail
        }, {
            withCredentials: true,
            ...OWN_ERROR_TOAST
        });
        return response.data;
    },

    // waterLogId makes the backend delete exactly this entry; date/amount are
    // only used by older backends (which delete every entry with that amount).
    deleteWaterLog: async (payload: { waterLogId?: number; date: string; amount: number; unit?: string }): Promise<void> => {
        await apiClient.delete(API_ROUTES.WATER.DELETE, {
            ...OWN_ERROR_TOAST,
            data: {
                waterLogId: payload.waterLogId,
                date: payload.date,
                amount: payload.amount,
                unit: payload.unit ?? "ml"
            }
        });
    }
};
