import type { HaloHttpClient } from "./httpClient.js";

export interface ProjectListParams {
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

export interface Project {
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
  start_date?: string;
  target_date?: string;
  budget?: number;
  datecreated?: string;
  [key: string]: unknown;
}

export interface ProjectCreateInput {
  summary: string;
  details?: string;
  client_id?: number;
  user_id?: number;
  agent_id?: number;
  status_id?: number;
  priority_id?: number;
  start_date?: string;
  target_date?: string;
  budget?: number;
  [key: string]: unknown;
}

export class ProjectsApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: ProjectListParams = {}): Promise<Project[]> {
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

    const response = await this.http.get<{ projects: Project[] }>("/Projects", query);
    return response.projects || [];
  }

  async getById(id: number): Promise<Project> {
    return this.http.get<Project>(`/Projects/${id}`);
  }

  async create(input: ProjectCreateInput): Promise<Project> {
    const response = await this.http.post<Project[]>("/Projects", [input]);
    return response[0];
  }

  async update(id: number, input: Partial<ProjectCreateInput>): Promise<Project> {
    const response = await this.http.post<Project[]>("/Projects", [{ id, ...input }]);
    return response[0];
  }

  async delete(id: number): Promise<void> {
    await this.http.del(`/Projects/${id}`);
  }
}
