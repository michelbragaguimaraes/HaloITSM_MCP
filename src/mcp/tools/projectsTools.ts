import type { ProjectsApi } from "../../api/projects.js";

export const listProjectsTool = {
  name: "halo_list_projects",
  description: "List Halo projects with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      search: { type: "string", description: "Search text" },
      clientId: { type: "integer", description: "Filter by client ID" },
      agentId: { type: "integer", description: "Filter by agent ID" },
      statusId: { type: "integer", description: "Filter by status ID" },
      openOnly: { type: "boolean", description: "Only open projects" },
      closedOnly: { type: "boolean", description: "Only closed projects" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, projectsApi: ProjectsApi) => {
    const projects = await projectsApi.list({
      search: input.search as string | undefined,
      clientId: input.clientId as number | undefined,
      agentId: input.agentId as number | undefined,
      statusId: input.statusId as number | undefined,
      openOnly: input.openOnly as boolean | undefined,
      closedOnly: input.closedOnly as boolean | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { projects, count: projects.length };
  },
};

export const getProjectTool = {
  name: "halo_get_project",
  description: "Get a single Halo project by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The project ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, projectsApi: ProjectsApi) => {
    const project = await projectsApi.getById(input.id as number);
    return { project };
  },
};

export const createProjectTool = {
  name: "halo_create_project",
  description: "Create a new Halo project.",
  inputSchema: {
    type: "object" as const,
    properties: {
      summary: { type: "string", description: "Project summary" },
      details: { type: "string", description: "Project details" },
      clientId: { type: "integer", description: "Client ID" },
      agentId: { type: "integer", description: "Agent ID" },
      statusId: { type: "integer", description: "Status ID" },
      startDate: { type: "string", description: "Start date (YYYY-MM-DD)" },
      targetDate: { type: "string", description: "Target date (YYYY-MM-DD)" },
      budget: { type: "number", description: "Project budget" },
    },
    required: ["summary"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, projectsApi: ProjectsApi) => {
    const project = await projectsApi.create({
      summary: input.summary as string,
      details: input.details as string | undefined,
      client_id: input.clientId as number | undefined,
      agent_id: input.agentId as number | undefined,
      status_id: input.statusId as number | undefined,
      start_date: input.startDate as string | undefined,
      target_date: input.targetDate as string | undefined,
      budget: input.budget as number | undefined,
    });
    return { project };
  },
};

export const updateProjectTool = {
  name: "halo_update_project",
  description: "Update an existing Halo project.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The project ID to update" },
      summary: { type: "string", description: "Project summary" },
      details: { type: "string", description: "Project details" },
      agentId: { type: "integer", description: "Agent ID" },
      statusId: { type: "integer", description: "Status ID" },
      targetDate: { type: "string", description: "Target date (YYYY-MM-DD)" },
      budget: { type: "number", description: "Project budget" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, projectsApi: ProjectsApi) => {
    const project = await projectsApi.update(input.id as number, {
      summary: input.summary as string | undefined,
      details: input.details as string | undefined,
      agent_id: input.agentId as number | undefined,
      status_id: input.statusId as number | undefined,
      target_date: input.targetDate as string | undefined,
      budget: input.budget as number | undefined,
    });
    return { project };
  },
};

export const projectTools = [listProjectsTool, getProjectTool, createProjectTool, updateProjectTool];
