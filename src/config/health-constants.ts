/**
 * Global Health & Fitness Constants
 * Centralized source of truth for all fallback values, goals, and static mappings.
 */

export const HEALTH_DEFAULTS = {
    CALORIES_GOAL: 2000,
    WATER_GOAL_ML: 2000,
    STEPS_GOAL: 10000,
    // What the profile form has always pre-filled, so most saved profiles have it.
    WORKOUT_GOAL_MINS: 30,
};

/** Upper bounds for single entries. Kept in step with the backend's checks. */
export const INPUT_LIMITS = {
    WATER_ML_PER_ENTRY: 5000,
    MEAL_QUANTITY: 100,
    WORKOUT_MINUTES: 1440,
    STEPS_PER_DAY: 200000,
};

/** Allowed ranges for profile fields (metric). Match the backend's validation. */
export const PROFILE_LIMITS = {
    AGE: [1, 120],
    HEIGHT_CM: [50, 275],
    WEIGHT_KG: [2, 500],
    HEART_RATE: [30, 220],
    CALORIES: [500, 10000],
    WATER_ML: [1, 10000],
    STEPS: [1, 100000],
    WORKOUT_MINS: [1, 1440],
} as const;

export const UI_STRINGS = {
    AUTH: {
        FORGOT_PASSWORD_TOAST: "Password reset instructions have been sent to your email.",
        LOGIN_WELCOME: "Welcome back!",
        SIGNUP_SUCCESS: "Account created! Start your journey now.",
    },
    DASHBOARD: {
        NO_ACTIVITY: "No activity yet today.",
    }
};

export const AUTH_VALIDATION = {
    MIN_PASSWORD_LENGTH: 6,
    // The backend caps passwords so its pepper always fits in BCrypt's 72 bytes.
    MAX_PASSWORD_LENGTH: 40,
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};

// Enum Mappings for display labels to avoid hardcoding in components
export const ENUM_LABELS = {
    HEALTH_CONDITIONS: {
        NONE: "None",
        DIABETES: "Diabetes",
        HYPERTENSION: "Hypertension",
        ASTHMA: "Asthma",
        HEART_DISEASE: "Heart Disease",
        KIDNEY_DISEASE: "Kidney Disease",
        ARTHRITIS: "Arthritis",
        PREGNANCY: "Pregnancy",
        OTHER: "Other"
    },
    DIETARY_PREFERENCES: {
        NO_PREFERENCE: "Classic",
        VEGETARIAN: "Vegetarian",
        VEGAN: "Vegan",
        KETO: "Keto",
        PALEO: "Paleo",
        GLUTEN_FREE: "Gluten-Free",
        PESCATARIAN: "Pescatarian"
    },
    WORKOUT_ENVIRONMENTS: {
        GYM: "Commercial Gym",
        HOME: "Home (No Equipment)",
        HOME_GYM: "Home (Dumbbells)",
        OUTDOOR: "Outdoor / Park",
        PILATES: "Pilates"
    },
    GOALS: {
        WEIGHT_LOSS: "Weight Loss",
        MUSCLE_GAIN: "Muscle Gain",
        MAINTENANCE: "Maintenance",
        ATHLETIC_PERFORMANCE: "Athletic Performance"
    },
    ACTIVITY_LEVELS: {
        SEDENTARY: { label: "Sedentary", desc: "Little to no exercise" },
        LIGHTLY_ACTIVE: { label: "Lightly Active", desc: "Light exercise 1-3 days/week" },
        MODERATELY_ACTIVE: { label: "Moderately Active", desc: "Moderate exercise 3-5 days/week" },
        VERY_ACTIVE: { label: "Very Active", desc: "Hard exercise 6-7 days/week" }
    }
};
