import type { ActionsApi } from "../../api/actions.js";

export const listActionsTool = {
  name: "halo_list_actions",
  description: "List Halo ticket actions with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      ticketId: { type: "integer", description: "Filter by ticket ID" },
      agentId: { type: "integer", description: "Filter by agent ID" },
      search: { type: "string", description: "Search text" },
      startDate: { type: "string", description: "Filter by start date (YYYY-MM-DD)" },
      endDate: { type: "string", description: "Filter by end date (YYYY-MM-DD)" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, actionsApi: ActionsApi) => {
    const actions = await actionsApi.list({
      ticketId: input.ticketId as number | undefined,
      agentId: input.agentId as number | undefined,
      search: input.search as string | undefined,
      startDate: input.startDate as string | undefined,
      endDate: input.endDate as string | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { actions, count: actions.length };
  },
};

export const getActionTool = {
  name: "halo_get_action",
  description: "Get a single Halo action by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The action ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, actionsApi: ActionsApi) => {
    const action = await actionsApi.getById(input.id as number);
    return { action };
  },
};

export const createActionTool = {
  name: "halo_create_action",
  description: "Create a new action on a Halo ticket.",
  inputSchema: {
    type: "object" as const,
    properties: {
      ticketId: { type: "integer", description: "Ticket ID to add action to" },
      outcome: { type: "string", description: "Action outcome/type name" },
      outcomeId: { type: "integer", description: "Action outcome/type ID" },
      note: { type: "string", description: "Action note/comment" },
      hiddenfromuser: { type: "boolean", description: "Hide from end user" },
      sendemail: { type: "boolean", description: "Send email notification" },
    },
    required: ["ticketId", "outcome"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, actionsApi: ActionsApi) => {
    const action = await actionsApi.create({
      ticket_id: input.ticketId as number,
      outcome: input.outcome as string,
      outcome_id: input.outcomeId as number | undefined,
      note: input.note as string | undefined,
      hiddenfromuser: input.hiddenfromuser as boolean | undefined,
      sendemail: input.sendemail as boolean | undefined,
    });
    return { action };
  },
};

export const deleteActionTool = {
  name: "halo_delete_action",
  description: "Delete a Halo action.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The action ID to delete" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, actionsApi: ActionsApi) => {
    await actionsApi.delete(input.id as number);
    return { success: true };
  },
};

export const actionTools = [listActionsTool, getActionTool, createActionTool, deleteActionTool];
