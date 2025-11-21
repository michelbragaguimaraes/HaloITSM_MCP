export interface HaloConfig {
  baseUrl: string;
  tenant?: string;
  clientId: string;
  clientSecret?: string;
  username?: string;
  password?: string;
  scope: string;
}

export function loadConfig(): HaloConfig {
  const baseUrl = process.env.HALO_BASE_URL;
  if (!baseUrl) {
    throw new Error("Missing required environment variable: HALO_BASE_URL");
  }

  const clientId = process.env.HALO_CLIENT_ID;
  if (!clientId) {
    throw new Error("Missing required environment variable: HALO_CLIENT_ID");
  }

  const clientSecret = process.env.HALO_CLIENT_SECRET;
  const username = process.env.HALO_USERNAME;
  const password = process.env.HALO_PASSWORD;

  // Validate that we have enough credentials for at least one auth flow
  const hasClientCredentials = !!clientSecret;
  const hasPasswordGrant = !!username && !!password;

  if (!hasClientCredentials && !hasPasswordGrant) {
    throw new Error(
      "Missing credentials: Provide HALO_CLIENT_SECRET for client_credentials flow, " +
      "or HALO_USERNAME and HALO_PASSWORD for password grant flow"
    );
  }

  return {
    baseUrl: baseUrl.replace(/\/$/, ""), // Remove trailing slash
    tenant: process.env.HALO_TENANT,
    clientId,
    clientSecret,
    username,
    password,
    scope: process.env.HALO_SCOPE || "all",
  };
}
