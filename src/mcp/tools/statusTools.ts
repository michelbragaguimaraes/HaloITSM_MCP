import type { StatusApi } from "../../api/status.js";

export const listStatusesTool = {
  name: "halo_list_statuses",
  description: "List Halo ticket statuses.",
  inputSchema: {
    type: "object" as const,
    properties: {
      tickettypeId: { type: "integer", description: "Filter by ticket type ID" },
      excludeClosed: { type: "boolean", description: "Exclude closed statuses" },
      excludePending: { type: "boolean", description: "Exclude pending statuses" },
      showAll: { type: "boolean", description: "Show all statuses (admin override)" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, statusApi: StatusApi) => {
    const statuses = await statusApi.list({
      tickettypeId: input.tickettypeId as number | undefined,
      excludeClosed: input.excludeClosed as boolean | undefined,
      excludePending: input.excludePending as boolean | undefined,
      showAll: input.showAll as boolean | undefined,
    });
    return { statuses, count: statuses.length };
  },
};

export const getStatusTool = {
  name: "halo_get_status",
  description: "Get a single Halo status by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The status ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, statusApi: StatusApi) => {
    const status = await statusApi.getById(input.id as number);
    return { status };
  },
};

export const statusTools = [listStatusesTool, getStatusTool];
