import axios from 'axios';
import { toast } from "sonner"; // Using Sonner as configured in App.tsx

import { extractErrorMessage } from "@/utils/errorHandling";

declare module "axios" {
    interface AxiosRequestConfig {
        /** On 401, reject without redirecting to /login. */
        skipRedirect?: boolean;
        /** The caller shows its own error message, so don't add a global toast. */
        skipErrorToast?: boolean;
    }
}

/** Request config for calls whose callers show their own error toast. */
export const OWN_ERROR_TOAST = { skipErrorToast: true } as const;

// Default to environment variable. Fail if not set.
const BASE_URL = import.meta.env.VITE_API_URL;

export const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // Critical for HttpOnly Cookies
});

// The backend runs in UTC; it uses this to work out the user's "today", week and month.
const userTimeZone = (() => {
    try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    } catch {
        return "";
    }
})();

apiClient.interceptors.request.use((config) => {
    if (userTimeZone && config.headers) {
        config.headers["X-Timezone"] = userTimeZone;
    }
    return config;
});

// Response interceptor for global error handling
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle 401 Unauthorized globally
        if (error.response?.status === 401) {
            // Check if the request explicitly opted out of global auth redirect
            // We use 'any' cast because the config property is custom
            const skipRedirect = (error.config as any)?.skipRedirect;

            if (skipRedirect) {
                // Do not redirect, just reject
                return Promise.reject(error);
            }

            console.warn('Unauthorized access - potential session expiry.');

            // Clear any client-side leftovers (though authoritative state is in cookies)
            localStorage.removeItem("user");

            // Only redirect if not already at login to prevent loops
            if (window.location.pathname !== "/login") {
                window.location.href = "/login";
            }
        }

        // The caller shows its own message; a second toast would be a duplicate.
        else if (error.config?.skipErrorToast) {
            // no global toast
        }

        // Handle 403 Forbidden
        else if (error.response?.status === 403) {
            const message = "You do not have permission to perform this action.";
            toast.error(message, { id: message });
        }

        // Handle 500 Server Errors & 4xx Errors (Except 401 and 403 specific overrides above)
        // using the robust Error Extractor. The id stops several requests that
        // fail together (e.g. server down) from stacking identical toasts.
        else if (error.response?.status >= 400 || !error.response) {
             const message = extractErrorMessage(error);
             toast.error(message, { id: message });
        }

        return Promise.reject(error);
    }
);
