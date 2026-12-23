import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import DetailedProfileModal from "./DetailedProfileModal";
import { profileApi, type UserProfileData } from "@/api/profile";

vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock("@/api/profile", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/api/profile")>();
  return {
    ...actual,
    profileApi: {
      getProfile: vi.fn(),
      createProfile: vi.fn(),
      updateProfile: vi.fn(),
    },
  };
});

const savedProfile = {
  userProfileDataId: 1,
  age: 30,
  gender: "MALE",
  activityLevel: "MODERATELY_ACTIVE",
  currentWeightKg: 80,
  currentHeightCm: 180,
  weightUnit: "kg",
  heightUnit: "cm",
  targetWeightKg: 75,
  mainGoal: "LOSE_WEIGHT",
  dailyCalorieTarget: 1800,
  dailyGoalWorkoutTarget: 30,
  dailyWaterGoalMl: 2000,
  dietary: ["VEGETARIAN"],
  workoutEnv: ["GYM"],
};

const renderModal = () =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <DetailedProfileModal isOpen onClose={() => {}} />
    </QueryClientProvider>,
  );

describe("DetailedProfileModal", () => {
  beforeEach(() => {
    vi.mocked(profileApi.getProfile).mockResolvedValue(savedProfile as unknown as UserProfileData);
  });

  it("keeps the saved calorie target when opening step 2", async () => {
    renderModal();
    fireEvent.click(await screen.findByText("Update Details"));
    fireEvent.click(screen.getByText("Next Step"));

    expect((screen.getByLabelText("Daily Calorie Target (kcal)") as HTMLInputElement).value).toBe("1800");
  });

  it("recalculates the calorie target when the age changes", async () => {
    renderModal();
    fireEvent.click(await screen.findByText("Update Details"));
    fireEvent.change(screen.getByLabelText("Age"), { target: { value: "40" } });
    fireEvent.click(screen.getByText("Next Step"));

    expect((screen.getByLabelText("Daily Calorie Target (kcal)") as HTMLInputElement).value).not.toBe("1800");
  });

  it.each(["Age", "Weight", "Height"])("blocks the next step when %s is 0 or negative", async (field) => {
    renderModal();
    fireEvent.click(await screen.findByText("Update Details"));

    fireEvent.change(screen.getByLabelText(field), { target: { value: "0" } });
    expect(screen.getByText("Next Step").closest("button")).toBeDisabled();

    fireEvent.change(screen.getByLabelText(field), { target: { value: "-5" } });
    expect(screen.getByText("Next Step").closest("button")).toBeDisabled();
  });

  it("blocks the next step for an impossible age", async () => {
    renderModal();
    fireEvent.click(await screen.findByText("Update Details"));
    fireEvent.change(screen.getByLabelText("Age"), { target: { value: "150" } });
    expect(screen.getByText("Next Step").closest("button")).toBeDisabled();
  });

  it("converts the weight when switching to lbs", async () => {
    renderModal();
    fireEvent.click(await screen.findByText("Update Details"));
    fireEvent.click(screen.getByText("lbs"));

    expect((screen.getByLabelText("Weight") as HTMLInputElement).value).toBe("176.4");
  });
});
