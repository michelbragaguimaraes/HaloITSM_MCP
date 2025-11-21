import type { TicketsApi } from "../../api/tickets.js";

export const listTicketsTool = {
  name: "halo_list_tickets",
  description: "List Halo tickets with optional filters like search, client, status, agent, and pagination.",
  inputSchema: {
    type: "object" as const,
    properties: {
      search: { type: "string", description: "Free-text search in summary or details" },
      clientId: { type: "integer", description: "Filter by client ID" },
      statusId: { type: "integer", description: "Filter by status ID" },
      agentId: { type: "integer", description: "Filter by agent ID" },
      userId: { type: "integer", description: "Filter by user ID" },
      openOnly: { type: "boolean", description: "Return only open tickets" },
      closedOnly: { type: "boolean", description: "Return only closed tickets" },
      page: { type: "integer", minimum: 1, description: "Page number for pagination" },
      pageSize: { type: "integer", minimum: 1, maximum: 100, description: "Number of tickets per page (max 100)" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, ticketsApi: TicketsApi) => {
    const tickets = await ticketsApi.list({
      search: input.search as string | undefined,
      clientId: input.clientId as number | undefined,
      statusId: input.statusId as number | undefined,
      agentId: input.agentId as number | undefined,
      userId: input.userId as number | undefined,
      openOnly: input.openOnly as boolean | undefined,
      closedOnly: input.closedOnly as boolean | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { tickets, count: tickets.length };
  },
};

export const getTicketTool = {
  name: "halo_get_ticket",
  description: "Get a single Halo ticket by ID with full details.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The ticket ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, ticketsApi: TicketsApi) => {
    const ticket = await ticketsApi.getById(input.id as number);
    return { ticket };
  },
};

export const createTicketTool = {
  name: "halo_create_ticket",
  description: "Create a new Halo ticket.",
  inputSchema: {
    type: "object" as const,
    properties: {
      summary: { type: "string", description: "Ticket summary/title" },
      details: { type: "string", description: "Ticket description/details" },
      tickettypeId: { type: "integer", description: "Ticket type ID" },
      clientId: { type: "integer", description: "Client ID" },
      userId: { type: "integer", description: "User ID (the requester)" },
      siteId: { type: "integer", description: "Site ID" },
      agentId: { type: "integer", description: "Agent ID to assign" },
      team: { type: "string", description: "Team name to assign" },
      statusId: { type: "integer", description: "Initial status ID" },
      priorityId: { type: "integer", description: "Priority ID" },
    },
    required: ["summary"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, ticketsApi: TicketsApi) => {
    const ticket = await ticketsApi.create({
      summary: input.summary as string,
      details: input.details as string | undefined,
      tickettype_id: input.tickettypeId as number | undefined,
      client_id: input.clientId as number | undefined,
      user_id: input.userId as number | undefined,
      site_id: input.siteId as number | undefined,
      agent_id: input.agentId as number | undefined,
      team: input.team as string | undefined,
      status_id: input.statusId as number | undefined,
      priority_id: input.priorityId as number | undefined,
    });
    return { ticket };
  },
};

export const updateTicketTool = {
  name: "halo_update_ticket",
  description: "Update an existing Halo ticket.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The ticket ID to update" },
      summary: { type: "string", description: "Updated summary" },
      details: { type: "string", description: "Updated details" },
      agentId: { type: "integer", description: "New agent ID" },
      team: { type: "string", description: "New team" },
      statusId: { type: "integer", description: "New status ID" },
      priorityId: { type: "integer", description: "New priority ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, ticketsApi: TicketsApi) => {
    const ticket = await ticketsApi.update(input.id as number, {
      summary: input.summary as string | undefined,
      details: input.details as string | undefined,
      agent_id: input.agentId as number | undefined,
      team: input.team as string | undefined,
      status_id: input.statusId as number | undefined,
      priority_id: input.priorityId as number | undefined,
    });
    return { ticket };
  },
};

export const ticketTools = [listTicketsTool, getTicketTool, createTicketTool, updateTicketTool];
