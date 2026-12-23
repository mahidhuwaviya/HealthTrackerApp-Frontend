/**
 * YYYY-MM-DD in the user's local timezone.
 * (toISOString() gives the UTC date, which is "yesterday" for e.g. IST users
 * between 00:00 and 05:30.)
 */
export const toLocalDateString = (d: Date = new Date()): string => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
};

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
const TIME_ONLY = /^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?$/;

/**
 * Parses what the backend sends: a LocalDate/LocalDateTime array, "YYYY-MM-DD",
 * or "YYYY-MM-DD HH:mm:ss" / "YYYY-MM-DDTHH:mm:ss". Always in local time:
 * new Date("2026-12-19") would be UTC midnight, i.e. the previous evening in the US.
 */
const parseBackendDate = (val: unknown): { date: Date; hasTime: boolean } | null => {
    if (Array.isArray(val)) {
        if (val.length < 3) return null;
        const [y, m, d, hh = 0, mm = 0, ss = 0] = val as number[];
        return { date: new Date(y, m - 1, d, hh, mm, ss), hasTime: val.length > 3 };
    }
    if (typeof val !== "string" || !val.trim()) return null;
    const s = val.trim();
    if (DATE_ONLY.test(s)) {
        const [y, m, d] = s.split("-").map(Number);
        return { date: new Date(y, m - 1, d), hasTime: false };
    }
    // A date-time without a zone is parsed as local time once it uses "T".
    const date = new Date(s.includes("T") ? s : s.replace(" ", "T"));
    return isNaN(date.getTime()) ? null : { date, hasTime: true };
};

export const formatDashboardDate = (dateVal: unknown, timeVal?: unknown): string => {
    try {
        let parsed = parseBackendDate(dateVal);

        // A separate time: either "HH:mm[:ss]" or a full date-time such as logTime
        // ("2026-12-19 08:30:00"). The old code fed the full value to setHours,
        // which read the year as the hour and moved the date ~84 days ahead.
        if (typeof timeVal === "string" && timeVal.trim()) {
            const t = timeVal.trim();
            const timeOnly = TIME_ONLY.exec(t);
            if (timeOnly && parsed) {
                parsed.date.setHours(parseInt(timeOnly[1], 10), parseInt(timeOnly[2], 10), 0, 0);
                parsed = { date: parsed.date, hasTime: true };
            } else if (!timeOnly) {
                const full = parseBackendDate(t);
                if (full?.hasTime) parsed = full;
            }
        } else if (Array.isArray(timeVal)) {
            const full = parseBackendDate(timeVal);
            if (full?.hasTime) parsed = full;
        }

        if (parsed && !isNaN(parsed.date.getTime())) {
            return parsed.date.toLocaleString([], parsed.hasTime
                ? { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
                : { month: 'short', day: 'numeric' });
        }

        // Fallback to raw string concatenation if parsing fails nicely
        if (dateVal && typeof dateVal === 'string' && timeVal && typeof timeVal === 'string') {
            return `${dateVal} ${timeVal}`;
        }
        if (dateVal && typeof dateVal === 'string') {
            return dateVal;
        }

    } catch (e) {
        console.error("Error formatting date:", e);
    }
    return '-';
};
