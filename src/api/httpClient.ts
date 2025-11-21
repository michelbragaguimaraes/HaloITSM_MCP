import type { HaloAuthClient } from "../auth/haloAuth.js";

export class HaloHttpClient {
  constructor(
    private baseUrl: string,
    private auth: HaloAuthClient
  ) {}

  private buildUrl(path: string, query?: Record<string, unknown>): string {
    const url = new URL(`${this.baseUrl}/api${path}`);

    if (query) {
      for (const [key, value] of Object.entries(query)) {
        if (value === undefined || value === null) continue;

        if (Array.isArray(value)) {
          url.searchParams.set(key, value.join(","));
        } else {
          url.searchParams.set(key, String(value));
        }
      }
    }

    return url.toString();
  }

  private async request<T>(
    method: string,
    path: string,
    options: {
      query?: Record<string, unknown>;
      body?: unknown;
    } = {}
  ): Promise<T> {
    const token = await this.auth.getAccessToken();
    const url = this.buildUrl(path, options.query);

    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    };

    const init: RequestInit = {
      method,
      headers,
    };

    if (options.body !== undefined) {
      headers["Content-Type"] = "application/json";
      init.body = JSON.stringify(options.body);
    }

    const response = await fetch(url, init);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Halo API error (${response.status} ${response.statusText}): ${errorText}`
      );
    }

    // Handle empty responses
    const text = await response.text();
    if (!text) {
      return {} as T;
    }

    return JSON.parse(text) as T;
  }

  async get<T>(path: string, query?: Record<string, unknown>): Promise<T> {
    return this.request<T>("GET", path, { query });
  }

  async post<T>(
    path: string,
    body?: unknown,
    query?: Record<string, unknown>
  ): Promise<T> {
    return this.request<T>("POST", path, { body, query });
  }

  async put<T>(
    path: string,
    body?: unknown,
    query?: Record<string, unknown>
  ): Promise<T> {
    return this.request<T>("PUT", path, { body, query });
  }

  async del<T>(path: string, query?: Record<string, unknown>): Promise<T> {
    return this.request<T>("DELETE", path, { query });
  }
}
