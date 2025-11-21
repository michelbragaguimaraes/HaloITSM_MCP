import type { HaloHttpClient } from "./httpClient.js";

export interface StatusListParams {
  tickettypeId?: number;
  excludeClosed?: boolean;
  excludePending?: boolean;
  showAll?: boolean;
}

export interface StatusSummary {
  id: number;
  name: string;
  colour?: string;
  isclosed?: boolean;
  isonhold?: boolean;
  sequence?: number;
}

export interface StatusDetail extends StatusSummary {
  description?: string;
  tickettype_id?: number;
}

export class StatusApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: StatusListParams = {}): Promise<StatusSummary[]> {
    const query: Record<string, unknown> = {};

    if (params.tickettypeId) query.tickettype_id = params.tickettypeId;
    if (params.excludeClosed) query.excludeclosed = true;
    if (params.excludePending) query.excludepending = true;
    if (params.showAll) query.showall = true;

    return this.http.get<StatusSummary[]>("/Status", query);
  }

  async getById(id: number): Promise<StatusDetail> {
    return this.http.get<StatusDetail>(`/Status/${id}`, {
      includedetails: true,
    });
  }
}
