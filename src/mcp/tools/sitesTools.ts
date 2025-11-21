import type { SitesApi } from "../../api/sites.js";

export const listSitesTool = {
  name: "halo_list_sites",
  description: "List Halo sites with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      search: { type: "string", description: "Search text" },
      clientId: { type: "integer", description: "Filter by client ID" },
      includeInactive: { type: "boolean", description: "Include inactive sites" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, sitesApi: SitesApi) => {
    const sites = await sitesApi.list({
      search: input.search as string | undefined,
      clientId: input.clientId as number | undefined,
      includeInactive: input.includeInactive as boolean | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { sites, count: sites.length };
  },
};

export const getSiteTool = {
  name: "halo_get_site",
  description: "Get a single Halo site by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The site ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, sitesApi: SitesApi) => {
    const site = await sitesApi.getById(input.id as number);
    return { site };
  },
};

export const createSiteTool = {
  name: "halo_create_site",
  description: "Create a new Halo site.",
  inputSchema: {
    type: "object" as const,
    properties: {
      name: { type: "string", description: "Site name" },
      clientId: { type: "integer", description: "Client ID" },
      address: { type: "string", description: "Address" },
      town: { type: "string", description: "Town/City" },
      county: { type: "string", description: "County/State" },
      postcode: { type: "string", description: "Postcode/ZIP" },
      country: { type: "string", description: "Country" },
      phone: { type: "string", description: "Phone number" },
    },
    required: ["name", "clientId"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, sitesApi: SitesApi) => {
    const site = await sitesApi.create({
      name: input.name as string,
      client_id: input.clientId as number,
      address: input.address as string | undefined,
      town: input.town as string | undefined,
      county: input.county as string | undefined,
      postcode: input.postcode as string | undefined,
      country: input.country as string | undefined,
      phone: input.phone as string | undefined,
    });
    return { site };
  },
};

export const updateSiteTool = {
  name: "halo_update_site",
  description: "Update an existing Halo site.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The site ID to update" },
      name: { type: "string", description: "Site name" },
      address: { type: "string", description: "Address" },
      town: { type: "string", description: "Town/City" },
      county: { type: "string", description: "County/State" },
      postcode: { type: "string", description: "Postcode/ZIP" },
      country: { type: "string", description: "Country" },
      phone: { type: "string", description: "Phone number" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, sitesApi: SitesApi) => {
    const site = await sitesApi.update(input.id as number, {
      name: input.name as string | undefined,
      address: input.address as string | undefined,
      town: input.town as string | undefined,
      county: input.county as string | undefined,
      postcode: input.postcode as string | undefined,
      country: input.country as string | undefined,
      phone: input.phone as string | undefined,
    });
    return { site };
  },
};

export const siteTools = [listSitesTool, getSiteTool, createSiteTool, updateSiteTool];
