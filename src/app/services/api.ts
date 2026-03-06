/**
 * API Service for Graduate Management System (Vite).
 * - In development: uses relative "/api" so Vite proxy forwards to backend (same-origin, no permission prompts).
 * - In production: set VITE_API_URL to your API base (e.g. "https://your-api.com/api").
 */

const raw = (import.meta.env as any).VITE_API_URL as string | undefined;
const API_BASE_URL = (raw ?? (import.meta.env.DEV ? "/api" : "")).replace(/\/$/, "");

if (!API_BASE_URL) {
  throw new Error("VITE_API_URL is not set. For production builds, set it in your .env file.");
}

/** Base URL for the API (e.g. http://127.0.0.1:8000/api). Export for use as fetch client base. */
export const apiBaseUrl = API_BASE_URL;

/** Fetch-based client: GET/POST/etc. with auth header. */
async function apiCall<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const token = localStorage.getItem("authToken");

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options?.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    localStorage.removeItem("authToken");
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("username");
    throw new Error("UNAUTHORIZED");
  }

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

// Auth API
export const authAPI = {
  login: async (username: string, password: string) => {
    return apiCall<{ token: string; user: any }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
  },

  logout: async () => {
    return apiCall("/auth/logout", { method: "POST" });
  },

  getCurrentUser: async () => {
    return apiCall<any>("/auth/me");
  },
};

// Graduate API
export const graduateAPI = {
  search: async (criteria: Record<string, string>) => {
    const params = new URLSearchParams();
    Object.entries(criteria).forEach(([k, v]) => {
      if (v != null && String(v).trim() !== "") params.set(k, String(v).trim());
    });
    const q = params.toString();
    return apiCall<any[]>(`/graduates/search${q ? `?${q}` : ""}`);
  },

  getById: async (id: number) => {
    return apiCall<any>(`/graduates/${id}`);
  },

  create: async (data: any) => {
    return apiCall<any>("/graduates", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update: async (id: number, data: any) => {
    return apiCall<any>(`/graduates/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  delete: async (id: number) => {
    return apiCall(`/graduates/${id}`, { method: "DELETE" });
  },
};

// Thesis API
export const thesisAPI = {
  getByGraduate: async (graduateId: number) => {
    return apiCall<any[]>(`/theses?graduate_id=${graduateId}`);
  },

  create: async (data: any) => {
    return apiCall<any>("/theses", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update: async (id: number, data: any) => {
    return apiCall<any>(`/theses/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  delete: async (id: number) => {
    return apiCall(`/theses/${id}`, { method: "DELETE" });
  },
};

// Publication API
export const publicationAPI = {
  getByGraduate: async (graduateId: number) => {
    return apiCall<any[]>(`/publications?graduate_id=${graduateId}`);
  },

  create: async (data: any) => {
    return apiCall<any>("/publications", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update: async (id: number, data: any) => {
    return apiCall<any>(`/publications/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  delete: async (id: number) => {
    return apiCall(`/publications/${id}`, { method: "DELETE" });
  },
};

// Work History API
export const workHistoryAPI = {
  getByGraduate: async (graduateId: number) => {
    return apiCall<any[]>(`/work-history?graduate_id=${graduateId}`);
  },

  create: async (data: any) => {
    return apiCall<any>("/work-history", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update: async (id: number, data: any) => {
    return apiCall<any>(`/work-history/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  delete: async (id: number) => {
    return apiCall(`/work-history/${id}`, { method: "DELETE" });
  },
};

/** Fetch client: (endpoint, options) => fetch(apiBaseUrl + endpoint, { ...options, headers with auth }). */
export { apiCall as apiClient };

export default {
  auth: authAPI,
  graduate: graduateAPI,
  thesis: thesisAPI,
  publication: publicationAPI,
  workHistory: workHistoryAPI,
};
