export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const BASE_URL = "/api";

let onUnauthorized: (() => void) | null = null;

export function setOnUnauthorized(callback: (() => void) | null): void {
  onUnauthorized = callback;
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const data = await response.json();
    if (data && typeof data === "object" && "message" in data) {
      return String((data as { message?: unknown }).message);
    }
  } catch {
    // ignore
  }
  return response.statusText || "Request failed";
}

export async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: "GET",
    credentials: "include",
  });

  if (response.status === 401) {
    onUnauthorized?.();
    const msg = await readErrorMessage(response);
    throw new ApiError(401, msg);
  }

  if (!response.ok) {
    const msg = await readErrorMessage(response);
    throw new ApiError(response.status, msg);
  }

  return (await response.json()) as T;
}

export async function apiPost<TResponse, TBody>(
  path: string,
  body?: TBody
): Promise<TResponse> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (response.status === 401) {
    onUnauthorized?.();
    const msg = await readErrorMessage(response);
    throw new ApiError(401, msg);
  }

  if (!response.ok) {
    const msg = await readErrorMessage(response);
    throw new ApiError(response.status, msg);
  }

  const text = await response.text();
  return (text ? JSON.parse(text) : ({} as TResponse)) as TResponse;
}
