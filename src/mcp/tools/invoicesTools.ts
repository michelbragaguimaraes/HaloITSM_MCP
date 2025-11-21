import type { InvoicesApi } from "../../api/invoices.js";

export const listInvoicesTool = {
  name: "halo_list_invoices",
  description: "List Halo invoices with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      clientId: { type: "integer", description: "Filter by client ID" },
      contractId: { type: "integer", description: "Filter by contract ID" },
      search: { type: "string", description: "Search text" },
      startDate: { type: "string", description: "Filter by start date (YYYY-MM-DD)" },
      endDate: { type: "string", description: "Filter by end date (YYYY-MM-DD)" },
      posted: { type: "boolean", description: "Filter by posted status" },
      paid: { type: "boolean", description: "Filter by paid status" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, invoicesApi: InvoicesApi) => {
    const invoices = await invoicesApi.list({
      clientId: input.clientId as number | undefined,
      contractId: input.contractId as number | undefined,
      search: input.search as string | undefined,
      startDate: input.startDate as string | undefined,
      endDate: input.endDate as string | undefined,
      posted: input.posted as boolean | undefined,
      paid: input.paid as boolean | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { invoices, count: invoices.length };
  },
};

export const getInvoiceTool = {
  name: "halo_get_invoice",
  description: "Get a single Halo invoice by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The invoice ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, invoicesApi: InvoicesApi) => {
    const invoice = await invoicesApi.getById(input.id as number);
    return { invoice };
  },
};

export const voidInvoiceTool = {
  name: "halo_void_invoice",
  description: "Void a Halo invoice.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The invoice ID to void" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, invoicesApi: InvoicesApi) => {
    await invoicesApi.void(input.id as number);
    return { success: true };
  },
};

export const invoiceTools = [listInvoicesTool, getInvoiceTool, voidInvoiceTool];
