import type { ClientsApi } from "../../api/clients.js";

export const listClientsTool = {
  name: "halo_list_clients",
  description: "List Halo clients with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      search: { type: "string", description: "Search text" },
      includeInactive: { type: "boolean", description: "Include inactive clients" },
      toplevelOnly: { type: "boolean", description: "Only top-level clients" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, clientsApi: ClientsApi) => {
    const clients = await clientsApi.list({
      search: input.search as string | undefined,
      includeInactive: input.includeInactive as boolean | undefined,
      toplevelOnly: input.toplevelOnly as boolean | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { clients, count: clients.length };
  },
};

export const getClientTool = {
  name: "halo_get_client",
  description: "Get a single Halo client by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The client ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, clientsApi: ClientsApi) => {
    const client = await clientsApi.getById(input.id as number);
    return { client };
  },
};

export const createClientTool = {
  name: "halo_create_client",
  description: "Create a new Halo client.",
  inputSchema: {
    type: "object" as const,
    properties: {
      name: { type: "string", description: "Client name" },
      website: { type: "string", description: "Website URL" },
      phonenumber: { type: "string", description: "Phone number" },
      email: { type: "string", description: "Email address" },
      notes: { type: "string", description: "Notes" },
    },
    required: ["name"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, clientsApi: ClientsApi) => {
    const client = await clientsApi.create({
      name: input.name as string,
      website: input.website as string | undefined,
      phonenumber: input.phonenumber as string | undefined,
      email: input.email as string | undefined,
      notes: input.notes as string | undefined,
    });
    return { client };
  },
};

export const updateClientTool = {
  name: "halo_update_client",
  description: "Update an existing Halo client.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The client ID to update" },
      name: { type: "string", description: "Client name" },
      website: { type: "string", description: "Website URL" },
      phonenumber: { type: "string", description: "Phone number" },
      email: { type: "string", description: "Email address" },
      notes: { type: "string", description: "Notes" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, clientsApi: ClientsApi) => {
    const client = await clientsApi.update(input.id as number, {
      name: input.name as string | undefined,
      website: input.website as string | undefined,
      phonenumber: input.phonenumber as string | undefined,
      email: input.email as string | undefined,
      notes: input.notes as string | undefined,
    });
    return { client };
  },
};

export const deleteClientTool = {
  name: "halo_delete_client",
  description: "Delete a Halo client.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The client ID to delete" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, clientsApi: ClientsApi) => {
    await clientsApi.delete(input.id as number);
    return { success: true };
  },
};

export const clientTools = [listClientsTool, getClientTool, createClientTool, updateClientTool, deleteClientTool];
