import { apiClient } from "./client";
import { API_ROUTES } from "./endpoints";

export const waterApi = {
    logWaterIntake: async (amountMl: number, userEmail?: string) => {
        const response = await apiClient.post(API_ROUTES.WATER.LOG, {
            amount: amountMl,
            date: new Date().toISOString().split('T')[0],
            userEmail: userEmail
        }, {
            withCredentials: true
        });
        return response.data;
    },

    // waterLogId makes the backend delete exactly this entry; date/amount are
    // only used by older backends (which delete every entry with that amount).
    deleteWaterLog: async (payload: { waterLogId?: number; date: string; amount: number; unit?: string }): Promise<void> => {
        await apiClient.delete(API_ROUTES.WATER.DELETE, {
            data: {
                waterLogId: payload.waterLogId,
                date: payload.date,
                amount: payload.amount,
                unit: payload.unit ?? "ml"
            }
        });
    }
};
