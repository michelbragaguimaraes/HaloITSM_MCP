import type { OpportunitiesApi } from "../../api/opportunities.js";

export const listOpportunitiesTool = {
  name: "halo_list_opportunities",
  description: "List Halo opportunities with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      search: { type: "string", description: "Search text" },
      clientId: { type: "integer", description: "Filter by client ID" },
      agentId: { type: "integer", description: "Filter by agent ID" },
      statusId: { type: "integer", description: "Filter by status ID" },
      openOnly: { type: "boolean", description: "Only open opportunities" },
      closedOnly: { type: "boolean", description: "Only closed opportunities" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, opportunitiesApi: OpportunitiesApi) => {
    const opportunities = await opportunitiesApi.list({
      search: input.search as string | undefined,
      clientId: input.clientId as number | undefined,
      agentId: input.agentId as number | undefined,
      statusId: input.statusId as number | undefined,
      openOnly: input.openOnly as boolean | undefined,
      closedOnly: input.closedOnly as boolean | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { opportunities, count: opportunities.length };
  },
};

export const getOpportunityTool = {
  name: "halo_get_opportunity",
  description: "Get a single Halo opportunity by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The opportunity ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, opportunitiesApi: OpportunitiesApi) => {
    const opportunity = await opportunitiesApi.getById(input.id as number);
    return { opportunity };
  },
};

export const createOpportunityTool = {
  name: "halo_create_opportunity",
  description: "Create a new Halo opportunity.",
  inputSchema: {
    type: "object" as const,
    properties: {
      summary: { type: "string", description: "Opportunity summary" },
      details: { type: "string", description: "Opportunity details" },
      clientId: { type: "integer", description: "Client ID" },
      agentId: { type: "integer", description: "Agent ID" },
      statusId: { type: "integer", description: "Status ID" },
      value: { type: "number", description: "Opportunity value" },
      probability: { type: "number", description: "Win probability (0-100)" },
    },
    required: ["summary"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, opportunitiesApi: OpportunitiesApi) => {
    const opportunity = await opportunitiesApi.create({
      summary: input.summary as string,
      details: input.details as string | undefined,
      client_id: input.clientId as number | undefined,
      agent_id: input.agentId as number | undefined,
      status_id: input.statusId as number | undefined,
      value: input.value as number | undefined,
      probability: input.probability as number | undefined,
    });
    return { opportunity };
  },
};

export const updateOpportunityTool = {
  name: "halo_update_opportunity",
  description: "Update an existing Halo opportunity.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The opportunity ID to update" },
      summary: { type: "string", description: "Opportunity summary" },
      details: { type: "string", description: "Opportunity details" },
      agentId: { type: "integer", description: "Agent ID" },
      statusId: { type: "integer", description: "Status ID" },
      value: { type: "number", description: "Opportunity value" },
      probability: { type: "number", description: "Win probability (0-100)" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, opportunitiesApi: OpportunitiesApi) => {
    const opportunity = await opportunitiesApi.update(input.id as number, {
      summary: input.summary as string | undefined,
      details: input.details as string | undefined,
      agent_id: input.agentId as number | undefined,
      status_id: input.statusId as number | undefined,
      value: input.value as number | undefined,
      probability: input.probability as number | undefined,
    });
    return { opportunity };
  },
};

export const opportunityTools = [listOpportunitiesTool, getOpportunityTool, createOpportunityTool, updateOpportunityTool];
