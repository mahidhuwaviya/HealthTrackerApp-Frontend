import { apiClient } from "./client";
import { API_ROUTES } from "./endpoints";
import { UserProfileData } from "./profile";
import { MealEntryDto } from "./food";

export interface DailyLog {
    totalDailyCalories: number;
    totalDailyProtein: number;
    totalDailyCarbs: number;
    totalDailyFats: number;
    waterIntake: number;
    todaysMeals: MealEntryDto[];
}

export interface WalkingLog {
    id?: number;
    steps?: number;
    disCovered?: number;   // field used in WalkingEntryRequestDTO
    distanceKm?: number;   // backend response field
    distance?: number;
    caloriesBurned?: number;
    date?: string;
    logDate?: string;      // backend response field
    unit?: string;
}

export interface WalkingResponseDTO {
    list: WalkingLog[];
}

export interface ExerciseEntry {
    exerciseName?: string; // Backend sends this
    name?: string; // Old frontend Type fallback
    durationMinutes?: number; // Backend likely sends this
    duration?: number; // Old frontend Type fallback
    sets: number;
    reps: number;
    weightKg?: number;
    weight?: number;
    caloriesBurned?: number;
    id?: number; // Entry id, used to delete the exercise
    workoutType?: string;
    type?: string; // Fallback for workoutType
    logTime?: string;
}

export interface WorkoutResponseDTO {
    caloriesBurned?: number;
    totalHrsWorkoutToday?: number;
    totalMinsWorkoutToday?: number;
    exerciseEntries?: ExerciseEntry[];
    exercises?: ExerciseEntry[]; // Helper in case of alias
}

export interface WaterLogEntry {
    id?: number;
    waterLogId?: number; // Backend field
    amount: number;
    amountMl?: number; // Backend field
    time?: string; // "HH:mm" or ISO
    loggedAt?: string; // Backend field
    logDate?: string; // Backend field for dates
    logTime: string; // Backend field for times
}

export interface WaterTotalDTO {
    totalamountMl?: number;
    waterTotal?: WaterLogEntry[]; // Backend sends list here
}

export interface DashboardDTO {
    dailyLog: DailyLog;
    profile: UserProfileData;
    totalWaterToday: number | WaterTotalDTO;
    waterLogs?: WaterLogEntry[]; // Added based on user feedback
    water_logs?: WaterLogEntry[]; // Snake-case alias read as a fallback by WaterView
    workoutLog: WorkoutResponseDTO;
    walkingStats: WalkingResponseDTO; // backend sends { list: WalkingLog[] }
}

export interface ParticularTimeRequestDTO {
    type: "FOOD" | "WATER" | "STEPCOUNTER" | "EXERCISE" | "ALL" | "HEALTH";
    period: "TODAY" | "WEEKLY" | "MONTHLY" | "CUSTOM" | "";
    customStartDate?: string; // YYYY-MM-DD
    customEndDate?: string; // YYYY-MM-DD
}

export interface MealResponseDTO {
    date: string;
    totalDailyCalories: number;
    totalDailyProtein: number;
    totalDailyCarbs: number;
    totalDailyFats: number;
    mealEntries: MealEntryDto[];
}

export interface ParticularTimeResponseDTO {
    foodData?: MealResponseDTO;
    waterData?: WaterTotalDTO;
    stepData?: WalkingResponseDTO; // backend returns WalkingResponseDTO { list: WalkingLog[] }
    exerciseData?: WorkoutResponseDTO;
    userData?: UserProfileData;
}

export const dashboardApi = {
    getSummary: async (): Promise<DashboardDTO> => {
        const response = await apiClient.get<DashboardDTO>(API_ROUTES.DASHBOARD.SUMMARY);
        return response.data;
    },
    getParticularSummary: async (req: ParticularTimeRequestDTO): Promise<ParticularTimeResponseDTO> => {
        const response = await apiClient.post<ParticularTimeResponseDTO>(API_ROUTES.DASHBOARD.SUMMARY_PARTICULAR, req);
        return response.data;
    }
};
