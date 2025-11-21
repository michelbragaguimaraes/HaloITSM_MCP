import type { HaloConfig } from "../config.js";

export interface HaloToken {
  accessToken: string;
  expiresAt: number;
  refreshToken?: string;
}

export interface HaloAuthClient {
  getAccessToken(): Promise<string>;
  forceRefresh(): Promise<string>;
}

interface TokenResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
  refresh_token?: string;
}

export function createHaloAuthClient(config: HaloConfig): HaloAuthClient {
  let cachedToken: HaloToken | null = null;

  const getTokenEndpoint = (): string => {
    const base = `${config.baseUrl}/auth/token`;
    return config.tenant ? `${base}?tenant=${config.tenant}` : base;
  };

  const fetchToken = async (body: URLSearchParams): Promise<HaloToken> => {
    const response = await fetch(getTokenEndpoint(), {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Auth failed (${response.status}): ${errorText}`);
    }

    const data = (await response.json()) as TokenResponse;

    // Calculate expiry with 60 second safety margin
    const expiresAt = Date.now() + (data.expires_in - 60) * 1000;

    return {
      accessToken: data.access_token,
      expiresAt,
      refreshToken: data.refresh_token,
    };
  };

  const fetchWithClientCredentials = async (): Promise<HaloToken> => {
    if (!config.clientSecret) {
      throw new Error("Client secret required for client_credentials flow");
    }

    const body = new URLSearchParams({
      grant_type: "client_credentials",
      client_id: config.clientId,
      client_secret: config.clientSecret,
      scope: config.scope,
    });

    return fetchToken(body);
  };

  const fetchWithPasswordGrant = async (): Promise<HaloToken> => {
    if (!config.username || !config.password) {
      throw new Error("Username and password required for password grant flow");
    }

    const body = new URLSearchParams({
      grant_type: "password",
      client_id: config.clientId,
      username: config.username,
      password: config.password,
      scope: config.scope,
    });

    return fetchToken(body);
  };

  const fetchNewToken = async (): Promise<HaloToken> => {
    // Prefer client_credentials if available, fall back to password grant
    if (config.clientSecret) {
      return fetchWithClientCredentials();
    }
    return fetchWithPasswordGrant();
  };

  const isTokenValid = (token: HaloToken | null): boolean => {
    if (!token) return false;
    return Date.now() < token.expiresAt;
  };

  return {
    async getAccessToken(): Promise<string> {
      if (isTokenValid(cachedToken)) {
        return cachedToken!.accessToken;
      }
      cachedToken = await fetchNewToken();
      return cachedToken.accessToken;
    },

    async forceRefresh(): Promise<string> {
      cachedToken = await fetchNewToken();
      return cachedToken.accessToken;
    },
  };
}
