import type { HaloHttpClient } from "./httpClient.js";

export interface TeamListParams {
  myTeamsOnly?: boolean;
  showCounts?: boolean;
  includeDisabled?: boolean;
  includeEnabled?: boolean;
}

export interface TeamSummary {
  id: number;
  name: string;
  description?: string;
  ticket_count?: number;
  disabled?: boolean;
}

export interface TeamDetail extends TeamSummary {
  agents?: Array<{
    id: number;
    name: string;
  }>;
  managers?: Array<{
    id: number;
    name: string;
  }>;
}

export class TeamsApi {
  constructor(private http: HaloHttpClient) {}

  async list(params: TeamListParams = {}): Promise<TeamSummary[]> {
    const query: Record<string, unknown> = {};

    if (params.myTeamsOnly) query.myteamsonly = true;
    if (params.showCounts) query.showcounts = true;
    if (params.includeDisabled) query.includedisabled = "true";
    if (params.includeEnabled !== false) query.includeenabled = "true";

    return this.http.get<TeamSummary[]>("/Team", query);
  }

  async getById(id: number, includeAgents = false): Promise<TeamDetail> {
    return this.http.get<TeamDetail>(`/Team/${id}`, {
      includedetails: true,
      includeagents: includeAgents,
    });
  }
}
