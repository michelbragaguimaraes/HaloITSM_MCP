import type { HaloHttpClient } from "./httpClient.js";

export interface ReportListParams {
  search?: string;
  reportGroupId?: number;
  reportType?: number;
  page?: number;
  pageSize?: number;
}

export interface Report {
  id: number;
  name?: string;
  description?: string;
  report_group_id?: number;
  report_type?: number;
  report_sql?: string;
  [key: string]: unknown;
}

export class ReportsApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: ReportListParams = {}): Promise<Report[]> {
    const query: Record<string, unknown> = {};
    if (params.search) query.search = params.search;
    if (params.reportGroupId !== undefined) query.report_group_id = params.reportGroupId;
    if (params.reportType !== undefined) query.report_type = params.reportType;
    if (params.page !== undefined) query.page_no = params.page;
    if (params.pageSize !== undefined) query.page_size = params.pageSize;

    const response = await this.http.get<{ reports: Report[] }>("/Report", query);
    return response.reports || [];
  }

  async getById(id: number): Promise<Report> {
    return this.http.get<Report>(`/Report/${id}`);
  }

  async run(id: number, parameters?: Record<string, unknown>): Promise<unknown> {
    return this.http.post(`/Report/print`, { id, ...parameters });
  }
}
