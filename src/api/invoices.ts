import type { HaloHttpClient } from "./httpClient.js";

export interface InvoiceListParams {
  clientId?: number;
  contractId?: number;
  search?: string;
  startDate?: string;
  endDate?: string;
  posted?: boolean;
  paid?: boolean;
  page?: number;
  pageSize?: number;
}

export interface Invoice {
  id: number;
  client_id?: number;
  client_name?: string;
  contract_id?: number;
  invoice_number?: string;
  invoice_date?: string;
  due_date?: string;
  total?: number;
  tax?: number;
  subtotal?: number;
  posted?: boolean;
  paid?: boolean;
  voided?: boolean;
  [key: string]: unknown;
}

export interface InvoiceCreateInput {
  client_id: number;
  contract_id?: number;
  invoice_date?: string;
  due_date?: string;
  po_number?: string;
  lines?: InvoiceLine[];
  [key: string]: unknown;
}

export interface InvoiceLine {
  description?: string;
  quantity?: number;
  unit_price?: number;
  tax_rate?: number;
  [key: string]: unknown;
}

export class InvoicesApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: InvoiceListParams = {}): Promise<Invoice[]> {
    const query: Record<string, unknown> = {};
    if (params.clientId !== undefined) query.client_id = params.clientId;
    if (params.contractId !== undefined) query.contract_id = params.contractId;
    if (params.search) query.search = params.search;
    if (params.startDate) query.startdate = params.startDate;
    if (params.endDate) query.enddate = params.endDate;
    if (params.posted !== undefined) query.posted = params.posted;
    if (params.paid !== undefined) query.paid = params.paid;
    if (params.page !== undefined) query.page_no = params.page;
    if (params.pageSize !== undefined) query.page_size = params.pageSize;

    const response = await this.http.get<{ invoices: Invoice[] }>("/Invoice", query);
    return response.invoices || [];
  }

  async getById(id: number): Promise<Invoice> {
    return this.http.get<Invoice>(`/Invoice/${id}`);
  }

  async create(input: InvoiceCreateInput): Promise<Invoice> {
    const response = await this.http.post<Invoice[]>("/Invoice", [input]);
    return response[0];
  }

  async delete(id: number): Promise<void> {
    await this.http.del(`/Invoice/${id}`);
  }

  async void(id: number): Promise<void> {
    await this.http.post(`/Invoice/${id}/void`, {});
  }
}
