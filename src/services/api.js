const BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

export async function apiRequest(endpoint, { method = "GET", body, fallback = null } = {}) {
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = BASE_URL ? `${BASE_URL}${cleanEndpoint}` : cleanEndpoint;

  try {
    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      throw new Error(`API ${method} ${cleanEndpoint} failed (${response.status})`);
    }

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return fallback;
    }

    return await response.json();
  } catch (err) {
    console.warn(`[API Fallback] ${cleanEndpoint}:`, err.message);
    return fallback;
  }
}

export const OccultApi = {
    login: (payload, fallback) =>
    apiRequest("/auth/login", { method: "POST", body: payload, fallback }),
  register: (payload, fallback) =>
    apiRequest("/auth/register", { method: "POST", body: payload, fallback }),
  logout: (fallback) =>
    apiRequest("/auth/logout", { method: "POST", fallback }),
  getMe: (fallback) => apiRequest("/me", { fallback }),
  getUnreadCount: (fallback) => apiRequest("/unread-count", { fallback }),
  getMaintenance: (fallback) => apiRequest("/maintenance", { fallback }),
  getPrices: (fallback) => apiRequest("/prices", { fallback }),
  getAvailability: (fallback) => apiRequest("/availability", { fallback }),
  getPending: (lang = "en", fallback) =>
    apiRequest(`/pending?language=${encodeURIComponent(lang)}`, { fallback }),
  getReportById: (reportId, lang = "en", fallback) =>
    apiRequest(`/${encodeURIComponent(reportId)}?language=${encodeURIComponent(lang)}`, {
      fallback,
    }),
  trackVisit: (payload, fallback) =>
    apiRequest("/visit", { method: "POST", body: payload, fallback }),
  trackSectionOpen: (payload, fallback) =>
    apiRequest("/section-open", { method: "POST", body: payload, fallback }),
  markNotificationsRead: (fallback) =>
    apiRequest("/notifications/mark-read", { method: "POST", fallback }),
  deductCredits: (payload, fallback) =>
    apiRequest("/credits/deduct", { method: "POST", body: payload, fallback }),
  submitSupportTicket: (payload, fallback) =>
    apiRequest("/support/tickets", { method: "POST", body: payload, fallback }),
  askAssistant: (payload, fallback) =>
    apiRequest("/assistant/ask", { method: "POST", body: payload, fallback }),
};