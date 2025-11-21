import type { HaloHttpClient } from "./httpClient.js";

export interface TicketListParams {
  search?: string;
  clientId?: number;
  statusId?: number;
  agentId?: number;
  userId?: number;
  teamId?: number;
  openOnly?: boolean;
  closedOnly?: boolean;
  page?: number;
  pageSize?: number;
  order?: string;
  orderDesc?: boolean;
}

export interface TicketSummary {
  id: number;
  summary: string;
  details?: string;
  status_id?: number;
  client_id?: number;
  client_name?: string;
  user_id?: number;
  user_name?: string;
  agent_id?: number;
  agent_name?: string;
  team?: string;
  priority_id?: number;
  dateoccured?: string;
  datecreated?: string;
  dateclosed?: string;
}

export interface TicketDetail extends TicketSummary {
  details?: string;
  tickettype_id?: number;
  tickettype_name?: string;
  sla_id?: number;
  site_id?: number;
  category_1?: number;
  category_2?: number;
  category_3?: number;
  category_4?: number;
}

interface TicketListResponse {
  record_count: number;
  tickets: TicketSummary[];
}

export interface CreateTicketInput {
  summary: string;
  details?: string;
  tickettype_id?: number;
  client_id?: number;
  user_id?: number;
  site_id?: number;
  agent_id?: number;
  team?: string;
  status_id?: number;
  priority_id?: number;
  category_1?: number;
  category_2?: number;
  category_3?: number;
  category_4?: number;
}

export class TicketsApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: TicketListParams = {}): Promise<TicketSummary[]> {
    const query: Record<string, unknown> = {};

    if (params.search) query.search = params.search;
    if (params.clientId) query.client_id = params.clientId;
    if (params.statusId) query.status_id = params.statusId;
    if (params.agentId) query.agent_id = params.agentId;
    if (params.userId) query.user_id = params.userId;
    if (params.teamId) query.team = params.teamId;
    if (params.openOnly) query.open_only = true;
    if (params.closedOnly) query.closed_only = true;
    if (params.order) query.order = params.order;
    if (params.orderDesc !== undefined) query.orderdesc = params.orderDesc;

    // Pagination
    if (params.page || params.pageSize) {
      query.pageinate = true;
      query.page_no = params.page || 1;
      query.page_size = Math.min(params.pageSize || 50, 100);
    } else {
      query.count = 50;
    }

    const response = await this.http.get<TicketListResponse | TicketSummary[]>("/Tickets", query);

    // Handle both paginated and non-paginated responses
    if (Array.isArray(response)) {
      return response;
    }
    return response.tickets || [];
  }

  async getById(id: number): Promise<TicketDetail> {
    return this.http.get<TicketDetail>(`/Tickets/${id}`, {
      includedetails: true,
    });
  }

  async create(input: CreateTicketInput): Promise<TicketDetail> {
    const tickets = await this.http.post<TicketDetail[]>("/Tickets", [input]);
    return tickets[0];
  }

  async update(id: number, input: Partial<CreateTicketInput>): Promise<TicketDetail> {
    const tickets = await this.http.post<TicketDetail[]>("/Tickets", [{ id, ...input }]);
    return tickets[0];
  }

  async delete(id: number, reason?: string): Promise<void> {
    await this.http.del(`/Tickets/${id}`, reason ? { reason } : undefined);
  }
}
