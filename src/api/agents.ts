import type { HaloHttpClient } from "./httpClient.js";

export interface AgentListParams {
  search?: string;
  teamId?: number;
  departmentId?: number;
  includeEnabled?: boolean;
  includeDisabled?: boolean;
  showCounts?: boolean;
  page?: number;
  pageSize?: number;
}

export interface AgentSummary {
  id: number;
  name: string;
  email?: string;
  team?: string;
  department?: string;
  disabled?: boolean;
  ticket_count?: number;
}

export interface AgentDetail extends AgentSummary {
  firstname?: string;
  surname?: string;
  phonenumber?: string;
  mobilenumber?: string;
  jobtitle?: string;
  teams?: Array<{ id: number; name: string }>;
  departments?: Array<{ id: number; name: string }>;
  roles?: Array<{ id: number; name: string }>;
}

interface AgentListResponse {
  record_count: number;
  agents: AgentSummary[];
}

export class AgentsApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: AgentListParams = {}): Promise<AgentSummary[]> {
    const query: Record<string, unknown> = {};

    if (params.search) query.search = params.search;
    if (params.teamId) query.team_id = params.teamId;
    if (params.departmentId) query.department_id = params.departmentId;
    if (params.includeEnabled !== false) query.includeenabled = "true";
    if (params.includeDisabled) query.includedisabled = "true";
    if (params.showCounts) query.showcounts = true;

    // Pagination
    if (params.page || params.pageSize) {
      query.pageinate = true;
      query.page_no = params.page || 1;
      query.page_size = params.pageSize || 50;
    }

    const response = await this.http.get<AgentListResponse | AgentSummary[]>("/Agent", query);

    if (Array.isArray(response)) {
      return response;
    }
    return response.agents || [];
  }

  async getById(id: number): Promise<AgentDetail> {
    return this.http.get<AgentDetail>(`/Agent/${id}`, {
      includedetails: true,
    });
  }

  async getMe(): Promise<AgentDetail> {
    return this.http.get<AgentDetail>("/Agent/me");
  }
}
