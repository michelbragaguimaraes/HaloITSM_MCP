import type { HaloHttpClient } from "./httpClient.js";

export interface ClientListParams {
  search?: string;
  includeInactive?: boolean;
  includeActive?: boolean;
  toplevelOnly?: boolean;
  page?: number;
  pageSize?: number;
}

export interface Client {
  id: number;
  name?: string;
  toplevel_id?: number;
  colour?: string;
  inactive?: boolean;
  main_site_id?: number;
  website?: string;
  phonenumber?: string;
  email?: string;
  notes?: string;
  [key: string]: unknown;
}

export interface ClientCreateInput {
  name: string;
  toplevel_id?: number;
  colour?: string;
  inactive?: boolean;
  website?: string;
  phonenumber?: string;
  email?: string;
  notes?: string;
  [key: string]: unknown;
}

export class ClientsApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: ClientListParams = {}): Promise<Client[]> {
    const query: Record<string, unknown> = {};
    if (params.search) query.search = params.search;
    if (params.includeInactive !== undefined) query.includeinactive = params.includeInactive;
    if (params.includeActive !== undefined) query.includeactive = params.includeActive;
    if (params.toplevelOnly !== undefined) query.toplevel_only = params.toplevelOnly;
    if (params.page !== undefined) query.page_no = params.page;
    if (params.pageSize !== undefined) query.page_size = params.pageSize;

    const response = await this.http.get<{ clients: Client[] }>("/Client", query);
    return response.clients || [];
  }

  async getById(id: number): Promise<Client> {
    return this.http.get<Client>(`/Client/${id}`);
  }

  async getMe(): Promise<Client> {
    return this.http.get<Client>("/Client/me");
  }

  async create(input: ClientCreateInput): Promise<Client> {
    const response = await this.http.post<Client[]>("/Client", [input]);
    return response[0];
  }

  async update(id: number, input: Partial<ClientCreateInput>): Promise<Client> {
    const response = await this.http.post<Client[]>("/Client", [{ id, ...input }]);
    return response[0];
  }

  async delete(id: number): Promise<void> {
    await this.http.del(`/Client/${id}`);
  }
}
