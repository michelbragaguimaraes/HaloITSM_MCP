import type { HaloHttpClient } from "./httpClient.js";

export interface SiteListParams {
  search?: string;
  clientId?: number;
  includeInactive?: boolean;
  includeActive?: boolean;
  page?: number;
  pageSize?: number;
}

export interface Site {
  id: number;
  name?: string;
  client_id?: number;
  client_name?: string;
  address?: string;
  town?: string;
  county?: string;
  postcode?: string;
  country?: string;
  phone?: string;
  inactive?: boolean;
  [key: string]: unknown;
}

export interface SiteCreateInput {
  name: string;
  client_id: number;
  address?: string;
  town?: string;
  county?: string;
  postcode?: string;
  country?: string;
  phone?: string;
  [key: string]: unknown;
}

export class SitesApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: SiteListParams = {}): Promise<Site[]> {
    const query: Record<string, unknown> = {};
    if (params.search) query.search = params.search;
    if (params.clientId !== undefined) query.client_id = params.clientId;
    if (params.includeInactive !== undefined) query.includeinactive = params.includeInactive;
    if (params.includeActive !== undefined) query.includeactive = params.includeActive;
    if (params.page !== undefined) query.page_no = params.page;
    if (params.pageSize !== undefined) query.page_size = params.pageSize;

    const response = await this.http.get<{ sites: Site[] }>("/Site", query);
    return response.sites || [];
  }

  async getById(id: number): Promise<Site> {
    return this.http.get<Site>(`/Site/${id}`);
  }

  async create(input: SiteCreateInput): Promise<Site> {
    const response = await this.http.post<Site[]>("/Site", [input]);
    return response[0];
  }

  async update(id: number, input: Partial<SiteCreateInput>): Promise<Site> {
    const response = await this.http.post<Site[]>("/Site", [{ id, ...input }]);
    return response[0];
  }

  async delete(id: number): Promise<void> {
    await this.http.del(`/Site/${id}`);
  }
}
