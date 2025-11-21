import type { HaloHttpClient } from "./httpClient.js";

export interface UserListParams {
  search?: string;
  clientId?: number;
  siteId?: number;
  departmentId?: number;
  includeActive?: boolean;
  includeInactive?: boolean;
  page?: number;
  pageSize?: number;
}

export interface UserSummary {
  id: number;
  name: string;
  emailaddress?: string;
  client_id?: number;
  client_name?: string;
  site_id?: number;
  site_name?: string;
  inactive?: boolean;
}

export interface UserDetail extends UserSummary {
  firstname?: string;
  surname?: string;
  phonenumber?: string;
  mobilenumber?: string;
  department_id?: number;
  department_name?: string;
  jobtitle?: string;
  notes?: string;
}

interface UserListResponse {
  record_count: number;
  users: UserSummary[];
}

export class UsersApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: UserListParams = {}): Promise<UserSummary[]> {
    const query: Record<string, unknown> = {};

    if (params.search) query.search = params.search;
    if (params.clientId) query.client_id = params.clientId;
    if (params.siteId) query.site_id = params.siteId;
    if (params.departmentId) query.department_id = params.departmentId;
    if (params.includeActive !== undefined) query.includeactive = params.includeActive;
    if (params.includeInactive !== undefined) query.includeinactive = params.includeInactive;

    // Pagination
    if (params.page || params.pageSize) {
      query.pageinate = true;
      query.page_no = params.page || 1;
      query.page_size = params.pageSize || 50;
    } else {
      query.count = 50;
    }

    const response = await this.http.get<UserListResponse | UserSummary[]>("/Users", query);

    if (Array.isArray(response)) {
      return response;
    }
    return response.users || [];
  }

  async getById(id: number): Promise<UserDetail> {
    return this.http.get<UserDetail>(`/Users/${id}`, {
      includedetails: true,
    });
  }

  async getMe(): Promise<UserDetail> {
    return this.http.get<UserDetail>("/Users/me");
  }

  async findByEmail(email: string): Promise<UserSummary | null> {
    const users = await this.list({ search: email });
    return users.find(u => u.emailaddress?.toLowerCase() === email.toLowerCase()) || null;
  }
}
