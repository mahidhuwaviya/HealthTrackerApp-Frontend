import { describe, expect, it, vi, beforeEach } from "vitest";
import { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { toast } from "sonner";
import { apiClient, OWN_ERROR_TOAST } from "./client";

vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));

// Every request fails with a 500 and a server message.
apiClient.defaults.adapter = (config: InternalAxiosRequestConfig) =>
  Promise.reject(
    new AxiosError("Request failed", "ERR_BAD_RESPONSE", config, null, {
      status: 500,
      statusText: "Server Error",
      data: { message: "Database unavailable" },
      headers: {},
      config,
    }),
  );

describe("apiClient error toasts", () => {
  beforeEach(() => vi.clearAllMocks());

  it("shows one global toast for a failed request", async () => {
    await expect(apiClient.get("/summary")).rejects.toThrow();
    expect(toast.error).toHaveBeenCalledTimes(1);
  });

  it("gives identical errors the same toast id so they don't stack", async () => {
    await Promise.allSettled([apiClient.get("/a"), apiClient.get("/b")]);
    const ids = vi.mocked(toast.error).mock.calls.map(([, options]) => (options as { id?: string })?.id);
    expect(ids).toHaveLength(2);
    expect(ids[0]).toBeDefined();
    expect(ids[0]).toBe(ids[1]);
  });

  it("sends the user's timezone so the server knows their 'today'", async () => {
    const res = await apiClient.get("/tz", {
      adapter: (config: InternalAxiosRequestConfig) =>
        Promise.resolve({ data: config.headers["X-Timezone"], status: 200, statusText: "OK", headers: {}, config }),
    });
    expect(res.data).toBe(Intl.DateTimeFormat().resolvedOptions().timeZone);
  });

  it("skips the global toast when the caller shows its own", async () => {
    await expect(apiClient.post("/log", {}, OWN_ERROR_TOAST)).rejects.toThrow();
    expect(toast.error).not.toHaveBeenCalled();
  });
});
