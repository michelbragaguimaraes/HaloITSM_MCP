import type { TicketTypesApi } from "../../api/ticketTypes.js";

export const listTicketTypesTool = {
  name: "halo_list_ticket_types",
  description: "List Halo ticket types with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      search: { type: "string", description: "Search text" },
      agentSelectable: { type: "boolean", description: "Filter by agent selectable" },
      userCreatable: { type: "boolean", description: "Filter by user creatable" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, ticketTypesApi: TicketTypesApi) => {
    const ticketTypes = await ticketTypesApi.list({
      search: input.search as string | undefined,
      agentSelectable: input.agentSelectable as boolean | undefined,
      userCreatable: input.userCreatable as boolean | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { ticketTypes, count: ticketTypes.length };
  },
};

export const getTicketTypeTool = {
  name: "halo_get_ticket_type",
  description: "Get a single Halo ticket type by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The ticket type ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, ticketTypesApi: TicketTypesApi) => {
    const ticketType = await ticketTypesApi.getById(input.id as number);
    return { ticketType };
  },
};

export const ticketTypeTools = [listTicketTypesTool, getTicketTypeTool];
