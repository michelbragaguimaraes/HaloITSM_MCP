import type { HaloHttpClient } from "./httpClient.js";

export interface TicketTypeListParams {
  search?: string;
  agentSelectable?: boolean;
  userCreatable?: boolean;
  itilType?: number;
  page?: number;
  pageSize?: number;
}

export interface TicketType {
  id: number;
  name?: string;
  description?: string;
  agent_selectable?: boolean;
  user_creatable?: boolean;
  itil_type?: number;
  default_status_id?: number;
  default_priority_id?: number;
  inactive?: boolean;
  [key: string]: unknown;
}

export interface TicketTypeCreateInput {
  name: string;
  description?: string;
  agent_selectable?: boolean;
  user_creatable?: boolean;
  itil_type?: number;
  default_status_id?: number;
  default_priority_id?: number;
  [key: string]: unknown;
}

export class TicketTypesApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: TicketTypeListParams = {}): Promise<TicketType[]> {
    const query: Record<string, unknown> = { showall: true };
    if (params.search) query.searchtickets = params.search;
    if (params.agentSelectable !== undefined) query.canagentsselect = params.agentSelectable;
    if (params.userCreatable !== undefined) query.canusercreate = params.userCreatable;
    if (params.itilType !== undefined) query.itil_type = params.itilType;
    if (params.page !== undefined) query.page_no = params.page;
    if (params.pageSize !== undefined) query.page_size = params.pageSize;

    const response = await this.http.get<TicketType[]>("/TicketType", query);
    return Array.isArray(response) ? response : [];
  }

  async getById(id: number): Promise<TicketType> {
    return this.http.get<TicketType>(`/TicketType/${id}`);
  }

  async create(input: TicketTypeCreateInput): Promise<TicketType> {
    const response = await this.http.post<TicketType[]>("/TicketType", [input]);
    return response[0];
  }

  async delete(id: number): Promise<void> {
    await this.http.del(`/TicketType/${id}`);
  }
}
