import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { toast } from "sonner";
import { WorkoutLogPopup } from "./WorkoutLogPopup";
import { WorkoutType, workoutApi } from "@/api/workout";

vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));
vi.mock("@/api/workout", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/api/workout")>();
  return {
    ...actual,
    workoutApi: { logWorkout: vi.fn(), searchExercises: vi.fn() },
  };
});

const renderPopup = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <WorkoutLogPopup isOpen onClose={() => {}} />
    </QueryClientProvider>,
  );

const fillRow = (name: string, minutes: string) => {
  fireEvent.change(screen.getByPlaceholderText("Search exercise..."), { target: { value: name } });
  const [minutesInput] = screen.getAllByRole("spinbutton");
  fireEvent.change(minutesInput, { target: { value: minutes } });
};

describe("WorkoutLogPopup", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(workoutApi.logWorkout).mockResolvedValue(undefined as any);
    vi.mocked(workoutApi.searchExercises).mockResolvedValue([]);
  });

  it("rejects an exercise with 0 minutes", async () => {
    renderPopup();
    fillRow("Run", "0");
    fireEvent.click(screen.getByText("Save"));

    expect(toast.error).toHaveBeenCalled();
    expect(workoutApi.logWorkout).not.toHaveBeenCalled();
  });

  it("sends the selected workout type on every exercise", async () => {
    renderPopup();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: WorkoutType.YOGA } });
    fillRow("Sun salutation", "20");
    fireEvent.click(screen.getByText("Save"));

    await waitFor(() => expect(workoutApi.logWorkout).toHaveBeenCalled());
    const payload = vi.mocked(workoutApi.logWorkout).mock.calls[0][0];
    expect(payload.type).toBe(WorkoutType.YOGA);
    expect(payload.exercises[0].type).toBe(WorkoutType.YOGA);
  });
});
