import { apiClient, OWN_ERROR_TOAST } from "./client";
import { API_ROUTES } from "./endpoints";
import type { ExerciseEntry } from "./dashboard";

export enum WorkoutType {
    STRENGTH_TRAINING = "STRENGTH_TRAINING",
    CARDIO_VIGOROUS = "CARDIO_VIGOROUS",
    CARDIO_LIGHT = "CARDIO_LIGHT",
    YOGA = "YOGA",
    HIIT = "HIIT",
    WALKING = "WALKING"
}

export interface ExerciseLog {
    exerciseName: string;
    sets: number;
    reps: number;
    weightKg: number;
    durationMinutes: number;
    gifUrl?: string;
    type: WorkoutType;

}

export interface WorkoutLogRequest {
    type: WorkoutType;
    date: string;
    exercises: ExerciseLog[];
}

export interface ExerciseSearchResult {
    name: string;
    imageUrl?: string; // Optional image/gif url if available
}

export interface ExerciseDeleteRequest {
    id: number;
    workoutType: string;
    logTime: string;
    exerciseName: string;
    gifUrl?: string;
    sets: number;
    reps: number;
    weightKg: number;
    durationMinutes: number;
    caloriesBurned: number;
}

export const workoutApi = {
    searchExercises: async (query: string): Promise<ExerciseSearchResult[]> => {
        const response = await apiClient.get<ExerciseSearchResult[]>(API_ROUTES.WORKOUTS.SEARCH, {
            params: { name: query }
        });
        return response.data;
    },

    logWorkout: async (data: WorkoutLogRequest) => {
        const response = await apiClient.post(API_ROUTES.WORKOUTS.LOG, data, OWN_ERROR_TOAST);
        return response.data;
    },

    deleteExercise: async (payload: ExerciseEntry): Promise<void> => {
        await apiClient.delete(API_ROUTES.WORKOUTS.DELETE, {
            data: payload,
            ...OWN_ERROR_TOAST
        });
    }
};
