import type { HaloHttpClient } from "./httpClient.js";

export interface AttachmentListParams {
  ticketId?: number;
  actionId?: number;
  page?: number;
  pageSize?: number;
}

export interface Attachment {
  id: number;
  filename?: string;
  ticket_id?: number;
  action_id?: number;
  isimage?: boolean;
  contenttype?: string;
  filesize?: number;
  datecreated?: string;
  [key: string]: unknown;
}

export interface AttachmentCreateInput {
  ticket_id?: number;
  action_id?: number;
  filename: string;
  data_base64?: string;
  isimage?: boolean;
  [key: string]: unknown;
}

export class AttachmentsApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: AttachmentListParams = {}): Promise<Attachment[]> {
    const query: Record<string, unknown> = {};
    if (params.ticketId !== undefined) query.ticket_id = params.ticketId;
    if (params.actionId !== undefined) query.action_id = params.actionId;
    if (params.page !== undefined) query.page_no = params.page;
    if (params.pageSize !== undefined) query.page_size = params.pageSize;

    const response = await this.http.get<{ attachments: Attachment[] }>("/Attachment", query);
    return response.attachments || [];
  }

  async getById(id: number): Promise<Attachment> {
    return this.http.get<Attachment>(`/Attachment/${id}`);
  }

  async create(input: AttachmentCreateInput): Promise<Attachment> {
    const response = await this.http.post<Attachment[]>("/Attachment", [input]);
    return response[0];
  }

  async delete(id: number): Promise<void> {
    await this.http.del(`/Attachment/${id}`);
  }
}
