import type { UsersApi } from "../../api/users.js";

export const listUsersTool = {
  name: "halo_list_users",
  description: "List Halo users with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      search: { type: "string", description: "Search by name, email, or phone" },
      clientId: { type: "integer", description: "Filter by client ID" },
      siteId: { type: "integer", description: "Filter by site ID" },
      departmentId: { type: "integer", description: "Filter by department ID" },
      includeActive: { type: "boolean", description: "Include active users (default true)" },
      includeInactive: { type: "boolean", description: "Include inactive users" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, usersApi: UsersApi) => {
    const users = await usersApi.list({
      search: input.search as string | undefined,
      clientId: input.clientId as number | undefined,
      siteId: input.siteId as number | undefined,
      departmentId: input.departmentId as number | undefined,
      includeActive: input.includeActive as boolean | undefined,
      includeInactive: input.includeInactive as boolean | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { users, count: users.length };
  },
};

export const getUserTool = {
  name: "halo_get_user",
  description: "Get a single Halo user by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The user ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, usersApi: UsersApi) => {
    const user = await usersApi.getById(input.id as number);
    return { user };
  },
};

export const findUserByEmailTool = {
  name: "halo_find_user_by_email",
  description: "Find a Halo user by their email address.",
  inputSchema: {
    type: "object" as const,
    properties: {
      email: { type: "string", description: "The email address to search for" },
    },
    required: ["email"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, usersApi: UsersApi) => {
    const user = await usersApi.findByEmail(input.email as string);
    return { user, found: !!user };
  },
};

export const userTools = [listUsersTool, getUserTool, findUserByEmailTool];
