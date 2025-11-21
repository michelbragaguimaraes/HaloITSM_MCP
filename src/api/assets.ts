import type { HaloHttpClient } from "./httpClient.js";

export interface AssetListParams {
  search?: string;
  clientId?: number;
  siteId?: number;
  assetTypeId?: number;
  assetGroupId?: number;
  statusId?: number;
  contractId?: number;
  supplierId?: number;
  includeInactive?: boolean;
  includeActive?: boolean;
  page?: number;
  pageSize?: number;
}

export interface Asset {
  id: number;
  inventory_number?: string;
  asset_tag?: string;
  client_id?: number;
  client_name?: string;
  site_id?: number;
  site_name?: string;
  assettype_id?: number;
  assettype_name?: string;
  status_id?: number;
  status_name?: string;
  contract_id?: number;
  supplier_id?: number;
  serial_number?: string;
  notes?: string;
  key_field?: string;
  key_field2?: string;
  key_field3?: string;
  [key: string]: unknown;
}

export interface AssetCreateInput {
  inventory_number?: string;
  asset_tag?: string;
  client_id?: number;
  site_id?: number;
  assettype_id?: number;
  status_id?: number;
  serial_number?: string;
  notes?: string;
  key_field?: string;
  [key: string]: unknown;
}

export class AssetsApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: AssetListParams = {}): Promise<Asset[]> {
    const query: Record<string, unknown> = {};
    if (params.search) query.search = params.search;
    if (params.clientId !== undefined) query.client_id = params.clientId;
    if (params.siteId !== undefined) query.site_id = params.siteId;
    if (params.assetTypeId !== undefined) query.assettype_id = params.assetTypeId;
    if (params.assetGroupId !== undefined) query.assetgroup_id = params.assetGroupId;
    if (params.statusId !== undefined) query.status_id = params.statusId;
    if (params.contractId !== undefined) query.contract_id = params.contractId;
    if (params.supplierId !== undefined) query.supplier_id = params.supplierId;
    if (params.includeInactive !== undefined) query.includeinactive = params.includeInactive;
    if (params.includeActive !== undefined) query.includeactive = params.includeActive;
    if (params.page !== undefined) query.page_no = params.page;
    if (params.pageSize !== undefined) query.page_size = params.pageSize;

    const response = await this.http.get<{ assets: Asset[] }>("/Asset", query);
    return response.assets || [];
  }

  async getById(id: number): Promise<Asset> {
    return this.http.get<Asset>(`/Asset/${id}`);
  }

  async create(input: AssetCreateInput): Promise<Asset> {
    const response = await this.http.post<Asset[]>("/Asset", [input]);
    return response[0];
  }

  async delete(id: number): Promise<void> {
    await this.http.del(`/Asset/${id}`);
  }

  async getNextTag(): Promise<string> {
    const response = await this.http.get<{ next_tag: string }>("/Asset/NextTag");
    return response.next_tag;
  }
}
