import type { ExerciseEntry } from "@/api/dashboard";

/** Minutes for one exercise. The backend sends durationMinutes; `duration` is an older name. */
export const exerciseMinutes = (ex: Partial<ExerciseEntry> | null | undefined): number =>
    Number(ex?.durationMinutes ?? ex?.duration ?? 0) || 0;

/**
 * Total workout minutes: the sum of the listed exercises, or the backend's total
 * when the list is empty. One function, so the Overview and Workouts pages agree.
 */
export const totalWorkoutMinutes = (
    exercises: Array<Partial<ExerciseEntry>> | null | undefined,
    backendTotalMins?: number | null,
): number => {
    const sum = (exercises ?? []).reduce((acc, ex) => acc + exerciseMinutes(ex), 0);
    return sum > 0 ? sum : Number(backendTotalMins) || 0;
};
