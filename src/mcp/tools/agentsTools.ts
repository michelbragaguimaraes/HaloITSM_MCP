import type { AgentsApi } from "../../api/agents.js";

export const listAgentsTool = {
  name: "halo_list_agents",
  description: "List Halo agents with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      search: { type: "string", description: "Search by name, email, or phone" },
      teamId: { type: "integer", description: "Filter by team ID" },
      departmentId: { type: "integer", description: "Filter by department ID" },
      includeDisabled: { type: "boolean", description: "Include disabled agents" },
      showCounts: { type: "boolean", description: "Include ticket counts" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, agentsApi: AgentsApi) => {
    const agents = await agentsApi.list({
      search: input.search as string | undefined,
      teamId: input.teamId as number | undefined,
      departmentId: input.departmentId as number | undefined,
      includeDisabled: input.includeDisabled as boolean | undefined,
      showCounts: input.showCounts as boolean | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { agents, count: agents.length };
  },
};

export const getAgentTool = {
  name: "halo_get_agent",
  description: "Get a single Halo agent by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The agent ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, agentsApi: AgentsApi) => {
    const agent = await agentsApi.getById(input.id as number);
    return { agent };
  },
};

export const getMeTool = {
  name: "halo_get_current_agent",
  description: "Get the currently authenticated agent.",
  inputSchema: {
    type: "object" as const,
    properties: {},
    additionalProperties: false,
  },
  handler: async (_input: Record<string, unknown>, agentsApi: AgentsApi) => {
    const agent = await agentsApi.getMe();
    return { agent };
  },
};

export const agentTools = [listAgentsTool, getAgentTool, getMeTool];
