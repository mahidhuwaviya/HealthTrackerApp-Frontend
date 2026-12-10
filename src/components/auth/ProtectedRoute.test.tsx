import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Router } from "wouter";
import staticLocationHook from "wouter/static-location";
import { AuthProvider } from "@/context/AuthContext";
import { ProtectedRoute } from "./ProtectedRoute";
import { authApi } from "@/api/auth";

vi.mock("@/api/auth", () => ({
    authApi: { getUser: vi.fn(), logout: vi.fn() },
}));

const renderAt = (path: string) => {
    const hook = staticLocationHook(path, { record: true });
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <Router hook={hook}>
                    <ProtectedRoute component={() => <div>dashboard content</div>} />
                </Router>
            </AuthProvider>
        </QueryClientProvider>
    );
    return hook;
};

describe("ProtectedRoute after a page refresh", () => {
    it("shows the page for a logged-in user without redirecting to /login", async () => {
        vi.mocked(authApi.getUser).mockResolvedValue({ userEmail: "me@x.com", userName: "me" } as any);

        const hook = renderAt("/dashboard/meals");

        expect(await screen.findByText("dashboard content")).toBeInTheDocument();
        expect(hook.history).not.toContain("/login");
    });

    it("redirects to /login when there is no session", async () => {
        vi.mocked(authApi.getUser).mockRejectedValue({ response: { status: 401 } });

        const hook = renderAt("/dashboard/meals");

        await vi.waitFor(() => expect(hook.history).toContain("/login"));
        expect(screen.queryByText("dashboard content")).not.toBeInTheDocument();
    });
});
