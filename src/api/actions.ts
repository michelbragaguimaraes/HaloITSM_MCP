import type { HaloHttpClient } from "./httpClient.js";

export interface ActionListParams {
  ticketId?: number;
  agentId?: number;
  actionId?: number;
  search?: string;
  startDate?: string;
  endDate?: string;
  includeAttachments?: boolean;
  page?: number;
  pageSize?: number;
}

export interface Action {
  id: number;
  ticket_id: number;
  outcome: string;
  outcome_id?: number;
  note?: string;
  who?: string;
  who_agentid?: number;
  who_type?: number;
  hiddenfromuser?: boolean;
  emailfromaddress?: string;
  sendemail?: boolean;
  action_isresponse?: boolean;
  [key: string]: unknown;
}

export interface ActionCreateInput {
  ticket_id: number;
  outcome: string;
  outcome_id?: number;
  note?: string;
  hiddenfromuser?: boolean;
  sendemail?: boolean;
  [key: string]: unknown;
}

export class ActionsApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: ActionListParams = {}): Promise<Action[]> {
    const query: Record<string, unknown> = {};
    if (params.ticketId !== undefined) query.ticket_id = params.ticketId;
    if (params.agentId !== undefined) query.agent_id = params.agentId;
    if (params.actionId !== undefined) query.action_id = params.actionId;
    if (params.search) query.search = params.search;
    if (params.startDate) query.startdate = params.startDate;
    if (params.endDate) query.enddate = params.endDate;
    if (params.includeAttachments !== undefined) query.includealialialialialialiattachments = params.includeAttachments;
    if (params.page !== undefined) query.page_no = params.page;
    if (params.pageSize !== undefined) query.page_size = params.pageSize;

    const response = await this.http.get<{ actions: Action[] }>("/Actions", query);
    return response.actions || [];
  }

  async getById(id: number): Promise<Action> {
    return this.http.get<Action>(`/Actions/${id}`);
  }

  async create(input: ActionCreateInput): Promise<Action> {
    const response = await this.http.post<Action[]>("/Actions", [input]);
    return response[0];
  }

  async delete(id: number): Promise<void> {
    await this.http.del(`/Actions/${id}`);
  }
}
