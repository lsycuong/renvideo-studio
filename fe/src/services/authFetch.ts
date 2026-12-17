// src/services/authFetch.ts

const API_BASE = process.env.NEXT_PUBLIC_URL_BACKEND;

if (!API_BASE) {
  throw new Error("NEXT_PUBLIC_URL_BACKEND is missing");
}

type FetchOptions = {
  method?: string;
  headers?: Record<string, string>;
  body?: any;
};

let isRefreshing = false;
let refreshSubscribers: ((success: boolean) => void)[] = [];

const subscribeTokenRefresh = (cb: (success: boolean) => void) => {
  refreshSubscribers.push(cb);
};

const onRefreshed = (success: boolean) => {
  refreshSubscribers.forEach((cb) => cb(success));
  refreshSubscribers = [];
};

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : null;
}

export async function baseFetch(
  input: string,
  init?: FetchOptions
): Promise<Response> {
  const { method = "GET", headers = {}, body } = init || {};

  const csrfToken = getCookie("csrf_token") ?? "";
  const isFormData = body instanceof FormData;

  const url = input.startsWith("/") ? input : `/${input}`;

  const res = await fetch(`${API_BASE}${url}`, {
    method,
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(csrfToken ? { "x-csrf-token": csrfToken } : {}),
      ...headers,
    },
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  });

  return res;
}

export const publicFetch = baseFetch;

export async function authFetch(
  input: string,
  init?: FetchOptions,
  onAuthError?: () => void
): Promise<Response> {
  let response = await baseFetch(input, init);

  if (response.status === 401) {
    if (!isRefreshing) {
      isRefreshing = true;

      try {
        const refreshRes = await publicFetch("/auth/refresh", {
          method: "POST",
        });

        if (refreshRes.ok) {
          isRefreshing = false;
          onRefreshed(true);
          return baseFetch(input, init);
        } else {
          isRefreshing = false;
          onRefreshed(false);
          onAuthError?.();
          throw new Error("Session expired");
        }
      } catch (error) {
        isRefreshing = false;
        onRefreshed(false);
        onAuthError?.();
        throw error;
      }
    } else {
      const success = await new Promise<boolean>((resolve) => {
        subscribeTokenRefresh(resolve);
      });

      if (success) {
        return baseFetch(input, init);
      } else {
        onAuthError?.();
        throw new Error("Session expired");
      }
    }
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw {
      status: response.status,
      message: errorData.message || response.statusText,
      data: errorData,
    };
  }

  return response;
}
