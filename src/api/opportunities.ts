import type { HaloHttpClient } from "./httpClient.js";

export interface OpportunityListParams {
  search?: string;
  clientId?: number;
  agentId?: number;
  statusId?: number;
  priorityId?: number;
  openOnly?: boolean;
  closedOnly?: boolean;
  page?: number;
  pageSize?: number;
}

export interface Opportunity {
  id: number;
  summary?: string;
  details?: string;
  client_id?: number;
  client_name?: string;
  user_id?: number;
  user_name?: string;
  agent_id?: number;
  agent_name?: string;
  status_id?: number;
  status?: string;
  priority_id?: number;
  priority?: string;
  value?: number;
  probability?: number;
  datecreated?: string;
  dateoccurred?: string;
  [key: string]: unknown;
}

export interface OpportunityCreateInput {
  summary: string;
  details?: string;
  client_id?: number;
  user_id?: number;
  agent_id?: number;
  status_id?: number;
  priority_id?: number;
  value?: number;
  probability?: number;
  [key: string]: unknown;
}

export class OpportunitiesApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: OpportunityListParams = {}): Promise<Opportunity[]> {
    const query: Record<string, unknown> = {};
    if (params.search) query.search = params.search;
    if (params.clientId !== undefined) query.client_id = params.clientId;
    if (params.agentId !== undefined) query.agent_id = params.agentId;
    if (params.statusId !== undefined) query.status_id = params.statusId;
    if (params.priorityId !== undefined) query.priority_id = params.priorityId;
    if (params.openOnly !== undefined) query.open_only = params.openOnly;
    if (params.closedOnly !== undefined) query.closed_only = params.closedOnly;
    if (params.page !== undefined) query.page_no = params.page;
    if (params.pageSize !== undefined) query.page_size = params.pageSize;

    const response = await this.http.get<{ opportunities: Opportunity[] }>("/Opportunities", query);
    return response.opportunities || [];
  }

  async getById(id: number): Promise<Opportunity> {
    return this.http.get<Opportunity>(`/Opportunities/${id}`);
  }

  async create(input: OpportunityCreateInput): Promise<Opportunity> {
    const response = await this.http.post<Opportunity[]>("/Opportunities", [input]);
    return response[0];
  }

  async update(id: number, input: Partial<OpportunityCreateInput>): Promise<Opportunity> {
    const response = await this.http.post<Opportunity[]>("/Opportunities", [{ id, ...input }]);
    return response[0];
  }

  async delete(id: number): Promise<void> {
    await this.http.del(`/Opportunities/${id}`);
  }
}
