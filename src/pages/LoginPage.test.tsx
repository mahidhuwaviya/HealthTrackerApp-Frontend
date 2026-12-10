import { describe, expect, it, vi, beforeEach } from "vitest";
import { render } from "@testing-library/react";
import { toast } from "sonner";
import LoginPage from "./LoginPage";

vi.mock("sonner", () => ({ toast: { error: vi.fn(), success: vi.fn() } }));
vi.mock("@/hooks/useAuth", () => ({ useAuth: () => ({ login: vi.fn(), isAuthenticated: false }) }));
// Keep the test focused on the page itself.
vi.mock("@/components/auth/LoginForm", () => ({ LoginForm: () => null }));
vi.mock("@/components/auth/LoginVisuals", () => ({ LoginVisuals: () => null }));
vi.mock("@/components/auth/ForgotPasswordModal", () => ({ ForgotPasswordModal: () => null }));

describe("LoginPage Google sign-in error", () => {
    beforeEach(() => vi.mocked(toast.error).mockClear());

    it("shows an error and cleans the URL after a failed Google sign-in", () => {
        window.history.pushState(null, "", "/login?error=oauth_failed");
        render(<LoginPage />);
        expect(toast.error).toHaveBeenCalledTimes(1);
        expect(window.location.search).toBe("");
    });

    it("shows nothing on a normal visit", () => {
        window.history.pushState(null, "", "/login");
        render(<LoginPage />);
        expect(toast.error).not.toHaveBeenCalled();
    });
});
