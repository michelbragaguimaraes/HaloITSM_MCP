import type { ReportsApi } from "../../api/reports.js";

export const listReportsTool = {
  name: "halo_list_reports",
  description: "List Halo reports with optional filters.",
  inputSchema: {
    type: "object" as const,
    properties: {
      search: { type: "string", description: "Search text" },
      reportGroupId: { type: "integer", description: "Filter by report group ID" },
      reportType: { type: "integer", description: "Filter by report type" },
      page: { type: "integer", minimum: 1, description: "Page number" },
      pageSize: { type: "integer", minimum: 1, description: "Page size" },
    },
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, reportsApi: ReportsApi) => {
    const reports = await reportsApi.list({
      search: input.search as string | undefined,
      reportGroupId: input.reportGroupId as number | undefined,
      reportType: input.reportType as number | undefined,
      page: input.page as number | undefined,
      pageSize: input.pageSize as number | undefined,
    });
    return { reports, count: reports.length };
  },
};

export const getReportTool = {
  name: "halo_get_report",
  description: "Get a single Halo report by ID.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The report ID" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, reportsApi: ReportsApi) => {
    const report = await reportsApi.getById(input.id as number);
    return { report };
  },
};

export const runReportTool = {
  name: "halo_run_report",
  description: "Run a Halo report and get results.",
  inputSchema: {
    type: "object" as const,
    properties: {
      id: { type: "integer", description: "The report ID to run" },
    },
    required: ["id"],
    additionalProperties: false,
  },
  handler: async (input: Record<string, unknown>, reportsApi: ReportsApi) => {
    const result = await reportsApi.run(input.id as number);
    return { result };
  },
};

export const reportTools = [listReportsTool, getReportTool, runReportTool];
