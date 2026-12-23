import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AxiosError, type AxiosResponse } from "axios";
import { Router } from "wouter";
import staticLocationHook from "wouter/static-location";
import DashboardPage from "./DashboardPage";
import { useDashboardData } from "@/hooks/useDashboardData";

vi.mock("@/hooks/useDashboardData", () => ({ useDashboardData: vi.fn() }));
vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ user: { name: "Test User" } }) }));

const { stub } = vi.hoisted(() => ({
  stub: (name: string) => () => <div>{name}</div>,
}));
vi.mock("@/components/layout/AppSidebar", () => ({ AppSidebar: stub("sidebar") }));
vi.mock("@/components/dashboard/modals/DetailedProfileModal", () => ({ default: stub("") }));
vi.mock("@/components/dashboard/DashboardHeader", () => ({ DashboardHeader: stub("header") }));
vi.mock("@/components/dashboard/MealsView", () => ({ MealsView: stub("meals view") }));
vi.mock("@/components/dashboard/WaterView", () => ({ WaterView: stub("water view") }));
vi.mock("@/components/dashboard/WorkoutsView", () => ({ WorkoutsView: stub("workouts view") }));
vi.mock("@/components/dashboard/StepsView", () => ({ StepsView: stub("steps view") }));
vi.mock("@/components/dashboard/HealthView", () => ({ HealthView: stub("health view") }));
vi.mock("@/components/dashboard/OverviewView", () => ({ OverviewView: stub("overview view") }));
vi.mock("@/components/dashboard/modals/QuickAddModal", () => ({ QuickAddModal: stub("") }));
vi.mock("@/components/dashboard/modals/UpdateGoalsModal", () => ({ UpdateGoalsModal: stub("") }));
vi.mock("@/components/dashboard/AdminView", () => ({ AdminView: stub("admin view") }));
vi.mock("@/components/dashboard/MealEntryPopup", () => ({ MealEntryPopup: stub("") }));
vi.mock("@/components/dashboard/WorkoutLogPopup", () => ({ WorkoutLogPopup: stub("") }));
vi.mock("@/components/dashboard/WaterLogPopup", () => ({ WaterLogPopup: stub("") }));

const renderAt = (path: string) =>
  render(
    <Router hook={staticLocationHook(path)}>
      <DashboardPage />
    </Router>,
  );

const mockQuery = (state: Record<string, unknown>) =>
  vi.mocked(useDashboardData).mockReturnValue({
    data: undefined,
    isLoading: false,
    isError: false,
    isFetching: false,
    refetch: vi.fn(),
    ...state,
  } as unknown as ReturnType<typeof useDashboardData>);

describe("DashboardPage", () => {
  beforeEach(() => vi.clearAllMocks());

  it("shows an error with a retry button instead of Locked when loading fails", () => {
    const refetch = vi.fn();
    mockQuery({ isError: true, refetch });
    renderAt("/dashboard/meals");

    expect(screen.queryByText(/Locked/)).toBeNull();
    fireEvent.click(screen.getByText("Try again"));
    expect(refetch).toHaveBeenCalled();
  });

  it("asks a new user without a profile to set one up instead of showing an error", () => {
    const error = new AxiosError("Bad Request", "ERR_BAD_REQUEST", undefined, undefined, {
      status: 400,
      data: "Profile not found",
    } as AxiosResponse);
    mockQuery({ isError: true, error });
    renderAt("/dashboard/overview");

    expect(screen.getByText("Set up your health profile")).toBeTruthy();
    expect(screen.queryByText("Try again")).toBeNull();
  });

  it("still shows the error screen for other 400 errors", () => {
    const error = new AxiosError("Bad Request", "ERR_BAD_REQUEST", undefined, undefined, {
      status: 400,
      data: "Something else",
    } as AxiosResponse);
    mockQuery({ isError: true, error });
    renderAt("/dashboard/overview");

    expect(screen.getByText("Try again")).toBeTruthy();
  });

  it("doesn't show Locked while the summary is loading", () => {
    mockQuery({ isLoading: true, isFetching: true });
    renderAt("/dashboard/water");

    expect(screen.queryByText(/Locked/)).toBeNull();
  });

  it("still shows Locked when the profile is incomplete", () => {
    mockQuery({ data: { profile: {} } });
    renderAt("/dashboard/steps");

    expect(screen.getByText("Step Tracking Locked")).toBeTruthy();
  });

  it("shows the page when the profile is complete", () => {
    mockQuery({ data: { profile: { isOnboardingComplete: true } } });
    renderAt("/dashboard/steps");

    expect(screen.getByText("steps view")).toBeTruthy();
  });
});
