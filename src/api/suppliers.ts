import type { HaloHttpClient } from "./httpClient.js";

export interface SupplierListParams {
  search?: string;
  includeInactive?: boolean;
  page?: number;
  pageSize?: number;
}

export interface Supplier {
  id: number;
  name?: string;
  address?: string;
  town?: string;
  county?: string;
  postcode?: string;
  country?: string;
  phone?: string;
  email?: string;
  website?: string;
  inactive?: boolean;
  [key: string]: unknown;
}

export interface SupplierCreateInput {
  name: string;
  address?: string;
  town?: string;
  county?: string;
  postcode?: string;
  country?: string;
  phone?: string;
  email?: string;
  website?: string;
  [key: string]: unknown;
}

export class SuppliersApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: SupplierListParams = {}): Promise<Supplier[]> {
    const query: Record<string, unknown> = {};
    if (params.search) query.search = params.search;
    if (params.includeInactive !== undefined) query.includeinactive = params.includeInactive;
    if (params.page !== undefined) query.page_no = params.page;
    if (params.pageSize !== undefined) query.page_size = params.pageSize;

    const response = await this.http.get<{ suppliers: Supplier[] }>("/Supplier", query);
    return response.suppliers || [];
  }

  async getById(id: number): Promise<Supplier> {
    return this.http.get<Supplier>(`/Supplier/${id}`);
  }

  async create(input: SupplierCreateInput): Promise<Supplier> {
    const response = await this.http.post<Supplier[]>("/Supplier", [input]);
    return response[0];
  }

  async update(id: number, input: Partial<SupplierCreateInput>): Promise<Supplier> {
    const response = await this.http.post<Supplier[]>("/Supplier", [{ id, ...input }]);
    return response[0];
  }

  async delete(id: number): Promise<void> {
    await this.http.del(`/Supplier/${id}`);
  }
}
