import type { HaloHttpClient } from "./httpClient.js";

export interface ItemListParams {
  search?: string;
  assetTypeId?: number;
  assetGroupId?: number;
  supplierId?: number;
  stockLocationId?: number;
  includeInactive?: boolean;
  page?: number;
  pageSize?: number;
}

export interface Item {
  id: number;
  name?: string;
  part_number?: string;
  assettype_id?: number;
  assetgroup_id?: number;
  supplier_id?: number;
  baseprice?: number;
  basecost?: number;
  stocklevel?: number;
  inactive?: boolean;
  [key: string]: unknown;
}

export interface ItemCreateInput {
  name: string;
  part_number?: string;
  assettype_id?: number;
  assetgroup_id?: number;
  supplier_id?: number;
  baseprice?: number;
  basecost?: number;
  [key: string]: unknown;
}

export class ItemsApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: ItemListParams = {}): Promise<Item[]> {
    const query: Record<string, unknown> = {};
    if (params.search) query.search = params.search;
    if (params.assetTypeId !== undefined) query.assettype_id = params.assetTypeId;
    if (params.assetGroupId !== undefined) query.assetgroup_id = params.assetGroupId;
    if (params.supplierId !== undefined) query.supplier_id = params.supplierId;
    if (params.stockLocationId !== undefined) query.stocklocation_id = params.stockLocationId;
    if (params.includeInactive !== undefined) query.includeinactive = params.includeInactive;
    if (params.page !== undefined) query.page_no = params.page;
    if (params.pageSize !== undefined) query.page_size = params.pageSize;

    const response = await this.http.get<{ items: Item[] }>("/Item", query);
    return response.items || [];
  }

  async getById(id: number): Promise<Item> {
    return this.http.get<Item>(`/Item/${id}`);
  }

  async create(input: ItemCreateInput): Promise<Item> {
    const response = await this.http.post<Item[]>("/Item", [input]);
    return response[0];
  }

  async delete(id: number): Promise<void> {
    await this.http.del(`/Item/${id}`);
  }
}
