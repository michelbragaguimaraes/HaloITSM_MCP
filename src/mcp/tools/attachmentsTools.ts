import type { AttachmentsApi } from "../../api/attachments.js";

export const listAttachmentsTool = {
  name: "halo_list_attachments",
  description: "List Halo attachments with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      ticketId: { type: "integer", description: "Filter by ticket ID" },
      actionId: { type: "integer", description: "Filter by action ID" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, attachmentsApi: AttachmentsApi) => {
    const attachments = await attachmentsApi.list({
      ticketId: input.ticketId as number | undefined,
      actionId: input.actionId as number | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { attachments, count: attachments.length };
  },
};

export const getAttachmentTool = {
  name: "halo_get_attachment",
  description: "Get a single Halo attachment by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The attachment ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, attachmentsApi: AttachmentsApi) => {
    const attachment = await attachmentsApi.getById(input.id as number);
    return { attachment };
  },
};

export const deleteAttachmentTool = {
  name: "halo_delete_attachment",
  description: "Delete a Halo attachment.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The attachment ID to delete" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, attachmentsApi: AttachmentsApi) => {
    await attachmentsApi.delete(input.id as number);
    return { success: true };
  },
};

export const attachmentTools = [listAttachmentsTool, getAttachmentTool, deleteAttachmentTool];
